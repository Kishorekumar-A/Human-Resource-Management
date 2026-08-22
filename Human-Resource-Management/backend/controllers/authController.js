const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { generateLoginId, getCompanyInitials } = require('../utils/generateLoginId');
const { generateTempPassword } = require('../utils/generatePassword');

// ─── Helper: sign JWT ────────────────────────────────────────────────────────
const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// ─── @route  POST /api/auth/register ────────────────────────────────────────
// @desc    HR/Admin registers a new employee. System auto-generates loginId + password.
// @access  Private (HR/Admin only — validated by JWT middleware in the route)
const registerEmployee = async (req, res) => {
  try {
    const { companyName, name, email, phone, password, role, jobTitle, department } = req.body;

    if (!companyName || !name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Company name, full name, and email are required.',
      });
    }

    const isInitialSetup = (await User.countDocuments()) === 0;

    if (!isInitialSetup) {
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Please log in as HR or Admin to register an employee.' });
      }
      if (!['HR', 'Admin'].includes(req.user.role)) {
        return res.status(403).json({ success: false, message: 'Access denied. Only HR / Admin can register an employee.' });
      }
    }

    // Check for existing email
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An employee with this email already exists.',
      });
    }

    // Determine join year
    const joinYear = new Date().getFullYear();

    // Count existing employees for this company+year to get serial number
    const companyInitials = getCompanyInitials(companyName);
    const existingCount = await User.countDocuments({
      companyInitials,
      joinYear,
    });
    const serialNumber = existingCount + 1;

    // Generate login ID
    const loginId = generateLoginId(companyName, name, joinYear, serialNumber);

    // Generate temporary password
    const accountPassword = isInitialSetup && password ? password : generateTempPassword(name);
    const accountRole = isInitialSetup ? 'HR' : (role || 'Employee');

    // Handle company logo (uploaded via multer)
    let companyLogo = '';
    if (req.file) {
      companyLogo = `/uploads/${req.file.filename}`;
    }

    // Create user in DB
    const newUser = await User.create({
      loginId,
      companyName,
      companyInitials,
      name,
      email: email.toLowerCase(),
      phone: phone || '',
      password: accountPassword,
      role: accountRole,
      joinYear,
      serialNumber,
      isPasswordChanged: false,
      companyLogo,
      jobTitle: jobTitle || (accountRole === 'HR' ? 'HR Manager' : 'Software Engineer'),
      department: department || (accountRole === 'HR' ? 'Human Resources' : 'Engineering'),
      joinDate: new Date().toISOString().split('T')[0],
    });

    // Return the generated credentials to HR (they share these with the employee)
    return res.status(201).json({
      success: true,
      message: 'Employee registered successfully.',
      data: {
        loginId: newUser.loginId,
        name: newUser.name,
        email: newUser.email,
        temporaryPassword: accountPassword, // plain text — shown once to HR
        role: newUser.role,
        companyName: newUser.companyName,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during registration.',
      error: error.message,
    });
  }
};

// ─── @route  POST /api/auth/login ────────────────────────────────────────────
// @desc    Login with loginId OR email + password
// @access  Public
const login = async (req, res) => {
  try {
    const { loginId, email, password } = req.body;

    if ((!loginId && !email) || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your Login ID (or email) and password.',
      });
    }

    // Find user by loginId OR email — include password field (it's select:false)
    const query = loginId
      ? { loginId: loginId.toUpperCase() }
      : { email: email.toLowerCase() };

    const user = await User.findOne(query).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Check your Login ID and password.',
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Check your Login ID and password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Contact HR.',
      });
    }

    // Sign JWT
    const token = signToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      data: user.toSafeObject(),
      // Warn frontend if password hasn't been changed yet
      requiresPasswordChange: !user.isPasswordChanged,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during login.',
      error: error.message,
    });
  }
};

// ─── @route  PUT /api/auth/change-password ───────────────────────────────────
// @desc    Employee changes their system-generated password
// @access  Private (requires JWT)
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters.',
      });
    }

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    // Update password and mark as changed
    user.password = newPassword;
    user.isPasswordChanged = true;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (error) {
    console.error('Change password error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while changing password.',
      error: error.message,
    });
  }
};

// ─── @route  GET /api/auth/me ─────────────────────────────────────────────────
// @desc    Get current logged-in user's profile
// @access  Private
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    return res.status(200).json({ success: true, data: user.toSafeObject() });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { registerEmployee, login, changePassword, getMe };
