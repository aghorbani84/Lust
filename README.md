<p align="center">
  <img src="brand/banner.png" alt="LUST — Performance. Elegance. Engineering." width="880">
</p>

<p align="center">
  <a href="https://github.com/aghorbani84/Lust/actions/workflows/ci.yml"><img src="https://github.com/aghorbani84/Lust/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/Rust-1.99%2B-D9B96A?style=flat-square&labelColor=0E0E16" alt="Rust 1.99+">
  <img src="https://img.shields.io/badge/built%20on-Laravel%20Rust%200.1-E0C27D?style=flat-square&labelColor=0E0E16" alt="Built on Laravel Rust">
  <img src="https://img.shields.io/badge/License-MIT-D9B96A?style=flat-square&labelColor=0E0E16" alt="License: MIT">
</p>

<p align="center"><em>Performance. Elegance. Engineering.</em></p>

---

LUST is a modern, high-performance web application platform built on [Laravel Rust](https://laravel.com/rust) —
the full-stack web framework for Rust by Taylor Otwell and the Laravel team. It pairs a fully
asynchronous Rust backend (Axum + Tokio) with an Inertia + React + TypeScript + Tailwind frontend,
and ships with production-grade security defaults and an automated test and CI pipeline.

> **Identity.** LUST is the name of *this project* — an application platform built **on** Laravel
> Rust. It is not a new Rust framework, not a fork of Laravel Rust, and not related to PHP Laravel.
> The backend framework is Laravel Rust, required and unmodified; everything branded LUST here is
> application code, configuration, branding, and tooling on top of it.

## Why Laravel Rust

Laravel Rust brings Laravel's full-stack philosophy to Rust, with guarantees the compiler enforces:

- **Asynchronous end to end.** Built on Axum and Tokio: handlers, middleware, database queries,
  queues, mail, and WebSockets never block a thread.
- **Compile-time correctness.** Database column names, query operators, and value types are checked
  by the compiler; validated inputs are typed structs whose authorization and field rules must
  declare who may submit them; mass assignment is impossible by construction; `db::query!` turns
  captures into bound parameters, preventing SQL injection by construction.
- **Migrations compiled into the binary.** A deployed server runs `migrate` without shipping source
  files; one schema API generates the right SQL for PostgreSQL, MySQL, MariaDB, or SQLite.
- **Full-stack by default.** Sessions, authentication, queues, durable workflows, mail,
  broadcasting, Inertia (React/Vue/Svelte with SSR), and full HTTP feature testing out of the box.
- **Single-binary deployment.** `cargo build --release` produces one executable with migrations
  baked in.

## Architecture

```mermaid
flowchart LR
    B[Browser] -->|HTTPS| LB[Reverse proxy / load balancer]
    LB --> S
    subgraph S[LUST binary - Axum + Tokio]
        direction TB
        M[Global middleware: security headers, trusted hosts, CORS, input normalization]
        W[web group: encrypted cookies, session, CSRF, Inertia shared props]
        A[api group: rate limited 60 requests per minute]
        R[Router: web.rs, api.rs, channels.rs, health /up]
        H[Handlers and Inertia pages]
        M --> W --> R
        M --> A --> R
        R --> H
    end
    H --> DB[(PostgreSQL / MySQL / MariaDB / SQLite)]
    H --> C[Cache: database / Redis]
    QW[queue:work worker] --> DB
    SC[schedule:run cron] --> QW
```

Every request runs through the framework's default middleware stack before it reaches your code:
security headers (`X-Frame-Options`, `X-Content-Type-Options`), host validation, CORS for the API,
form-method spoofing, input trimming, and — on `web` routes — encrypted cookies, server-side
sessions, and CSRF protection. The `api` group is rate limited. Page metadata (titles,
descriptions, Open Graph and Twitter tags) is rendered server-side for crawlers and link previews.

### Repository layout

```text
├── brand/                    LUST visual identity assets (banner, wordmark, mark)
├── database/
│   ├── migrations/           Rust migrations, compiled into the binary
│   ├── schema/               Schema dumps used to reset test databases
│   └── seeders/              Database seeders
├── public/                   Statically served files (favicon, built assets in public/build/)
├── resources/
│   ├── css/app.css           Tailwind entry + Obsidian & Champagne Gold theme tokens
│   ├── js/                   Inertia React entry, pages, and app logic
│   └── views/app.html        Root view rendered by every page
├── src/
│   ├── app.rs                Application::configure() — migrations, auth, routing, middleware, head
│   ├── config/               Configuration sections (database, cors, services)
│   ├── console/              Console commands and the schedule
│   ├── events/ listeners/    Application events and listeners
│   ├── http/
│   │   ├── handlers/         Request handlers, organized by resource
│   │   └── middleware/       Application middleware (HandleInertiaRequests)
│   ├── models/               Eloquent-style typed models and factories
│   ├── routes/               web.rs, api.rs, channels.rs
│   ├── testing.rs            Test application bootstrap and environment overrides
│   └── main.rs               Entry point (mimalloc global allocator)
├── tests/                    Full-stack HTTP feature tests (#[laravel::test])
├── .agents/skills/           Version-matched framework docs and agent skills
├── .github/workflows/        CI: fmt, clippy, test, frontend typecheck/lint/build
└── AGENTS.md                 Conventions for humans and coding agents
```

## Requirements

| Tool            | Version                                             |
| --------------- | --------------------------------------------------- |
| Rust            | 1.99 or later (install with [rustup](https://rustup.rs/)) |
| Node.js         | ^22.18.0 \|\| ^24.11.0 \|\| >=26.0.0 (LTS recommended) |
| PostgreSQL      | 18 recommended for development (MySQL/MariaDB/SQLite supported via Cargo features) |
| Git             | any recent version                                  |

## Installation

```bash
git clone https://github.com/aghorbani84/Lust.git
cd Lust

# Frontend dependencies
npm install

# Environment file, then generate the encryption key into it
cp .env.example .env
cargo run -- key:generate

# Create the database and run the compiled-in migrations
createdb lust
cargo run -- migrate

# Start the app server, a queue worker, and Vite together
npm run dev
```

The application is then serving at <http://127.0.0.1:8000>. The first `cargo run` compiles the
framework and your application, which takes a few minutes; subsequent runs are incremental.

If you have the [Laravel CLI](https://laravel.com/rust/docs/installation) installed, prefer
`laravel <command>` for app commands (`laravel migrate`, `laravel route:list`, `laravel list`);
`cargo run -- <command>` works everywhere else.

## Configuration

Settings that change between environments live in `.env` (never committed):

| Variable                     | Purpose                                                        | Default (`.env.example`)          |
| ---------------------------- | -------------------------------------------------------------- | --------------------------------- |
| `APP_NAME`                   | Application name; used in titles, mail, and shared props        | `Lust`                            |
| `APP_ENV` / `APP_DEBUG`      | Environment and debug mode — `false` in production, always      | `local` / `true`                  |
| `APP_KEY`                    | Encrypts cookies and sessions; generated by `key:generate`      | —                                 |
| `APP_URL`                    | Public origin; production host validation keys off it           | `http://localhost:8000`           |
| `DB_CONNECTION`, `DATABASE_URL` | Database driver and DSN                                       | `postgres` / local `lust` database |
| `SESSION_DRIVER`, `SESSION_LIFETIME`, `SESSION_ENCRYPT` | Server-side session storage   | `database`, `120`, `false`        |
| `CACHE_STORE`                | Cache backend (`memory`, `database`, `redis`)                   | `database`                        |
| `QUEUE_CONNECTION`           | Queue backend (`sync`, `database`, `redis`, `sqs`)              | `database`                        |
| `BCRYPT_ROUNDS`              | Password hashing cost                                           | `12`                              |
| `MAIL_MAILER`, `RESEND_API_KEY`, `SMS_SENDER` | Notification transports                   | `log`                             |
| `INERTIA_SSR`                | Enable Inertia server-side rendering                            | `false`                           |
| `SERVER_HOST`, `SERVER_PORT` | Bind address; use `0.0.0.0` in containers                       | framework defaults                |
| `SERVER_MAX_CONNECTIONS`     | Concurrent connection cap (memory protection)                   | `8192`                            |

Beyond `.env`, `src/config/` holds typed configuration sections that environment variables cannot
express: `database.rs` (connections), `cors.rs` (cross-origin policy for `api/*`), and
`services.rs` (your own sections, e.g. a Sentry DSN). Test-only overrides live in `src/testing.rs`
so tests never touch real caches, queues, or mail.

## Testing

```bash
cargo test              # full-stack HTTP feature tests against PostgreSQL
cargo test welcome      # filter by name
npm run types:check     # TypeScript, no emit
npm run check           # lint + format check (warnings denied)
npm run build           # production frontend assets
```

`cargo test` requires a reachable PostgreSQL database (`DATABASE_URL`). Each `#[laravel::test]`
boots an isolated application instance with its own freshly migrated database, in-memory cache and
sessions, a controllable clock, and faked queues/mail/broadcasts — no server port is bound and
tests run in parallel. The current suite covers:

| File                | Covers                                                        |
| ------------------- | ------------------------------------------------------------- |
| `tests/welcome.rs`  | The welcome page renders as an Inertia `Welcome` page and shares the application name |
| `tests/api.rs`      | `/api/version` reports the framework version                   |
| `tests/health.rs`   | `/up` answers `200` for load balancers and monitors            |
| `tests/security.rs` | Security headers on every response; unknown routes return `404` |

Continuous integration runs `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, the
full Rust suite against PostgreSQL 18, and the frontend typecheck, lint, and build on every push
and pull request. Dependabot opens weekly updates for Cargo, npm, and Actions dependencies.
Commit the `Cargo.lock` generated by your first build for reproducible installs.

## Security

Security posture is documented in full in [SECURITY.md](SECURITY.md), including a private
vulnerability-reporting policy and a production checklist. In summary:

- **Compiler-enforced.** Typed models and queries, validated and authorized inputs, bound
  parameters — whole classes of bugs (SQL injection, mass assignment, type mismatches) fail the
  build instead of shipping.
- **Default middleware.** CSRF protection on state-changing web routes, encrypted cookies,
  server-side sessions, `X-Frame-Options: SAMEORIGIN` and `X-Content-Type-Options: nosniff` on
  every response, production host validation, and per-route body-size and timeout limits.
- **Rate limiting.** The API group is throttled at 60 requests/minute per client (token bucket)
  with `X-RateLimit-*` response headers.
- **Secrets.** `APP_KEY` is CLI-generated, git-ignored, and rotatable; `.env` never enters
  version control; debug mode is off in production.

## Deployment

LUST compiles to a single binary with your migrations built in:

```bash
cargo build --release     # -> target/release/lust
npm run build             # -> public/build/   (use build:ssr + INERTIA_SSR=true for SSR)
```

On the server, keep these next to the binary and start it from that directory: `public/`,
`resources/views/`, `storage/` (and `bootstrap/ssr/` when using SSR). Minimum production
environment: `APP_ENV=production`, `APP_DEBUG=false`, a unique `APP_KEY`, `APP_URL`, and
`DATABASE_URL`. In containers or behind anything that routes traffic, bind every interface with
`SERVER_HOST=0.0.0.0`.

```bash
./lust migrate --force    # run once per deploy, from one server only
./lust queue:work         # one worker per deploy generation, restarted on every deploy
./lust                    # serve; SIGTERM drains in-flight requests gracefully
```

Add one cron entry for scheduled tasks:

```cron
* * * * * cd /path/to/lust && ./lust schedule:run >> /dev/null 2>&1
```

Point load balancer health checks at `/up`. Behind a TLS-terminating proxy, list the proxy's
addresses with `middleware.trust_proxies([...])` in `src/app.rs` so client IPs and generated URLs
are correct. Tune `SERVER_MAX_CONNECTIONS` for your instance's memory. Managed deployments:
Laravel Cloud runs Laravel Rust applications out of the box with managed databases, caches,
queues, and scale-to-zero compute.

## Visual identity

LUST uses a dark-first **Obsidian & Champagne Gold** identity. Tokens live in
`resources/css/app.css` (`@theme`) so every surface and accent draws from one palette:

| Token                     | Hex       | Role                                  |
| ------------------------- | --------- | ------------------------------------- |
| `obsidian-950` … `600`    | `#08080D` … `#31313F` | Page, surface, raised, and border colors |
| `champagne-100` … `600`   | `#FBF5E4` … `#B4924A` | Headlines, accents, focus, progress  |

Typography is Instrument Sans (UI) and Instrument Serif (display), served from Bunny Fonts.
Brand assets: [`brand/banner.png`](brand/banner.png), [`brand/lust-wordmark.svg`](brand/lust-wordmark.svg),
[`brand/lust-mark.svg`](brand/lust-mark.svg), and [`public/favicon.svg`](public/favicon.svg).

## Project status

LUST is scaffolded from the official Laravel Rust application skeleton and tracks Laravel Rust
`0.1.x`, which is **beta**: releases before 1.0 may include breaking API and configuration
changes. The frontend pipeline (typecheck, lint, build) is verified in this repository; the Rust
suite and lints are verified by CI on every push.

## Contributing

Read [`AGENTS.md`](AGENTS.md) and the skills under `.agents/skills/` before changing code — they
cover the layout, conventions, and the version-matched framework documentation. Before pushing:
`cargo fmt`, `cargo clippy --all-targets`, `cargo test`, and `npm run check` must all pass.

## License & attribution

LUST is open-sourced under the [MIT License](LICENSE.md). Portions of the application skeleton are
derived from the official Laravel Rust skeleton (laravel/rust, © Laravel Holdings Inc., MIT), and
the runtime backend is the MIT-licensed `laravel-rust` framework, consumed as a Cargo dependency.
