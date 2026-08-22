// Base URL for the backend API
const API_BASE = 'http://localhost:5000/api';

// ─── Helper: get token from localStorage ─────────────────────────────────────
const getToken = () => localStorage.getItem('hrms_token');

// ─── Helper: build headers ────────────────────────────────────────────────────
const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

// ─── Login ────────────────────────────────────────────────────────────────────
/**
 * Login with loginId OR email + password.
 * @param {string} loginIdOrEmail - The employee's login ID or email
 * @param {string} password
 * @returns {Promise<{ success, token, data, requiresPasswordChange, message }>}
 */
export const loginUser = async (loginIdOrEmail, password) => {
  // Detect if input is an email or a loginId
  const isEmail = loginIdOrEmail.includes('@');
  const body = isEmail
    ? { email: loginIdOrEmail, password }
    : { loginId: loginIdOrEmail, password };

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (data.success && data.token) {
    localStorage.setItem('hrms_token', data.token);
  }

  return data;
};

// ─── Register Employee (HR/Admin only) ───────────────────────────────────────
/**
 * HR creates a new employee. System auto-generates loginId + temp password.
 * @param {FormData} formData - includes companyName, name, email, phone, role, companyLogo (file)
 * @returns {Promise<{ success, data: { loginId, temporaryPassword, ... }, message }>}
 */
export const registerEmployee = async (formData) => {
  const token = getToken();
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    // Do not send "Bearer null" during first-time HR setup.
    headers: token ? {
      Authorization: `Bearer ${token}`,
      // Don't set Content-Type — let the browser set multipart/form-data boundary
    } : {},
    body: formData,
  });

  return await res.json();
};

// ─── Change Password ──────────────────────────────────────────────────────────
/**
 * Change the currently logged-in user's password.
 * @param {string} currentPassword
 * @param {string} newPassword
 */
export const changePassword = async (currentPassword, newPassword) => {
  const res = await fetch(`${API_BASE}/auth/change-password`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ currentPassword, newPassword }),
  });

  return await res.json();
};

// ─── Get Current User ─────────────────────────────────────────────────────────
/**
 * Fetch the current user's profile from backend.
 */
export const getMe = async () => {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: authHeaders(),
  });

  return await res.json();
};

// ─── Logout helper ────────────────────────────────────────────────────────────
export const logoutUser = () => {
  localStorage.removeItem('hrms_token');
};

// ─── Health check ─────────────────────────────────────────────────────────────
export const checkBackendHealth = async () => {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return await res.json();
  } catch {
    return { success: false, message: 'Backend unreachable' };
  }
};
