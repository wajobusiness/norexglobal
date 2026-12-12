# Norex Global Limited

Corporate website, online storefront, and admin portal for **Norex Global Limited** — built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Prisma (PostgreSQL)**.

---

## Table of Contents

- [Project Overview & Routes](#project-overview--routes)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [PostgreSQL & Prisma Configuration](#postgresql--prisma-configuration)
- [Website & Brand Configuration](#website--brand-configuration)
- [Deploying to Vercel](#deploying-to-vercel)
- [Available Scripts](#available-scripts)
- [Current Implementation Notes](#current-implementation-notes)

---

## Project Overview & Routes

| Area | Routes | Description |
| :--- | :--- | :--- |
| **Corporate** | `/`, `/about`, `/divisions`, `/gallery`, `/contact` | Brand landing page, company story & timeline, three business divisions (*Norex Supermarket*, *Kitchen & Home Essentials*, *Phone Accessories & Shisha Lounge*), filterable gallery, and contact form + map |
| **Storefront** | `/shop` | Featured product showcase (`src/app/(store)/shop/page.tsx`) with cart state (`src/store/cart.ts`) |
| **Auth** | `/login`, `/register` | Customer authentication pages (`src/app/(auth)/`) |
| **Admin** | `/admin`, `/admin/products` | Dashboard overview and product management UI (`src/app/admin/`) |
| **SEO** | `/sitemap.xml`, `/robots.txt` | Generated via `src/app/sitemap.ts` and `public/robots.txt` |

---

## Tech Stack

- **Framework:** Next.js `15.1.12` (App Router, Turbopack dev)
- **UI & Styling:** React `19`, Tailwind CSS `3.4`, Framer Motion, Lucide React, Sonner
- **Forms & Validation:** React Hook Form, Zod
- **State:** Zustand, TanStack React Query
- **Database & ORM:** PostgreSQL + Prisma (`@prisma/client`, `prisma`)
- **Planned / Configured Integrations:** NextAuth v5 (`next-auth`), Cloudinary, Paystack, Flutterwave, Resend

---

## Prerequisites

- **Node.js** `>= 20.x` (recommended LTS) and **npm**
- **PostgreSQL** `14+` (local instance, Docker, or managed cloud database such as Vercel Postgres, Neon, or Supabase)
- **GitHub** and **Vercel** accounts for deployment

---

## Local Development Setup

1. **Clone the repository and install dependencies:**

   ```bash
   git clone https://github.com/wajobusiness/norexglobal.git
   cd norexglobal
   npm install
   ```

2. **Create `.env.local` in the project root:**

   Copy the variable template in [Environment Variables](#environment-variables) into `.env.local` (already ignored by `.gitignore`) and fill in your credentials.

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Verify lint and production build locally:**

   ```bash
   npm run lint
   npm run build
   ```

---

## Environment Variables

Configure these variables in `.env.local` for local development and in **Vercel → Project Settings → Environment Variables** for deployment.

### 1. Application & SEO

```env
NEXT_PUBLIC_APP_URL="https://norex-global.com"
NEXT_PUBLIC_APP_NAME="Norex Global Limited"
```

- `NEXT_PUBLIC_APP_URL` is used by `metadataBase` in `src/app/layout.tsx` (defaults to `https://norex-global.com`). Set this to `http://localhost:3000` locally or your production domain on Vercel.

### 2. PostgreSQL Database

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/norexglobal?sslmode=require"
```

- For local PostgreSQL without SSL, omit `?sslmode=require` (or use `?sslmode=disable`).
- For Neon, Supabase, or Vercel Postgres, copy the pooled/direct connection string provided by your database host and keep `?sslmode=require`.

### 3. Authentication (NextAuth v5 + Google OAuth)

```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

- Generate `NEXTAUTH_SECRET` with:
  ```bash
  openssl rand -base64 32
  ```
- On Vercel, set `NEXTAUTH_URL` to your production URL (e.g., `https://norex-global.com`).
- In Google Cloud Console (for Google OAuth), register the authorized redirect URI:
  - Local: `http://localhost:3000/api/auth/callback/google`
  - Production: `https://your-domain.com/api/auth/callback/google`

### 4. Cloudinary (Media & Product Images)

```env
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=""
```

- `res.cloudinary.com` is already allowlisted in `next.config.ts`.

### 5. Payments (Paystack & Flutterwave)

```env
PAYSTACK_SECRET_KEY=""
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=""
PAYSTACK_WEBHOOK_SECRET=""

FLUTTERWAVE_SECRET_KEY=""
NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=""
FLUTTERWAVE_SECRET_HASH=""
```

- `src/lib/paystack.ts` reads `PAYSTACK_SECRET_KEY` for transaction initialization/verification and `PAYSTACK_WEBHOOK_SECRET` for HMAC-SHA512 webhook signature validation.

### 6. Transactional Email (Resend)

```env
RESEND_API_KEY=""
EMAIL_FROM="Norex Global Limited <noreply@mail.norex-global.com>"
```

- Verify your sending domain in Resend before sending from a custom `EMAIL_FROM` address in production.

---

## PostgreSQL & Prisma Configuration

Prisma is configured in `prisma/schema.prisma` (using `provider = "postgresql"` and `env("DATABASE_URL")`) and instantiated in `src/lib/prisma.ts`.

### Option A: Managed Postgres (Recommended for Vercel)

You can use **Vercel Postgres / Neon**, **Supabase**, or **Railway**:

1. Create a PostgreSQL database in your provider's dashboard.
2. Copy the PostgreSQL connection URI into `DATABASE_URL` in `.env.local` and in Vercel's Environment Variables.
3. If your provider gives both a **pooled** connection URL (PgBouncer / transaction pooling, e.g. port `6543` or `-pooler`) and a **direct** connection URL:
   - Use the pooled URL (with `?pgbouncer=true&sslmode=require` if using PgBouncer) for runtime `DATABASE_URL` in serverless environments.
   - Use the direct URL when running schema pushes or migrations from your local machine or CI.

### Option B: Local PostgreSQL

1. Create a local database:
   ```bash
   createdb norexglobal
   ```
2. Set `DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/norexglobal"` in `.env.local`.

### Prisma Commands

```bash
# Generate Prisma Client
npm run db:generate

# Push schema directly to PostgreSQL (development / prototyping)
npm run db:push

# Create and apply a migration (recommended for production)
npm run db:migrate

# Open Prisma Studio GUI
npm run db:studio
```

> [!WARNING]
> Before running `npm run db:push` or `npm run db:migrate`, fix the existing validation issues in `prisma/schema.prisma` (verified with `npx prisma validate`):
> - Put each `enum` value on its own line (Prisma does not allow single-line enums such as `enum Role { CUSTOMER ADMIN }`).
> - Define the `Address` and `Category` models referenced by `User`, `Order`, and `Product`.
> - Verify index definitions on `Order` (`@@index([userId])`, `@@index([status])`) after fixing the enum definitions.

---

## Website & Brand Configuration

Most website copy, imagery, and branding can be updated without touching layout components:

| What to Configure | File | Notes |
| :--- | :--- | :--- |
| **Navigation, Divisions, Stats, Testimonials, Timeline, Contact Info, Gallery, Bank Details, Nigerian States** | `src/data/site-data.ts` | Edit `NAV_ITEMS`, `DIVISIONS`, `STATS`, `WHY_CHOOSE`, `TESTIMONIALS`, `TIMELINE`, `CONTACT_INFO`, `GALLERY_IMAGES`, `HERO_SLIDES`, and `BANK_DETAILS` |
| **Brand Colors, Typography & Shadows** | `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` | Primary colors `brand.blue` (`#0B3B8F`) and `brand.orange` (`#F97316`); font `Plus Jakarta Sans` |
| **SEO Metadata & OpenGraph** | `src/app/layout.tsx` | Update `title`, `description`, `keywords`, `openGraph`, and `twitter` metadata; add `/public/og-image.jpg` if you want a local OG image |
| **Sitemap & Robots** | `src/app/sitemap.ts`, `public/robots.txt` | Update the hardcoded `https://norex-global.com` domain if deploying under a different domain |
| **Allowed Remote Image Hosts** | `next.config.ts` | Currently allows `res.cloudinary.com`, `images.unsplash.com`, `plus.unsplash.com`, and `lh3.googleusercontent.com` |
| **Google Map Embed & Contact Form** | `src/app/(corporate)/contact/page.tsx` | Update the Google Maps `iframe` `src` coordinates and wire `onSubmit` to an API route or Resend email handler |
| **Admin & Account Route Protection** | `src/middleware.ts` | Currently allows all requests through `/admin/:path*` and `/account/:path*`; enforce session/role checks before exposing live admin data |

---

## Deploying to Vercel

### 1. Import the Repository

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import **`wajobusiness/norexglobal`** from GitHub (branch: `main`).
3. Leave the **Framework Preset** as **Next.js**.

### 2. Configure Build & Install Settings

- **Install Command:** `npm install` (default — `@prisma/client` runs `postinstall` automatically)
- **Build Command:** `npm run build` (default)
  - *Tip:* Once you wire Prisma queries into pages/API routes, use `npx prisma generate && npm run build` as the Build Command (or add `"postinstall": "prisma generate"` in `package.json`) to guarantee the Prisma Client is always up to date on Vercel.
- **Output Directory:** `.next` (default)

### 3. Add Environment Variables

In **Vercel → Project → Settings → Environment Variables**, add every key from [Environment Variables](#environment-variables) for **Production** (and **Preview** if needed):

- `DATABASE_URL`
- `NEXTAUTH_URL` (your Vercel URL or custom domain, e.g. `https://norex-global.com`)
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` / `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `PAYSTACK_SECRET_KEY` / `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` / `PAYSTACK_WEBHOOK_SECRET`
- `FLUTTERWAVE_SECRET_KEY` / `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` / `FLUTTERWAVE_SECRET_HASH`
- `RESEND_API_KEY` / `EMAIL_FROM`
- `NEXT_PUBLIC_APP_URL` / `NEXT_PUBLIC_APP_NAME`

### 4. Deploy & Verify

1. Click **Deploy** (always deploy the latest `main` commit rather than redeploying an older failed build).
2. After the first deployment succeeds, push your Prisma schema/migrations to your production PostgreSQL database from your local machine (using your production `DATABASE_URL`):
   ```bash
   npx prisma migrate deploy
   ```
3. In **Vercel → Project → Settings → Domains**, attach your custom domain (e.g. `norex-global.com`), then confirm:
   - `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL` match the live HTTPS domain.
   - Google OAuth redirect URIs include `https://your-domain.com/api/auth/callback/google`.
   - Paystack/Flutterwave dashboard webhook URLs point to your live HTTPS endpoints.

---

## Available Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `next dev --turbopack` | Start local development server |
| `npm run build` | `next build` | Build production bundle (runs ESLint, typecheck, and static prerendering) |
| `npm run start` | `next start` | Start production server locally |
| `npm run lint` | `next lint` | Run ESLint across the project |
| `npm run db:generate` | `prisma generate` | Generate Prisma Client |
| `npm run db:push` | `prisma db push` | Sync `prisma/schema.prisma` to the database without migration history |
| `npm run db:migrate` | `prisma migrate dev` | Create and apply Prisma migrations locally |
| `npm run db:studio` | `prisma studio` | Launch Prisma Studio |

---

## Current Implementation Notes

- **Security:** `next` and `eslint-config-next` are pinned to `15.1.12` (patched for `CVE-2025-66478`).
- **Middleware:** `src/middleware.ts` currently passes `/admin/:path*` and `/account/:path*` through with a Phase 2 placeholder comment; integrate NextAuth session/role checks before launching live admin operations.
- **Root Scaffolding Scripts:** The root directory contains initial code-generation helper scripts (`write_*.mjs`, `write_schema.py`, `append_data.mjs`) used during project setup; they are not required at runtime or during Vercel builds.
