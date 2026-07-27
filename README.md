# FixIt Mobile — Mobile Repair Pickup & Delivery (MERN Stack)

A complete, production-ready MERN stack web application for a mobile repair pickup & delivery service. Customers book repairs from home, track progress live, and admins manage requests through a full dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js (Vite), TypeScript, Tailwind CSS, React Router, Axios, React Hook Form, Lucide icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Auth** | JWT (jsonwebtoken) + bcryptjs password hashing |
| **Security** | Helmet, CORS, express-rate-limit, input validation, error handling |

## Project Structure

```
fixit-mobile/
├── client/                  # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/      # Navbar, Footer
│   │   │   └── ui/           # ScrollReveal, StatusBadge, Skeleton, Timeline, EmptyState
│   │   ├── contexts/         # AuthContext (JWT), ThemeContext, ToastContext
│   │   ├── lib/              # constants.ts, utils.ts
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── BookRepair.tsx
│   │   │   ├── Success.tsx
│   │   │   ├── TrackRepair.tsx
│   │   │   ├── NotFound.tsx
│   │   │   ├── ServerError.tsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.tsx
│   │   │       ├── AdminLayout.tsx
│   │   │       ├── AdminDashboard.tsx
│   │   │       ├── AdminRepairs.tsx
│   │   │       └── AdminRepairDetails.tsx
│   │   ├── services/         # api.js (axios), repairService.ts, adminService.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── server/                   # Backend (Node + Express + MongoDB)
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Repair.js
│   │   ├── Admin.js
│   │   └── Notification.js
│   ├── controllers/
│   │   ├── repairController.js
│   │   ├── adminController.js
│   │   └── dashboardController.js
│   ├── routes/
│   │   ├── repairRoutes.js
│   │   ├── adminRoutes.js
│   │   └── dashboardRoutes.js
│   ├── middleware/
│   │   ├── auth.js           # JWT verification
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── rateLimiter.js
│   ├── utils/
│   │   ├── generateToken.js  # JWT sign/verify
│   │   ├── repairId.js       # REP-2026-000001 generator
│   │   ├── validators.js
│   │   └── seed.js           # Seed admin + sample repairs
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local installation or MongoDB Atlas free tier)

### 1. Backend Setup

```bash
cd fixit-mobile/server
npm install
```

Create `.env` from `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string:
```
MONGO_URI=mongodb://127.0.0.1:27017/fixit_mobile
JWT_SECRET=your_long_random_secret_string
CLIENT_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev
```

The API runs on `http://localhost:5000`.

Optional — seed sample data and a default admin:
```bash
npm run seed
```
This creates an admin (`admin@fixitmobile.com` / `admin123`) and 4 sample repairs.

### 2. Frontend Setup

```bash
cd fixit-mobile/client
npm install
```

Start the client:
```bash
npm run dev
```

The app runs on `http://localhost:5173`.

## Environment Variables

### Server (`server/.env`)
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/fixit_mobile` |
| `JWT_SECRET` | JWT signing secret | — (required) |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `ADMIN_JWT_EXPIRES_IN` | Admin token lifetime | `30d` |
| `CLIENT_URL` | Frontend origin for CORS | `http://localhost:5173` |
| `EMAIL_USER` | Gmail address used to send repair confirmations | — |
| `EMAIL_PASS` | Gmail App Password for `EMAIL_USER` | — |
| `EMAIL_FROM` | Optional sender display address | `Mythri Mobiles <EMAIL_USER>` |

For repair-confirmation emails, create a [Google App Password](https://myaccount.google.com/apppasswords) for the Gmail account used by `EMAIL_USER`; regular Gmail account passwords are not supported. If Gmail SMTP is unavailable, the repair request is still saved and the delivery error is logged by the server.

### Client
No environment variables are required for local development. The Axios client in `src/services/api.js` is configured with `http://localhost:5000/api`. For production, update the `baseURL` in `api.js` or refactor to use `import.meta.env.VITE_API_URL`.

## MongoDB Setup

### Local MongoDB
1. Install MongoDB Community Edition for your OS.
2. Start the MongoDB service (`mongod`).
3. The default connection string `mongodb://127.0.0.1:27017/fixit_mobile` will create the `fixit_mobile` database automatically on first write.

### MongoDB Atlas (cloud)
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Add a database user and allow network access from your IP.
3. Copy the connection string (e.g. `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/fixit_mobile`) into `MONGO_URI`.

## Features

### Customer Website
- **Home** — premium landing page: hero, services, how-it-works, why-choose-us, stats, testimonials, FAQ, contact (Google Map, WhatsApp, Call, Email, contact form)
- **Book Repair** — validated form (name, phone, email, address, brand, model, IMEI, problem, pickup date/time). Generates `REP-2026-000001` ID and shows success page.
- **Track Repair** — lookup by Repair ID or phone. Shows status, full timeline, device details, pickup info, estimated delivery, technician notes.
- **404 & 500** error pages

### Admin Panel (`/admin`)
- **Auth** — JWT sign-in & sign-up with bcrypt password hashing
- **Dashboard** — status cards (Total, Pending, Accepted, Picked Up, Repairing, Waiting Parts, Ready, Delivered, Cancelled), monthly repairs chart, status distribution, recent repairs, notifications
- **Repair Management** — searchable, filterable, paginated, sortable table
- **Repair Details** — customer/device info, edit notes/costs/dates, 8 status update buttons, delete with confirmation, full repair history timeline

### UI/UX
- Dark mode (persisted), glassmorphism, scroll-reveal animations, toast notifications, loading skeletons, empty states, fully responsive

## Repair Status Timeline

```
Pending → Accepted → Pickup Scheduled → Picked Up → Repairing
  → Waiting For Parts → Ready For Delivery → Delivered
  (or → Cancelled at any point)
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Customer APIs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/repairs` | Book a new repair | None |
| `GET` | `/repairs/track?repairId=REP-2026-000001` | Track by Repair ID | None |
| `GET` | `/repairs/track?phone=+15550102001` | Track by phone | None |

### Admin APIs
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/admin/signup` | Create admin account | None |
| `POST` | `/admin/login` | Admin login | None |
| `GET` | `/admin/me` | Get current admin | JWT |
| `GET` | `/admin/repairs` | List all repairs (paginated) | JWT |
| `GET` | `/admin/repairs/:repairId` | Get single repair | JWT |
| `PUT` | `/admin/repairs/:repairId/status` | Update status | JWT |
| `PUT` | `/admin/repairs/:repairId/details` | Update notes/costs/dates | JWT |
| `DELETE` | `/admin/repairs/:repairId` | Delete repair | JWT |
| `GET` | `/dashboard/stats` | Dashboard statistics | JWT |

### Query Parameters for `/admin/repairs`
| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default 1) |
| `limit` | number | Items per page (default 10, max 50) |
| `search` | string | Search by repairId, name, phone, brand, model |
| `status` | string | Filter by status |
| `sort` | string | Sort field (createdAt, repairId, status, pickupDate) |
| `order` | string | `asc` or `desc` |

## Database Models

### Customer
```
name (String, required)
phone (String, required, indexed)
email (String)
address (String)
timestamps
```

### Repair
```
repairId (String, unique, required, indexed)
customer: { name, phone, email, address }
device: { brand, model, imei }
problem (String, required)
pickupDate (Date, required)
pickupTime (String, required)
status (String, enum, default 'Pending', indexed)
technicianNotes (String)
estimatedCost (Number)
finalCost (Number)
deliveryDate (Date)
history: [{ status, note, changedAt }]
timestamps
```

### Admin
```
name (String, required)
email (String, unique, required, indexed)
password (String, required, hashed with bcrypt)
role (String, enum: admin | superadmin)
timestamps
```

### Notification
```
type (String, required)
message (String, required)
read (Boolean, default false)
timestamps
```

## Deployment

### Frontend → Vercel
1. Push the repo to GitHub.
2. In Vercel, import the repo and set the root directory to `client`.
3. Set environment variable `VITE_API_URL` to your deployed backend URL (e.g. `https://fixit-mobile-api.onrender.com/api`).
4. Build command: `npm run build` — Output directory: `dist`.

### Backend → Render
1. In Render, create a new Web Service from your repo.
2. Set the root directory to `server`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL).
6. Update the frontend `VITE_API_URL` to the Render backend URL.

## Admin Access

1. Go to `http://localhost:5173/admin`
2. Sign up (first visit) or sign in (returning)
3. Redirected to `/admin/dashboard`

Or run `npm run seed` in the server directory to create:
- Email: `admin@fixitmobile.com`
- Password: `admin123`

## License

MIT
# mytri-mobiles
