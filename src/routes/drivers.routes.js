const express = require("express");
const router = express.Router();

const { violations } = require("../utils/dataStore");
const { notFound } = require("../utils/response");

function computeRisk(totalViolations, unpaidCount) {
  const score = totalViolations * 2 + unpaidCount * 2;
  const level = score >= 10 ? "High" : score >= 6 ? "Medium" : "Low";
  return { score, level };
}

// GET /drivers/:id/violations
router.get("/:id/violations", (req, res) => {
  const driverId = req.params.id;
  const list = violations.filter((v) => v.driver_id === driverId);

  if (list.length === 0) return notFound(res, "Driver has no violations or not found");
  return res.json({ driver_id: driverId, violations: list });
});

// GET /drivers/:id/violation-summary
router.get("/:id/violation-summary", (req, res) => {
  const driverId = req.params.id;
  const list = violations.filter((v) => v.driver_id === driverId);

  if (list.length === 0) return notFound(res, "Driver has no violations or not found");

  const total = list.length;
  const unpaid = list.filter((v) => v.status === "unpaid").length;
  const repeat_offender = total >= 3;

  const last_violation_date = list.map((v) => v.date_issued).sort().slice(-1)[0];

  const { score, level } = computeRisk(total, unpaid);

  return res.json({
    driver_id: driverId,
    total_violations: total,
    repeat_offender,
    unpaid_violations: unpaid,
    risk_score: score,
    risk_level: level,
    last_violation_date
  });
});

module.exports = router;
