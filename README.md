# BLOX KING — starter website

This is a starter project, not a live payment system. Customer top-ups are requests only.
An admin should update a wallet only after an adult/guardian has confirmed the payment
was actually received. Never store bank passwords, OTPs, or payment-card details here.

## 1. Requirements
- Node.js 20+
- A Supabase project
- A Vercel account (or another Node.js host)

## 2. Configure environment
Copy `.env.example` to `.env.local` and fill in values from Supabase → Project Settings → API:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; NEVER put this in browser code or GitHub)
- `NEXT_PUBLIC_SITE_URL`

## 3. Important database note
Your existing `public.profiles` table uses `user_id`, `username`, `role`, and `created_at`.
The app's admin check uses `profiles.user_id` and `profiles.role`.
It assumes the SQL setup already created `wallets`, `wallet_ledger`, and the
`admin_adjust_wallet` RPC. If those names/signatures differ, do not guess—inspect
the SQL schema before deploying.

## 4. Create users
Create users in Supabase → Authentication → Users. The app expects the matching
profile row to exist. Assign `role='admin'` only to trusted accounts you control.
Never share passwords or service-role keys.

## 5. Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## 6. Deploy
Upload the project to a private GitHub repository, import it into Vercel, and add
the same environment variables in Vercel Project Settings → Environment Variables.
Redeploy after changing variables.

## 7. Safety
- The top-up form only records a request; it does not accept or process money.
- Do not show demo balances as real funds.
- Do not add a service-role key to `NEXT_PUBLIC_*` variables.
