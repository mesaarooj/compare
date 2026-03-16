# Architecture notes

## 1. Overall design goal

The codebase is built like a scalable client project rather than a one-off static demo.

Primary goals:

- keep content structured and portable
- make components reusable across many page types
- keep the UI separated from data access
- leave clean seams for REST APIs, CMS tooling, and stronger auth later

## 2. Data flow

The app uses a layered content pipeline:

```text
JSON files -> data-source -> repositories -> services -> routes/pages -> UI components
```

### Data source

`lib/api/data-source.ts`

- reads JSON files today
- can call a REST API later
- becomes the switch point controlled by `DATA_SOURCE`

### Repositories

`lib/repositories/*`

Repositories know **where** a collection comes from.

Examples:

- `categoriesRepository`
- `productsRepository`
- `guidesRepository`
- `usersRepository`

### Services

`lib/services/*`

Services know **how the UI wants the data assembled**.

Examples:

- `contentService.getHomePageData()`
- `categoryService.getCategoryPageData()`
- `editorialService.listGuides()`
- `dashboardService.getDashboardData()`

This prevents route files from becoming large data-transformation layers.

## 3. Why JSON first?

JSON is useful at the start because it:

- is easy to inspect
- makes demo content portable
- keeps local development simple
- helps model the shape of real entities early

That makes it ideal for a first version of a finance comparison project.

## 4. REST migration strategy

The main migration boundary is already implemented.

### Current mode

```ts
getData<T>('products')
```

This reads:

```text
data/products.json
```

### Future mode

Set:

```env
DATA_SOURCE=api
API_BASE_URL=https://api.example.com
```

Then the same call becomes:

```text
GET https://api.example.com/products
```

Because pages use services and repositories instead of raw filesystem access, the UI should stay mostly unchanged.

## 5. Route groups

### `(marketing)`

Public comparison, editorial, awards, and informational pages.

### `(auth)`

Login, register, and forgot-password UI.

### `(dashboard)`

Protected admin/demo CMS area.

This keeps intent clear and scales well as the project grows.

## 6. Authentication structure

The demo auth system includes:

- local JSON users
- password hashing helper
- signed cookie sessions
- validation helpers
- route handlers for auth endpoints
- `proxy.ts` route protection for `/dashboard`

### Why this structure works well

Even though the auth logic is mocked, the project already has clear seams for replacing it with:

- Auth.js
- an internal auth API
- JWT-based login
- database-backed sessions

## 7. UI architecture

The UI is split into clear component families:

### `components/ui`

Low-level primitives such as:

- button
- card
- input
- table
- badge

### `components/layout`

Global site chrome:

- header
- footer
- mega menu
- mobile nav
- user menu

### `components/cards`

Reusable entity cards:

- category card
- product card
- editorial cards
- award card
- tool card

### `components/sections`

Page-building blocks:

- hero sections
- page hero
- stats strip
- CTA section
- FAQ section
- highlight sections

### `components/templates`

Higher-level page assembly components for repeated route patterns.

## 8. Dashboard philosophy

The dashboard is not a fake afterthought. It is structured like the first stage of a real content-management interface.

Included patterns:

- collection counts
- entity tables
- content summaries
- visible TODO areas for persistence

Future extensions could include:

- edit drawers or modals
- JSON preview panes
- draft/publish states
- activity logs
- role-based permissions

## 9. SEO and metadata

Metadata is centralized through `buildMetadata()`.

Benefits:

- consistent titles and descriptions
- easier future Open Graph expansion
- simpler route-level metadata generation

## 10. What to improve next

Best next production steps:

1. Replace mock auth.
2. Add real CRUD API routes or CMS integration.
3. Introduce tests.
4. Add richer comparison sort/filter controls.
5. Add interactive calculators for the tools section.
6. Add structured logging and analytics.
7. Add image and social sharing assets.
