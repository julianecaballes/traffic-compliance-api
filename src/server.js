const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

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

app.use((req, res) => {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: "Endpoint not found" }
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    error: {
      code: err.code || "INTERNAL_SERVER_ERROR",
      message: err.message || "Something went wrong"
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
