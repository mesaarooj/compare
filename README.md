# FinCompare Pro

A production-style **Next.js 16** finance comparison platform inspired by the information architecture and product-comparison feel of category-rich sites like Mozo.

## Highlights

- Next.js 16 App Router + TypeScript
- Tailwind CSS v4 styling approach
- JSON-first content architecture with repository/service abstractions
- Protected dashboard with mock session authentication
- Reusable cards, sections, layouts, and filters
- Future-ready path to REST APIs or a CMS

## Demo credentials

- `admin@fincompare.pro` / `Demo12345!`
- `editor@fincompare.pro` / `Demo12345!`

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run format
```

## Environment

Copy `.env.example` to `.env.local`.

```bash
cp .env.example .env.local
```

Important values:

- `DATA_SOURCE=json` keeps the app on local JSON files.
- `DATA_SOURCE=api` switches the central data layer to REST mode.
- `API_BASE_URL` is only required when `DATA_SOURCE=api`.
- `AUTH_SECRET` signs the mock session cookie.
- `AUTH_PASSWORD_SALT` controls the demo password hashing salt.

## Project structure

```text
app/
  (marketing)/
  (auth)/auth/
  (dashboard)/dashboard/
  api/auth/
components/
  auth/
  cards/
  dashboard/
  layout/
  sections/
  shared/
  templates/
  ui/
data/
lib/
  api/
  auth/
  repositories/
  services/
  utils/
types/
```

## JSON-driven content architecture

All content starts in `/data/*.json`:

- `categories.json`
- `products.json`
- `guides.json`
- `news.json`
- `reports.json`
- `awards.json`
- `tools.json`
- `navigation.json`
- `footer.json`
- `site-content.json`
- `users.json`

Pages do **not** read JSON files directly.

Instead, the flow is:

1. `lib/api/data-source.ts`
2. `lib/repositories/*`
3. `lib/services/*`
4. `app/*` pages and layouts

That separation keeps UI concerns away from the persistence layer.

## How to swap JSON for REST later

Today:

- `getData()` reads from the filesystem
- repositories return typed entities
- services prepare page-ready data

Later:

1. Set `DATA_SOURCE=api`
2. Point `API_BASE_URL` to your backend
3. Create backend endpoints that match the existing resource names
4. Keep page components and most services unchanged

### Example

Current JSON resource:

- `products` → `data/products.json`

Future API resource:

- `GET /products`

Because the repository and service layers already isolate data access, most UI files should not need refactoring.

## Authentication notes

The project includes:

- login
- register
- forgot-password UI
- logout
- signed cookie session helpers
- dashboard route protection using `proxy.ts`

This is a mock implementation designed to be replaced later with:

- Auth.js / NextAuth
- custom JWT auth
- backend session auth

## Dashboard notes

The dashboard is intentionally scaffolded as a **content management starting point**.

It includes:

- summary cards
- collection tables
- placeholder add/edit/delete actions
- TODO notes showing where backend persistence belongs

Write-back is not implemented by design.

## Reusable component inventory

Examples of reusable components included:

- `Header`
- `Footer`
- `MegaMenu`
- `MobileNav`
- `HeroSection`
- `PageHero`
- `SectionHeading`
- `CategoryCard`
- `ProductCard`
- `GuideCard`
- `NewsCard`
- `ReportCard`
- `AwardCard`
- `ToolCard`
- `Breadcrumbs`
- `FilterSidebar`
- `Pagination`
- `AuthForm`
- `ProtectedRoute`
- `CTASection`
- `FAQSection`

## Notes for production hardening

Before production, consider:

- replacing mock auth with a real auth provider
- adding database or CMS persistence
- implementing rate limiting and CSRF protection
- adding analytics and event tracking
- expanding the comparison filters and sort controls
- creating real calculators behind the tool cards
- adding tests (unit, integration, and end-to-end)

## More detail

See `ARCHITECTURE.md` for the deeper explanation of the project design.
