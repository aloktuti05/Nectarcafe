# ☕ Nectar Cafe Website

A premium, animated café website with table booking system and contact form backend.

---

## Project Structure

```
nectar-cafe/
├── index.html              ← Complete frontend (self-contained)
├── README.md
└── backend/
    ├── server.js           ← Express API server
    ├── package.json
    └── .env.example        ← Copy to .env and fill in values
```

---

## Frontend

The frontend is a single `index.html` file with:

- **Animated hero** with parallax-style background
- **Sticky navbar** with mobile hamburger menu
- **Highlights section** with scroll-reveal cards
- **Featured menu** with animated hover cards
- **Interactive 3D-style book menu** with page flip animations
- **About Us** with overlapping image layout
- **Table booking form** with success confirmation
- **Contact form** with info panel
- **Footer** with social links
- **Floating WhatsApp** button with pulse animation
- **Loading screen** animation

### Deploy Frontend

**Option A — Static hosting (simplest)**
Upload `index.html` to:
- [Netlify Drop](https://app.netlify.com/drop) — drag & drop
- [Vercel](https://vercel.com) — connect GitHub repo
- GitHub Pages

**Option B — Next.js (for API routes)**
Convert to Next.js by moving the HTML into `pages/index.js` as JSX and placing API logic in `pages/api/`.

---

## Backend API

Built with **Node.js + Express + MongoDB**.

### Endpoints

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/reservations` | Submit a table booking | — |
| GET | `/api/reservations` | View all bookings | Admin |
| PATCH | `/api/reservations/:id/status` | Update booking status | Admin |
| POST | `/api/contact` | Submit contact message | — |
| GET | `/api/contacts` | View all messages | Admin |
| GET | `/api/health` | Health check | — |

### Admin Auth
Add header `x-admin-key: YOUR_ADMIN_KEY` to protected routes.

---

## Setup Instructions

### 1. Clone / download the project

```bash
git clone https://github.com/yourname/nectar-cafe.git
cd nectar-cafe/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env with your MongoDB URI and admin key
```

### 4. Set up MongoDB

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Paste it as `MONGODB_URI` in your `.env`

### 5. Run the backend

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

---

## Connect Frontend to Backend

In `index.html`, update the form submission functions to call your API:

```javascript
// In submitBooking():
const res = await fetch('https://your-api.railway.app/api/reservations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, phone, email, guests, date, time })
});

// In submitContact():
const res = await fetch('https://your-api.railway.app/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, phone, email, message })
});
```

---

## Backend Deployment

### Railway (Recommended – free tier)
1. Go to [railway.app](https://railway.app)
2. New project → Deploy from GitHub
3. Add environment variables from `.env`
4. Done — Railway gives you a URL

### Render
1. Go to [render.com](https://render.com)
2. New Web Service → connect repo → set root to `backend/`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables

### Vercel (API Routes alternative)
Convert `server.js` endpoints to `pages/api/` routes in a Next.js project for serverless deployment.

---

## MongoDB Schemas

### Reservation
```json
{
  "name": "Jane Smith",
  "phone": "+1 555 000 0000",
  "email": "jane@example.com",
  "guests": "2 people",
  "date": "2026-04-01",
  "time": "7:00 PM",
  "status": "pending",
  "createdAt": "2026-03-15T10:00:00Z"
}
```

### Contact
```json
{
  "name": "Jane Smith",
  "phone": "+1 555 000 0000",
  "email": "jane@example.com",
  "message": "I'd like to inquire about private events.",
  "createdAt": "2026-03-15T10:00:00Z"
}
```

---

## Customisation

| What | Where |
|------|-------|
| Cafe name | Search & replace `Nectar Cafe` |
| Colors | CSS `:root` variables at top of `<style>` |
| Phone (WhatsApp) | Replace `15551234567` in WA links |
| Address | Contact section & footer |
| Opening hours | Booking section & footer |
| Menu items | `menuData` array in `<script>` |
| Featured photos | Unsplash URLs in `<img>` tags |
| Google Maps | Replace map placeholder with `<iframe>` embed |

---

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JS, Google Fonts (Cormorant Garamond + DM Sans)
- **Animations**: CSS keyframes, IntersectionObserver, CSS transforms
- **Backend**: Node.js, Express 4, Mongoose 8
- **Database**: MongoDB (Atlas)
- **Deployment**: Vercel / Netlify (frontend) + Railway / Render (backend)

---

© 2026 Nectar Cafe. All Rights Reserved.
