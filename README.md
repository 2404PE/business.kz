# business.kz — marketplace of businesses and startups

Final project for SFT6311 Front-end Development. A single-page React application where entrepreneurs
in Kazakhstan sell a working business, a closed startup or a digital asset, and buyers find one by
price, monthly profit and payback time.

**Live demo:** _add the link after deployment_ (see [Deployment](#deployment)); until then run it locally.

| Catalogue, 1280 px | Catalogue, 360 px |
| --- | --- |
| ![Catalogue on a desktop](docs/screenshots/listings-1280.png) | ![Catalogue on a phone](docs/screenshots/listings-360.png) |

| Listing | Favourites, dark theme |
| --- | --- |
| ![Listing details](docs/screenshots/listings-1-1280.png) | ![Favourites in the dark theme](docs/screenshots/favorites-dark-1280.png) |

## Run

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm start
```

Open <http://localhost:4000>. One process serves the built application and the mock API. Data added
through the form lives in memory and resets on restart.

| Command | Purpose |
| --- | --- |
| `npm test` | all automated tests |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run build` | type check and production build |
| `npm run api` + `npm run dev` | API and Vite dev server with hot reload, in two terminals |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/listings` | Catalogue: search, type, category, sorting |
| `/listings/:id` | Listing details and a message to the seller |
| `/favorites` | Saved listings |
| `/sell` | Form that adds a listing |
| `/register` | Registration |
| `/login` | Sign-in |
| `/about` | About the service |
| `*` | 404 page |

## API

A mock REST API built on json-server (`server.cjs`, seed data in `mock/db.json`). All listings are fictional.

| Request | Purpose |
| --- | --- |
| `GET /api/listings?q=&type=&category=&_sort=&_order=` | list |
| `GET /api/listings/:id` | one listing |
| `POST /api/listings` | add a listing |
| `POST /api/inquiries` | message to the seller (write-only: it holds contact details) |
| `GET /api/users?email=` | find a user by e-mail (registration and sign-in) |
| `POST /api/users` | register a user |

Set `VITE_API_URL` at build time to use another server.

## Requirements map

| # | Where |
| --- | --- |
| F1 | `src/components` — 13 component files |
| F2 | `ListingsPage`, `FilterBar`, `FavoriteButton` |
| F3 | `useFetch` (abort), `useDebouncedValue` (timer), `useLocalStorage` (listener) |
| F4 | `SettingsContext` (theme, language), `FavoritesContext`, `AuthContext` (signed-in user) |
| F5 | `App.tsx`, `Layout`, `Header` |
| F6 | `SellPage`, `InquiryForm`, `RegisterPage`, `LoginPage`, `useForm`, `utils/validation.ts` |
| F7 | `api/client.ts`, `useFetch`, `StatusMessage` |
| F8 | `useFetch` (4 pages), `useForm` (4 forms), `useLocalStorage` (4 values) |
| F9 | `React.memo` + `useCallback` (cards), debounced search, `React.lazy` (5 pages) |
| F10 | compound component `Tabs` |
| F11 | `src/styles` |
| F12 | semantic HTML, skip link, focus management, native `<dialog>` |

## Team

Requirements F1–F12 are divided equally.

| Student | Requirements |
| --- | --- |
| Zhandaulen | F1 components, F3 effects, F5 routing, F7 API, F8 custom hooks, F10 compound component |
| Dias | F2 filters and favourites, F4 contexts, F6 forms, F9 performance, F11 responsive layout, F12 accessibility |

## Deployment

The app needs a Node.js host, because the mock API runs next to it. On Render: New → Web Service →
this repository, build command `npm install`, start command `npm start`.

## Acknowledgements

- Libraries: React, React Router, Vite, json-server, lucide-react (icons); Vitest, Testing Library,
  jsdom, ESLint and TypeScript for development.
- The topic, colours and wording come from the authors' own business.kz project.
