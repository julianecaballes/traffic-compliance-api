const express = require("express");
const router = express.Router();

const { payments } = require("../utils/dataStore");
const { paginate } = require("../utils/pagination");
const { notFound } = require("../utils/response");
const {
  validateOptionalDate,
  validateOptionalEnum,
  validateOptionalInt,
  validateDateRange
} = require("../utils/validate");

// GET /payments?violation_id=&payment_status=&from=&to=&limit=&offset=
router.get("/", (req, res) => {
  const { violation_id, payment_status, from, to, limit, offset } = req.query;

  if (!validateOptionalInt(res, "limit", limit, { min: 1, max: 100 }).ok) return;
  if (!validateOptionalInt(res, "offset", offset, { min: 0, max: 1000000 }).ok) return;

  if (
    !validateOptionalEnum(res, "payment_status", payment_status, [
      "confirmed",
      "pending",
      "failed"
    ]).ok
  )
    return;

  if (!validateOptionalDate(res, "from", from).ok) return;
  if (!validateOptionalDate(res, "to", to).ok) return;
  if (!validateDateRange(res, from, to).ok) return;

  let results = [...payments];

  if (violation_id) results = results.filter((p) => p.violation_id === violation_id);
  if (payment_status)
    results = results.filter((p) => p.payment_status === payment_status);

  if (from) results = results.filter((p) => p.payment_date >= from);
  if (to) results = results.filter((p) => p.payment_date <= to);

  return res.json(paginate(results, limit, offset));
});

// GET /payments/:id
router.get("/:id", (req, res) => {
  const p = payments.find((x) => x.payment_id === req.params.id);
  if (!p) return notFound(res, "Payment not found");
  return res.json(p);
});

module.exports = router;
