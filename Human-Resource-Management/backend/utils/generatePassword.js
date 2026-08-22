/**
 * Generates a secure temporary password for new employees.
 * The password is system-generated and the employee is expected
 * to change it on first login.
 *
 * Format: [Name][4-digit random][Special char]
 * Example: John@8472
 *
 * @param {string} name - Employee's full name
 * @returns {string} Temporary password
 */
const generateTempPassword = (name) => {
  const firstName = name.trim().split(' ')[0];
  // Capitalize first letter
  const namepart = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  const randomNum = Math.floor(1000 + Math.random() * 9000); // 4-digit
  const specials = ['@', '#', '!', '$'];
  const special = specials[Math.floor(Math.random() * specials.length)];
  return `${namepart}${special}${randomNum}`;
};

module.exports = { generateTempPassword };
