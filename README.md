# Warehouse API

Inventory and transaction tracking API built with NestJS, focused on clean architecture, performance-sensitive flows, and easy local debugging.

## Highlights

- **Repository pattern for data access**: domain services depend on abstract repositories, with interchangeable Postgres and in-memory implementations.
- **Fast debugging mode**: switch to in-memory repositories (plain object lists) to run without external services; SQLite is only a no-credentials fallback in the factory to avoid boot failures.
- **In-memory HTTP cache**: GET responses are cached in-process; cache loss on restart is acceptable because it is used by a single service and not shared with others.
- **Async, reliable transaction publication**: `BullMQ + Redis` guarantee deferred creation of transactions. The request path only writes to the queue, so response latency is influenced only by enqueue time, not by the transaction write itself.
- **JWT auth + role-based access control**: clear separation of permissions for user, stockman, and admin flows.

## Architecture at a Glance

- **Controllers** expose HTTP endpoints and apply guards/interceptors.
- **Services** hold business logic and are kept storage-agnostic via repositories.
- **Repositories** encapsulate persistence details (Postgres / in-memory).
- **Queue worker** persists transaction records asynchronously.
- **Cache interceptors** reduce repeat read load for item queries.

## Local Run (minimal)

1) Install dependencies

```bash
pnpm install
```

2) Set environment variables

- `DB_DRIVER=memory` for the fast in-memory mode
- `DB_DRIVER=pg` for PostgreSQL (requires `PG_*` env vars)
- Redis connection for BullMQ: `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`
- `JWT_SECRET` for signing access tokens

3) Start the API

```bash
pnpm run start:dev
```

## Request Flow Example (stock adjustment)

1) **REST call** to `/items/:uuid/restock` or `/items/:uuid/withdraw`.
2) **Item quantity** is updated immediately via the repository.
3) **Transaction event** is enqueued to BullMQ.
4) **Worker** consumes the job and persists the transaction record (with retries on failure).

## TODO

- Add Docker + Docker Compose + setup instructions
- Filtering and sorting for list endpoints
- Request validation (DTO + pipes)
- Logging strategy
- Tests (unit + integration)
- Consistent error handling

