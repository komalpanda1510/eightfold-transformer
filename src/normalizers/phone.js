const { parsePhoneNumberFromString } = require("libphonenumber-js");

function normalizePhone(phone) {
  if (!phone) return null;

  const parsed = parsePhoneNumberFromString(phone, "IN");

  if (!parsed) return null;

  return parsed.number;
}

module.exports = normalizePhone;