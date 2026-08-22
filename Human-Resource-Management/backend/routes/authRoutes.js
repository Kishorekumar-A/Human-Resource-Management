const express = require('express');
const multer = require('multer');
const path = require('path');
const { registerEmployee, login, changePassword, getMe } = require('../controllers/authController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

// ─── Multer config for company logo upload ────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `logo-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp|svg/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed for the logo.'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter,
});

// ─── Routes ───────────────────────────────────────────────────────────────────

// POST /api/auth/login
// Public — login with loginId (or email) + password
router.post('/login', login);

// POST /api/auth/register
// Private — HR/Admin creates a new employee (auto loginId + auto password)
router.post(
  '/register',
  optionalProtect,
  upload.single('companyLogo'),
  registerEmployee
);

// PUT /api/auth/change-password
// Private — employee changes their system-generated password
router.put('/change-password', protect, changePassword);

// GET /api/auth/me
// Private — get current user's profile
router.get('/me', protect, getMe);

module.exports = router;
