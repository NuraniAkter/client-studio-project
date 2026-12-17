# StudioSpace — Creative Studio Marketplace

> **Live Site:** [https://your-client.vercel.app](https://your-client.vercel.app) — _replace this URL with your deployed Vercel client URL._
>
> **Local app:** [http://localhost:3000](http://localhost:3000) · **API:** [http://localhost:8000](http://localhost:8000)

StudioSpace is a full-stack studio booking marketplace where creators can discover and reserve photography studios, film stages, podcast lounges, music suites, and workshops, while hosts can list and manage their own spaces.

## Features

- 🔍 **Explore & search studios** — search by keyword, filter by category and hourly price range, and sort by newest, rating, or price.
- 📸 **Rich studio listings** — gallery carousel, amenities, capacity, location, host profile, reviews, and real-time availability for a selected date.
- 📅 **Smart booking system** — hourly booking with automatic double-booking prevention against `Confirmed` slots; renters request/cancel, hosts confirm/complete/cancel.
- 🏠 **Host dashboard** — publish, edit, and delete studio listings (with image upload), manage incoming booking requests, and track revenue and stats.
- ❤️ **Saved studios (wishlist)** — creators can save/unsave studios and view them from a dedicated wishlist page.
- 🔐 **Secure authentication** — Better Auth with email/password and Google OAuth; Express API routes are protected by Better Auth JWTs verified through JWKS.
- 🧾 **Booking invoices** — download a PDF invoice for a booking.
- 📱 **Responsive UI** — modern, responsive interface built with shadcn/ui, Base UI, Tailwind CSS, and light/dark theme support.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Client** | Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI), lucide-react, Swiper, Recharts, react-hot-toast, jsPDF |
| **Server** | Node.js, Express 5, MongoDB Node Driver, `jose` (remote JWKS verification), `cors`, `dotenv` |
| **Auth** | Better Auth (MongoDB adapter, email/password + Google), Better Auth JWT plugin + `jwtClient()` |
| **Database** | MongoDB Atlas (`studiospace` database — `studios`, `bookings`, `wishlists`) |
| **Deploy** | Vercel (client) + Render/Railway (Express server) |

## Project Structure

```text
assig-8/
├── client/   # Next.js frontend + Better Auth handler
└── server/   # Express REST API + uploads + seed data
```

## Local Setup

### 1. Prerequisites

- Node.js 20+ and npm
- A MongoDB database (Atlas or local)
- Google OAuth credentials (optional, only needed for Google sign-in)

### 2. Server setup

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
CLIENT_URL=http://localhost:3000
SERVER_PUBLIC_URL=http://localhost:8000
```

Start the API:

```bash
npm run dev
```

The server runs at `http://localhost:8000` and automatically seeds demo studios when the `studios` collection is empty.

### 3. Client setup

```bash
cd client
npm install
```

Create `client/.env` (or `.env.local`):

```env
MONGO_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

Start the client:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Both client and server should be running together for authentication and protected API calls.

### 4. Useful scripts

| Location | Command | Purpose |
| --- | --- | --- |
| `client/` | `npm run dev` | Start Next.js dev server |
| `client/` | `npm run build` | Production build |
| `client/` | `npm run lint` | Run ESLint |
| `client/` | `npx tsc --noEmit` | TypeScript check |
| `server/` | `npm run dev` | Start Express with nodemon |
| `server/` | `npm start` | Start Express with Node |

## Examiner Test Credentials

Use the following demo account to test protected features (dashboard, add/edit studio, bookings, wishlist):

- **Email:** `examiner@studiospace.dev`
- **Password:** `Examiner@123`

You can also create a new account using the **Register** page.

## Deployment Notes

**Client (Vercel)** — set these environment variables in Vercel → Project → Settings → Environment Variables:

- `NEXT_PUBLIC_API_URL` = deployed server URL (e.g. `https://your-server.onrender.com`)
- `NEXT_PUBLIC_BETTER_AUTH_URL` = deployed client URL (e.g. `https://your-client.vercel.app`)
- `BETTER_AUTH_URL` = deployed client URL
- `MONGO_URI`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

**Server (Render/Railway)** — set:

- `CLIENT_URL` = deployed client URL
- `SERVER_PUBLIC_URL` = deployed server URL (used for uploaded image URLs)
- `MONGO_URI`, `PORT`

> The Express server uses a long-running `app.listen()` process, so host it on Render/Railway (not as a Vercel serverless function) or add a serverless entrypoint first.
