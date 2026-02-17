const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Traffic Compliance & Violation Management API",
    version: "1.0.0",
    endpoints: [
      "GET /violations",
      "GET /violations/:id",
      "GET /violations/:id/audit-log",
      "GET /payments",
      "GET /payments/:id",
      "GET /drivers/:id/violations",
      "GET /drivers/:id/violation-summary",
      "GET /vehicles/:plate/compliance-status"
    ]
  });
});

app.use("/", require("./routes"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
