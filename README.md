Pharmaceutical Wholesaler Management System (Monorepo)

This repository contains a full‑stack application for managing a pharmaceutical wholesaler.

Folders:

- `server/` – Node.js + Express backend using Sequelize and MySQL
- `client/` – React (Vite) frontend using Material‑UI (MUI)

Quick Start

1) Copy environment template:

```bash
cp server/.env.example server/.env
```

2) Install dependencies:

```bash
cd server && npm install
cd ../client && npm install
```

3) Initialize DB and seed:

```bash
cd server
npm run db:sync
npm run seed
```

4) Run dev servers:

```bash
cd server && npm run dev
cd ../client && npm run dev
```

Default Accounts (seeded)

- Admin: `admin@pharma.local` / `Admin@1234`
- Manager: `manager@pharma.local` / `Manager@1234`
- Sales: `sales@pharma.local` / `Sales@1234`

See `server/src/models` for schema mapping.


