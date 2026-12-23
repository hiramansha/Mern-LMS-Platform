# Mern-LMS-Platform
Full-stack MERN Learning Management System (LMS) built with TypeScript, Node.js, Express, MongoDB, Redis, Cloudinary, and Next.js. Includes OTP auth, JWT/RBAC, course management, orders, notifications, and admin analytics.

## Setup & Routes
- **Client (`client/`)**: `npm install && npm run build && npm run start` (runs on `http://localhost:3000`).
- **Server (`server/`)**: Set `ORIGIN` (default `http://localhost:3000`), `PORT`, and MongoDB/auth env vars in an untracked `.env` file.
- **API Base**: `/api/v1` (`userRouter`, `courseRouter`, `orderRouter`, `notificationRouter`).
- **Key Routes**: `/courses`, `/course/[id]`, `/my-courses`, `/instructor`, `/admin`.
