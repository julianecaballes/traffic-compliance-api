const express = require("express");
const router = express.Router();

const { violations, auditLogs } = require("../utils/dataStore");
const { paginate } = require("../utils/pagination");
const { notFound } = require("../utils/response");
const {
  validateOptionalEnum,
  validateOptionalInt
} = require("../utils/validate");

router.get("/", (req, res) => {
  const { status, issuance_type, driver_id, plate_number, limit, offset } = req.query;

  if (!validateOptionalInt(res, "limit", limit, { min: 1, max: 100 }).ok) return;
  if (!validateOptionalInt(res, "offset", offset, { min: 0, max: 1000000 }).ok) return;

  if (
    !validateOptionalEnum(res, "status", status, ["unpaid", "resolved", "paid"]).ok
  )
    return;
  if (
    !validateOptionalEnum(res, "issuance_type", issuance_type, ["manual", "digital"])
      .ok
  )
    return;

  let results = [...violations];

  if (status) results = results.filter((v) => v.status === status);
  if (issuance_type) results = results.filter((v) => v.issuance_type === issuance_type);
  if (driver_id) results = results.filter((v) => v.driver_id === driver_id);
  if (plate_number)
    results = results.filter((v) => v.vehicle_plate_number === plate_number);

  return res.json(paginate(results, limit, offset));
});

// GET /violations/:id/audit-log
router.get("/:id/audit-log", (req, res) => {
  const id = req.params.id;

  const v = violations.find((x) => x.violation_id === id);
  if (!v) return notFound(res, "Violation not found");

  const log = auditLogs.find((a) => a.violation_id === id);
  return res.json({
    violation_id: id,
    events: log ? log.events : []
  });
});

router.get("/:id", (req, res) => {
  const v = violations.find((x) => x.violation_id === req.params.id);
  if (!v) return notFound(res, "Violation not found");
  return res.json(v);
});

module.exports = router;
