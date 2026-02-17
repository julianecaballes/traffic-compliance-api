# Traffic Compliance & Violation Management API

Express.js mock API for traffic violations, payments, driver summaries, vehicle compliance status, and audit logs.

## Overview

The Traffic Compliance & Violation Management API is a **GET-only** backend service designed to simulate operational traffic enforcement workflows at the local government level.

It centralizes violation records, payment tracking, driver risk summaries, vehicle compliance checks, and audit logs using structured mock data.

## Quickstart

```bash
npm install
npm run dev
```

Default base URL: `http://localhost:3000`

Optional env var:
- `PORT` (default `3000`)

Example:
```bash
# PowerShell
$env:PORT=3001; npm run dev
```

## Health

- `GET /health` -> `{ "status": "ok" }`

## Error format

All errors return JSON:

```json
{
  "error": { "code": "NOT_FOUND", "message": "Endpoint not found" }
}
```

## Pagination (list endpoints)

List responses return:

```json
{
  "meta": { "limit": 20, "offset": 0, "total": 123 },
  "data": []
}
```

Supported query params:
- `limit` (1-100)
- `offset` (0+)

## Validation rules

- `limit` must be an integer (1-100)
- `offset` must be a non-negative integer
- `/violations`:
  - `status` must be one of `unpaid|resolved|paid`
  - `issuance_type` must be one of `manual|digital`
- `/payments`:
  - `payment_status` must be one of `confirmed|pending|failed`
  - `from` and `to` must follow `YYYY-MM-DD`
  - `from` must be less than or equal to `to`

## Endpoints

### Violations

- `GET /violations`
  - Filters: `status` (`unpaid|resolved|paid`), `issuance_type` (`manual|digital`), `driver_id`, `plate_number`
  - Pagination: `limit`, `offset`
- `GET /violations/:id`
- `GET /violations/:id/audit-log`

Examples:
```bash
curl http://localhost:3000/violations
curl "http://localhost:3000/violations?status=unpaid&limit=5&offset=0"
curl http://localhost:3000/violations/VIO-2025-00123
curl http://localhost:3000/violations/VIO-2025-00123/audit-log
```

### Payments

- `GET /payments`
  - Filters: `violation_id`, `payment_status` (`confirmed|pending|failed`), `from`/`to` (`YYYY-MM-DD`)
  - Pagination: `limit`, `offset`
- `GET /payments/:id`

Examples:
```bash
curl http://localhost:3000/payments
curl "http://localhost:3000/payments?payment_status=confirmed"
curl http://localhost:3000/payments/PAY-88921
```

### Drivers

- `GET /drivers/:id/violations`
- `GET /drivers/:id/violation-summary`

Examples:
```bash
curl http://localhost:3000/drivers/DRV-10293/violations
curl http://localhost:3000/drivers/DRV-10293/violation-summary
```

### Vehicles

- `GET /vehicles/:plate/compliance-status`

Example:
```bash
curl http://localhost:3000/vehicles/ABC1234/compliance-status
```

## Demo flow (2-3 minutes)

1) Show home + health:
   - `GET /` (endpoint list)
   - `GET /health`
2) List + filter violations:
   - `GET /violations`
   - `GET /violations?status=unpaid&limit=5&offset=0`
3) Drill into one violation + audit log:
   - `GET /violations/VIO-2025-00123`
   - `GET /violations/VIO-2025-00123/audit-log`
4) Payments:
   - `GET /payments?payment_status=confirmed`
   - `GET /payments/PAY-88921`
5) Driver summary + vehicle compliance:
   - `GET /drivers/DRV-10293/violation-summary`
   - `GET /vehicles/ABC1234/compliance-status`
6) Professional error handling:
   - `GET /vehicles/ABC1234/compliances-status` (JSON 404)

Demo assets:
- Talk track: `docs/demo-script.md`
- Request set: `docs/requests.http`

## Project structure

```
src/
  data/      # mock JSON datasets
  routes/    # resource routes (violations, payments, drivers, vehicles)
  utils/     # shared helpers (datastore, pagination, response, validation)
  server.js  # app wiring + global middleware
```

