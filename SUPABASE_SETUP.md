# Supabase Setup Guide for BrightWorld 3D

## Step 1: Get Your Supabase Credentials

1. Go to your project: https://supabase.com/dashboard/project/phunqjaygokrxbpbujux
2. Click on **Settings** (gear icon) in the left sidebar
3. Click on **API**
4. Copy these two values:
   - **Project URL** (looks like: `https://phunqjaygokrxbpbujux.supabase.co`)
   - **anon/public key** (under "Project API keys")

## Step 2: Create .env.local File

1. In your project root (`brightworld-3d/`), create a file named `.env.local`
2. Add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://phunqjaygokrxbpbujux.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace `your_anon_key_here` with the actual anon key from Step 1.

## Step 3: Run the Database Schema

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New query**
4. Copy the entire contents of `supabase-schema.sql` file
5. Paste it into the SQL editor
6. Click **Run** (or press Ctrl+Enter)

This will create:
- `accounts` table (auto-created when users sign up)
- `children` table (stores child profiles)
- `lesson_progress` table (tracks completed lessons)
- `streaks` table (tracks learning streaks)
- `owned_cosmetics` table (shop items)
- Row-level security policies (so users can only see their own data)
- Auto-triggers for timestamp management

## Step 4: Verify the Tables

1. In your Supabase dashboard, click **Table Editor**
2. You should see these tables:
   - `accounts`
   - `children`
   - `lesson_progress`
   - `streaks`
   - `owned_cosmetics`

## Step 5: Restart Your Dev Server

```bash
# Stop the current server (Ctrl+C if needed)
npm run dev
```

## Step 6: Test the Full Flow

1. Visit http://localhost:3000
2. Click "Start your free world"
3. Create a new account with email + password
4. You should be redirected to `/onboarding`
5. Fill in child name and age
6. Click "Start exploring BrightWorld"
7. You should now be in the `/world` page

## Verify Data in Supabase

1. Go to **Table Editor** → **children**
2. You should see your child's profile with:
   - name
   - age
   - age_band (e.g., "PREK_K", "G1_2")
   - difficulty_level (1-10)

## Troubleshooting

### "Invalid login credentials" or auth errors:
- Make sure `.env.local` exists in the project root
- Check that both NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set
- Restart your dev server after creating `.env.local`

### "relation does not exist" errors:
- Make sure you ran the `supabase-schema.sql` in the SQL Editor
- Check that all tables were created successfully

### Child profile not saving:
- Check your browser console for errors
- Check the Supabase logs: Dashboard → Logs → Postgres Logs
- Make sure RLS policies are enabled (they're in the schema)

### Still having issues?
- Check the browser console (F12 → Console tab)
- Check Network tab to see if API calls are failing
- Check Supabase Dashboard → Logs for server-side errors

## Next Steps

Once this is working, you're ready to move on to:
- Phase 3: 3D World with React Three Fiber
- Phase 4: Math lesson implementation
- Phase 5: Avatar system and shop
- Phase 6: Subscription gating
