# Courier Backend API

Backend for the Mini Courier Booking & Tracking System assessment.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Setup

```bash
cd courier-backend
npm install
cp .env.example .env
npm run dev
```

Update `.env` with your MongoDB Atlas connection string.

## Default Admin

If these values are present in `.env`, the server creates a default admin automatically:

```env
ADMIN_EMAIL=admin@courier.com
ADMIN_PASSWORD=admin12345
```

## API Routes

### Auth

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Customer Bookings

```http
POST /api/bookings
GET  /api/bookings/my-bookings
```

### Admin Bookings

```http
GET   /api/bookings
PATCH /api/bookings/:id/approve
PATCH /api/bookings/:id/reject
```

### Shipments

```http
GET   /api/shipments/track/:trackingNumber
GET   /api/shipments
PATCH /api/shipments/:id/status
```

## Booking Status

```text
Pending
Approved
Rejected
```

## Shipment Status Workflow

```text
Approved
In Transit
Delivered
```

## Tracking Number Format

```text
TRK-1001
TRK-1002
TRK-1003
```

## Notes

© 2026. Submitted solely for evaluation purposes. Unauthorized commercial use or redistribution is prohibited.
