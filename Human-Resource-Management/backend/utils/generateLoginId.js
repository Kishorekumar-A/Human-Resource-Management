/**
 * Generates a Login ID in the format:
 * [CompanyInitials(2)][NameInitials(4)][Year(4)][Serial(4)]
 *
 * Example: OIJODO20220001
 *   OI   = Odoo India (first 2 letters of company)
 *   JODO = John Doe (first 2 letters of first name + first 2 letters of last name)
 *   2022 = Year of joining
 *   0001 = Serial number for that year
 *
 * @param {string} companyName  - Full company name (e.g. "Odoo India")
 * @param {string} fullName     - Employee full name (e.g. "John Doe")
 * @param {number} joinYear     - Year of joining (e.g. 2022)
 * @param {number} serialNumber - Sequential number for that year (e.g. 1)
 * @returns {string} Generated login ID
 */
const generateLoginId = (companyName, fullName, joinYear, serialNumber) => {
  // Step 1: Company initials — first 2 letters of company name (no spaces)
  const companyClean = companyName.replace(/\s+/g, '').toUpperCase();
  const companyInitials = companyClean.substring(0, 2);

  // Step 2: Name initials — split name into words
  const nameParts = fullName.trim().split(/\s+/);
  let nameInitials = '';

  if (nameParts.length === 1) {
    // Single word name: take first 4 letters
    nameInitials = nameParts[0].substring(0, 4).toUpperCase();
  } else {
    // Multi-word name: first 2 letters of first word + first 2 letters of last word
    const firstName = nameParts[0].substring(0, 2).toUpperCase();
    const lastName = nameParts[nameParts.length - 1].substring(0, 2).toUpperCase();
    nameInitials = firstName + lastName;
  }

  // Pad nameInitials to 4 chars if short
  nameInitials = nameInitials.padEnd(4, 'X');

  // Step 3: Year (4-digit)
  const year = String(joinYear);

  // Step 4: Serial number (4-digit zero-padded)
  const serial = String(serialNumber).padStart(4, '0');

  return `${companyInitials}${nameInitials}${year}${serial}`;
};

/**
 * Gets the company initials (first 2 letters, no spaces, uppercase)
 * @param {string} companyName
 * @returns {string}
 */
const getCompanyInitials = (companyName) => {
  return companyName.replace(/\s+/g, '').substring(0, 2).toUpperCase();
};

module.exports = { generateLoginId, getCompanyInitials };
