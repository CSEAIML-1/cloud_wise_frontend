# CloudWise API

## Run locally

1. Copy `.env.example` to `.env` and enter the Supabase pooled `DATABASE_URL`, direct `DIRECT_URL`, and a strong `JWT_SECRET`.
2. Run `npm run prisma:generate` and `npx prisma migrate dev --name init`.
3. Run `npm run dev`. The health check is at `GET /health`.

## Official ABES rate card implemented

- IaaS small/medium/large: INR 4/8/16 per hour; 100/200/400 req/s.
- Reserved IaaS: 40% discount, billed for all 720 monthly hours.
- PaaS: INR 6 per instance-hour; 150 req/s.
- SaaS: INR 150 per user-month.
- Storage: INR 2 per GB-month; data-out: INR 5 per GB.
- On-premise: INR 240,000 amortized over 36 months plus INR 3,000/month operations.

## API

`POST /api/advisor/recommend`, `POST /api/cost/calculate`, and `POST /api/simulation/run` can be used without signing in; results are saved to account history only when a valid bearer token is provided. Profile, comparison, dashboard, and history endpoints require authentication. Registration, login, and health checks are public.
