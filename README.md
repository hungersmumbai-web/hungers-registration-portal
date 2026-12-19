# HUNGERS Registration Portal

A Next.js starter portal with separate Employer, Candidate, Artist, and Guest registration forms.

## 1. Requirements
- Node.js 20+
- A Supabase project
- GitHub repository and Vercel account

## 2. Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## 3. Configure Supabase
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and anon/public key.
4. Add them to `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Do not put the Supabase service-role key or Twilio auth token in any `NEXT_PUBLIC_` variable.

## 4. Push to GitHub
Create the project files in your repository root, commit, and push to the `main` branch.

## 5. Deploy on Vercel
Import `hungers-registration-portal` from GitHub. Set the two public Supabase variables in Vercel Project → Settings → Environment Variables, then deploy.

## 6. OTP and admin features
This starter currently provides registration submission only. OTP verification, account login, admin review, file uploads, and role-specific dashboards are not enabled yet. Add these only after configuring Supabase Auth and Twilio Verify securely on server-side API routes.
