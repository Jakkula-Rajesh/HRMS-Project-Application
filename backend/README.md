# HRMS Backend

Quick start (PostgreSQL required):

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:

```powershell
cd backend
npm install
```

3. Seed demo data (optional):

```powershell
npm run seed
```

4. Start in dev mode:

```powershell
npm run dev
```

This backend includes Express, Sequelize (Postgres), JWT auth, and basic models for organisations, users, employees, teams and logs.
