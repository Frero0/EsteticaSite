# Estetica Anita Santorsola

## Project overview
Next.js 14 (App Router) site for Estetica Anita Santorsola with online booking, powered by Prisma for server-side database access and Supabase for hosted Postgres.

## Required environment variables
- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Supabase setup
1. Create a Supabase project.
2. Copy the project URL and anon key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Set `DATABASE_URL` to the Supabase Postgres connection string.

## Database initialization
1. `npx prisma db push`
2. (Optional) `npx prisma db seed`

## Local development
1. `npm install`
2. `npm run dev`

## Updating content
- Business info and hours: `data/site.ts`
- Services and categories: `data/services.ts`
- Reviews data: `data/googleReviews.ts`
- Page copy and sections: `app/page.tsx`
