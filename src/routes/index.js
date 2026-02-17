const express = require("express");
const router = express.Router();

router.use("/violations", require("./violations.routes"));
router.use("/payments", require("./payments.routes"));
router.use("/drivers", require("./drivers.routes"));
router.use("/vehicles", require("./vehicles.routes"));

module.exports = router;

