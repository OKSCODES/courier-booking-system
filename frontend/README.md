# Courier Frontend

Frontend for the Mini Courier Booking & Tracking System assessment.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS

## Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variable

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Use your deployed backend API URL after deploying the Express backend.

## Pages

- `/` Home page
- `/login` Login
- `/register` Register
- `/dashboard` Customer bookings dashboard
- `/bookings/new` Create booking
- `/admin` Admin booking and shipment management
- `/track` Shipment tracking page

## Default Admin

Use the admin account configured in the backend `.env` file:

```text
admin@courier.com
admin12345
```

## Notes

© 2026. Submitted solely for evaluation purposes. Unauthorized commercial use or redistribution is prohibited.
