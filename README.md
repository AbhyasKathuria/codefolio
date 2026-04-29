# CodeFolio — Portfolio Builder for Developers

A full-stack MERN application that lets developers generate beautiful, shareable portfolio websites in minutes. No CSS required.

**Live:** `https://codefolio.dev`  
**Demo profiles:** `/demo1` · `/demo2`

---

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, React Router v6, React Hook Form |
| SEO | React Helmet Async |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Email | Nodemailer (Gmail SMTP) |
| Deployment | Vercel (frontend) + Render (backend) + MongoDB Atlas |

---

## Project Structure

```
codefolio/
├── backend/
│   └── src/
│       ├── models/       User.model.js
│       ├── controllers/  auth / user / portfolio / contact
│       ├── routes/       auth / user / portfolio / contact
│       ├── middleware/   auth.middleware.js (JWT protect)
│       └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── dashboard/   ProfileForm, ProjectsForm, SkillsForm,
        │   │                TemplateSelector, LivePreview
        │   ├── templates/   MinimalistTemplate, CyberpunkTemplate,
        │   │                CorporateTemplate
        │   └── shared/      ContactFormWidget
        ├── context/         AuthContext.jsx
        ├── pages/           LandingPage, LoginPage, RegisterPage,
        │                    DashboardPage, PublicPortfolioPage
        ├── utils/           api.js (axios instance)
        └── App.jsx          (route definitions)
```

---

## Local Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier)
- Gmail account (for Nodemailer)

### 1. Clone & install

```bash
# Backend
cd codefolio/backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

```bash
# backend/.env  (copy from .env.example)
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/codefolio
JWT_SECRET=pick_a_long_random_string
CLIENT_URL=http://localhost:5173
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
```

> For Gmail App Password: Google Account → Security → 2FA → App Passwords → generate one.

### 3. Run

```bash
# Terminal 1 — backend
cd backend
npm run dev

# Terminal 2 — frontend
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`  
Backend API: `http://localhost:5000/api`

---

## API Reference

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✓ | Get current user |
| GET | `/api/user/dashboard` | ✓ | Full user data |
| PUT | `/api/user/profile` | ✓ | Update profile |
| POST | `/api/user/projects` | ✓ | Add project |
| PUT | `/api/user/projects/:id` | ✓ | Edit project |
| DELETE | `/api/user/projects/:id` | ✓ | Delete project |
| PUT | `/api/user/skills` | ✓ | Replace skills array |
| PUT | `/api/user/template` | ✓ | Switch theme |
| **GET** | **`/api/portfolio/:username`** | **—** | **Public portfolio data** |
| POST | `/api/contact/:username` | — | Send contact email |

---

## System Design Note — How `/username` Routing Works

This project uses a **hybrid routing strategy**:

**Backend:** Express has a generic catch-all route `GET /api/portfolio/:username`.  
When hit, it does `User.findOne({ username })` in MongoDB and returns the user's full public-safe data as JSON. The backend never serves HTML — it's a pure API.

**Frontend:** React Router defines `<Route path="/:username" element={<PublicPortfolioPage />} />` as the last route (so it doesn't conflict with `/login`, `/dashboard`, etc.).  
`PublicPortfolioPage` reads `:username` from `useParams()`, calls `/api/portfolio/:username`, and uses the returned `templateId` to look up the right component:

```js
const templateMap = {
  minimalist: MinimalistTemplate,
  cyberpunk:  CyberpunkTemplate,
  corporate:  CorporateTemplate,
};
const PortfolioLayout = templateMap[portfolio.templateId] || MinimalistTemplate;
return <PortfolioLayout data={portfolio} />;
```

**SEO:** Because this is a CSR (Client-Side Rendered) app, React Helmet Async dynamically sets `<title>` and `<meta name="description">` to the user's name and bio on every portfolio page. For full SSR SEO (Google indexing), the recommended upgrade path is migrating to Next.js with `generateMetadata()`.

**Route conflict prevention:** All internal app routes (`/login`, `/register`, `/dashboard`) are declared before `/:username` in the router, so React Router matches them first.

---

## Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Push to GitHub, connect repo to Vercel
# Set env: VITE_API_URL (if not using proxy)
```

### Backend → Render
```
Build command: npm install
Start command: node src/server.js
Add all .env variables in Render dashboard
```

### MongoDB → Atlas
- Create free M0 cluster
- Whitelist `0.0.0.0/0` for Render's dynamic IPs
- Copy connection string to `MONGODB_URI`

---

## Features

- **3 Templates** — Minimalist (light), Cyberpunk (dark/neon), Corporate (professional blue)
- **Live Preview** — Dashboard shows scaled real-time preview as you type
- **Vanity URLs** — Every user gets `codefolio.dev/username`
- **SEO** — React Helmet sets dynamic `<title>` and `<meta>` per portfolio
- **Contact Form** — Built-in, forwards via Nodemailer without exposing user's email
- **Pro Badge** — `isPro` flag on User model, ready for Stripe integration
- **Open to Work** badge on all 3 templates
- **Featured projects** with star indicator
- **Skills by category** — Frontend / Backend / DevOps / Mobile / Database

---

*Built as part of Persevex Full Stack Developer Internship · Phase 1 submission*
