const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    // Auto-generated Login ID: [CompanyInitials][NameInitials][Year][Serial]
    // Example: OIJODO20220001
    loginId: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
      trim: true,
    },

    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    // First 2 letters of company name used in loginId generation
    companyInitials: {
      type: String,
      required: true,
      uppercase: true,
      maxlength: 2,
    },

    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },

    phone: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false, // never returned in queries by default
    },

    role: {
      type: String,
      enum: ['Employee', 'HR', 'Admin'],
      default: 'Employee',
    },

    // Year of joining — used in loginId
    joinYear: {
      type: Number,
      required: true,
      default: () => new Date().getFullYear(),
    },

    // 4-digit serial number of joining for that year
    serialNumber: {
      type: Number,
      required: true,
    },

    // Whether the user has changed their system-generated password
    isPasswordChanged: {
      type: Boolean,
      default: false,
    },

    // Company logo (uploaded by HR during sign-up/registration)
    companyLogo: {
      type: String,
      default: '',
    },

    // Employee profile details
    jobTitle: {
      type: String,
      default: 'Employee',
    },

    department: {
      type: String,
      default: 'General',
    },

    joinDate: {
      type: String,
      default: () => new Date().toISOString().split('T')[0],
    },

    address: {
      type: String,
      default: '',
    },

    avatar: {
      type: String,
      default: '',
    },

    salary: {
      basic: { type: Number, default: 40000 },
      hra: { type: Number, default: 16000 },
      allowances: { type: Number, default: 10000 },
      deductions: { type: Number, default: 4000 },
      pf: { type: Number, default: 3200 },
      netSalary: { type: Number, default: 58800 },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual: full login info (don't expose password)
userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    loginId: this.loginId,
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    companyName: this.companyName,
    companyLogo: this.companyLogo,
    joinYear: this.joinYear,
    isPasswordChanged: this.isPasswordChanged,
    jobTitle: this.jobTitle,
    department: this.department,
    joinDate: this.joinDate,
    avatar: this.avatar,
    salary: this.salary,
  };
};

module.exports = mongoose.model('User', userSchema);
