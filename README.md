# Jerry Turner's Next.js Dashboard Setup

A production-ready Next.js SaaS dashboard template by **Jerry Turner**. Built with Next.js 16, Convex, Clerk, and Clerk Billing for rapid full-stack application development with authentication, payments, and real-time data out of the box.

## Tech Stack

| Layer      | Technology                              |
| ---------- | --------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)      |
| Language   | TypeScript                              |
| Database   | Convex (real-time, serverless)          |
| Auth       | Clerk (social logins, user management)  |
| Billing    | Clerk Billing (subscriptions, payments) |
| Styling    | TailwindCSS v4, shadcn/ui, Radix UI     |
| Charts     | Recharts                                |
| Tables     | TanStack React Table v8                 |
| Animations | Framer Motion, Motion Primitives        |
| Icons      | Lucide React, Tabler Icons              |
| Deployment | Vercel                                  |

## Features

- **Clerk Authentication** with social logins and automatic user sync to Convex
- **Clerk Billing** with subscription management and payment gating
- **Real-time Convex database** with webhook-driven data sync
- **Protected routes** via middleware and server-side authorization
- **Interactive dashboard** with charts, data tables, metric cards, and sidebar navigation
- **Landing page** with hero section, features showcase, pricing table, testimonials, FAQ
- **Dark/light theme** with system-aware switching
- **Responsive design** with mobile-first layouts
- **Security hardened** with HTTP security headers, XSS protection, and input validation

## Getting Started

### Prerequisites

- Node.js 18+
- [Clerk](https://clerk.com) account
- [Convex](https://convex.dev) account

### Installation

```bash
npm install
cp .env.example .env.local
```

### Environment Variables

Add these to `.env.local`:

```bash
CONVEX_DEPLOYMENT=your_convex_deployment
NEXT_PUBLIC_CONVEX_URL=your_convex_url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_CLERK_FRONTEND_API_URL=https://your-clerk-frontend-api.clerk.accounts.dev
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard
```

Add these to your **Convex dashboard** environment variables:

```bash
CLERK_WEBHOOK_SECRET=whsec_your_secret
NEXT_PUBLIC_CLERK_FRONTEND_API_URL=https://your-clerk-frontend-api.clerk.accounts.dev
```

### Clerk Setup

1. **JWT Template** - Create a JWT template named `convex` in your Clerk dashboard. Copy the Issuer URL as your `NEXT_PUBLIC_CLERK_FRONTEND_API_URL`.
2. **Webhooks** - Configure endpoint `{your_domain}/clerk-users-webhook` with events: `user.created`, `user.updated`, `user.deleted`, `paymentAttempt.updated`.
3. **Billing** - Set up pricing plans and payment methods in Clerk dashboard.

### Run

```bash
npx convex dev   # Start Convex backend
npm run dev      # Start Next.js dev server
```

App runs at `http://localhost:3000`.

## Project Structure

```
app/
  (landing)/              Landing page sections
    hero-section.tsx      Hero with CTAs
    features-one.tsx      Feature showcase
    testimonials.tsx      Social proof
    faqs.tsx              FAQ accordion
    footer.tsx            Site footer
  dashboard/              Protected dashboard
    page.tsx              Main dashboard (charts, tables, metrics)
    payment-gated/        Subscription-gated content (server-side auth)
    app-sidebar.tsx       Sidebar navigation
    chart-area-interactive.tsx  Interactive area charts
    data-table.tsx        Sortable/filterable data table
    section-cards.tsx     Metric summary cards
components/
  ui/                     shadcn/ui components
  custom-clerk-pricing.tsx  Clerk billing pricing table
  ConvexClientProvider.tsx  Convex client wrapper
  theme-provider.tsx      Dark/light theme
convex/
  schema.ts               Database schema (users, paymentAttempts)
  users.ts                User CRUD mutations
  paymentAttempts.ts      Payment tracking
  http.ts                 Webhook handler (svix-verified)
  auth.config.ts          Clerk auth config
middleware.ts             Route protection
```

## Routes

| Route                      | Access         | Description                |
| -------------------------- | -------------- | -------------------------- |
| `/`                        | Public         | Landing page with pricing  |
| `/dashboard`               | Authenticated  | User dashboard             |
| `/dashboard/payment-gated` | Paid plan      | Subscription-gated content |
| `/clerk-users-webhook`     | Clerk webhooks | Webhook handler            |

## Security

This template includes security hardening:

- **HTTP Headers** - X-Frame-Options, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- **Server-side authorization** - Payment-gated pages verify plans on the server, not just client-side
- **Webhook verification** - All webhooks verified via svix cryptographic signatures
- **Input sanitization** - Chart IDs sanitized to prevent XSS via inline style injection
- **Typed webhook processing** - Webhook payloads validated before database writes
- **No hardcoded secrets** - All credentials via environment variables
- **Internal mutations** - Webhook mutations are `internalMutation` only, not client-callable

## Customization

- **Theme** - Edit `app/globals.css` or use [tweakcn.com](https://tweakcn.com/editor/theme), [themux](https://themux.vercel.app/shadcn-themes), or [ui.jln.dev](https://ui.jln.dev/)
- **Branding** - Update `components/logo.tsx` and metadata in `app/layout.tsx`
- **Dashboard pages** - Add new routes in `app/dashboard/`
- **Database** - Extend schema in `convex/schema.ts`
- **Components** - Add shadcn/ui components with `npx shadcn@latest add`

## Scripts

```bash
npm run dev      # Development server (Turbopack)
npm run build    # Production build
npm start        # Production server
npm run lint     # ESLint
```

## Deployment

Connect your repo to [Vercel](https://vercel.com), set environment variables, and deploy. The project is optimized for Vercel with Turbopack builds and edge function support.

## License

MIT

---

Built by Jerry Turner with Next.js 16, Convex, Clerk, and modern web technologies.
