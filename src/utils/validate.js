const { badRequest } = require("./response");

function isIntegerString(value) {
  return typeof value === "string" && /^-?\d+$/.test(value.trim());
}

function validateOptionalInt(res, name, value, { min = -Infinity, max = Infinity } = {}) {
  if (value === undefined) return { ok: true };
  if (!isIntegerString(value)) {
    badRequest(res, `${name} must be an integer`);
    return { ok: false };
  }

  const n = parseInt(value, 10);
  if (n < min || n > max) {
    badRequest(res, `${name} must be between ${min} and ${max}`);
    return { ok: false };
  }

  return { ok: true, value: n };
}

function validateOptionalEnum(res, name, value, allowed) {
  if (value === undefined) return { ok: true };
  if (!allowed.includes(value)) {
    badRequest(res, `${name} must be one of: ${allowed.join(", ")}`);
    return { ok: false };
  }
  return { ok: true, value };
}

function isValidYYYYMMDD(value) {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map((x) => parseInt(x, 10));
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function validateOptionalDate(res, name, value) {
  if (value === undefined) return { ok: true };
  if (!isValidYYYYMMDD(value)) {
    badRequest(res, `${name} must be a date in YYYY-MM-DD format`);
    return { ok: false };
  }
  return { ok: true, value };
}

function validateDateRange(res, from, to) {
  if (from !== undefined && to !== undefined && from > to) {
    badRequest(res, "from must be less than or equal to to");
    return { ok: false };
  }
  return { ok: true };
}

module.exports = {
  validateOptionalInt,
  validateOptionalEnum,
  validateOptionalDate,
  validateDateRange
};

