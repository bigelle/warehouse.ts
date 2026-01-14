# Warehouse API

## Predefined accounts (in-memory)

Use these credentials to log in and test role-based access:

- user / user (role: user)
- stockman / stockman (role: stockman)
- admin / admin (role: admin)

## Predefined items (in-memory)

The in-memory items repository starts with:

- Widget A (Standard widget) qty 120
- Gizmo B (High-torque gizmo) qty 45
- Bolt Pack (Box of 50 bolts) qty 300

## Postman quick test (all features)

### 0) Start the API

- `pnpm run start:dev`
- Base URL: `http://localhost:3000`

### 1) Login (get JWTs)

Create a Postman collection with three requests:

- `POST /auth/login`
  - Body (JSON):
    - `{"username":"user","password":"user"}`
  - Copy `access_token` from the response
- `POST /auth/login`
  - Body (JSON):
    - `{"username":"stockman","password":"stockman"}`
  - Copy `access_token` from the response
- `POST /auth/login`
  - Body (JSON):
    - `{"username":"admin","password":"admin"}`
  - Copy `access_token` from the response

Use the copied token as the `Authorization` header for all protected requests:

- `Authorization: Bearer <access_token>`

### 2) View items (any logged-in user)

- `GET /items`
- `GET /items/:uuid`

Tip: grab an item `uuid` from the `GET /items` response.

### 3) Create an item (admin only)

- `POST /items`
  - Headers: `Authorization` (admin token)
  - Body (JSON):
    - `{"name":"Cable Set","description":"Pack of 10","quantity":25}`

### 4) Edit an item (admin only)

- `PATCH /items/:uuid`
  - Headers: `Authorization` (admin token)
  - Body (JSON):
    - `{"name":"Cable Set XL","description":"Pack of 20"}`

### 5) Delete an item (admin only)

- `DELETE /items/:uuid`
  - Headers: `Authorization` (admin token)

### 6) Restock an item (stockman or admin)

- `POST /items/:uuid/restock`
  - Headers: `Authorization` (stockman or admin token)
  - Body (JSON):
    - `{"quantity":10}`

### 7) Withdraw an item (stockman or admin)

- `POST /items/:uuid/withdraw`
  - Headers: `Authorization` (stockman or admin token)
  - Body (JSON):
    - `{"quantity":5}`

### 8) View transactions

- As user (only own transactions):
  - `GET /transactions`
  - `GET /transactions/:uuid`
- As stockman/admin (all transactions):
  - `GET /transactions`
  - `GET /transactions/:uuid`

Note: restock/withdraw endpoints create transactions asynchronously via the broker. If a transaction does not appear immediately, retry `GET /transactions` after a second.

### 9) Update a transaction (stockman or admin)

- `PATCH /transactions/:uuid`
  - Headers: `Authorization` (stockman or admin token)
  - Body (JSON):
    - `{"quantity":7,"description":"Adjusted quantity"}`

### 10) Delete a transaction (admin only)

- `DELETE /transactions/:uuid`
  - Headers: `Authorization` (admin token)
