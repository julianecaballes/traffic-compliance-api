const express = require("express");
const router = express.Router();

const { vehicles } = require("../utils/dataStore");
const { notFound } = require("../utils/response");

function daysToExpiry(expiryDate) {
  const today = new Date();
  const exp = new Date(expiryDate);
  const diff = exp.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// GET /vehicles/:plate/compliance-status
router.get("/:plate/compliance-status", (req, res) => {
  const plate = req.params.plate;
  const vehicle = vehicles.find((v) => v.plate_number === plate);

  if (!vehicle) return notFound(res, "Vehicle not found");

  const dte = daysToExpiry(vehicle.registration_expiry);
  const compliance_status =
    vehicle.registration_status !== "active"
      ? "non-compliant"
      : dte < 0
        ? "expired"
        : dte <= 30
          ? "expiring_soon"
          : "compliant";

  return res.json({
    plate_number: vehicle.plate_number,
    vehicle_type: vehicle.vehicle_type,
    registration_expiry: vehicle.registration_expiry,
    registration_status: vehicle.registration_status,
    days_to_expiry: dte,
    compliance_status
  });
});

module.exports = router;
