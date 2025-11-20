# Admin Access Setup

## Admin Account

**Email:** c.hatfield309@gmail.com
**Password:** Hearing2025!

## Admin Features

When logged in as an admin, you get:

### 👑 Full Access
- ⚡ **2x Sun Bitz multiplier** (instead of 1.5x for Sun Pass)
- 🎓 **All difficulty levels 1-10** (no restrictions)
- 👨‍👩‍👧‍👦 **Up to 5 child profiles** (instead of 3 for family)
- 🎨 **All premium cosmetics unlocked**
- ✨ **No paywall restrictions**

### How It Works

The admin system checks your email address against a hardcoded list in `src/lib/admin.ts`.

**Admin functions:**
- `isAdminEmail(email)` - Check if email is admin
- `canAccessPremiumContent()` - Admins always return true
- `canAccessDifficulty()` - Admins can access all levels
- `getMaxChildren()` - Admins get 5 children
- `getSunBitzMultiplier()` - Admins get 2x multiplier

### Files Modified

1. **[src/lib/admin.ts](src/lib/admin.ts)** - Admin email list and helper functions
2. **[src/lib/subscription.ts](src/lib/subscription.ts)** - Subscription logic with admin bypass
3. **[src/app/account/page.tsx](src/app/account/page.tsx)** - Shows admin badge and perks

### Testing Admin Access

1. **Sign up** with `c.hatfield309@gmail.com` / `Hearing2025!`
2. Go to [/account](/account) - You'll see a gold "Admin Access" badge
3. **Benefits:**
   - Create up to 5 child profiles
   - Access all difficulty levels (when lessons are built)
   - Get 2x Sun Bitz rewards
   - All cosmetics unlocked (when shop is built)

### Adding More Admins

Edit `src/lib/admin.ts`:

```typescript
const ADMIN_EMAILS = [
  "c.hatfield309@gmail.com",
  "another-admin@example.com", // Add more here
];
```

### How Subscription Logic Works

```typescript
// Example: Checking if user can access difficulty level 8
canAccessDifficulty(8, "FREE", "c.hatfield309@gmail.com")
// Returns: true (admin bypass)

canAccessDifficulty(8, "FREE", "regular-user@example.com")
// Returns: false (FREE only gets 1-5)

canAccessDifficulty(8, "SUN_PASS_SINGLE", "regular-user@example.com")
// Returns: true (Sun Pass gets all levels)
```

### Sun Bitz Multiplier Examples

```typescript
// Admin
getSunBitzMultiplier("FREE", "c.hatfield309@gmail.com")
// Returns: 2

// Sun Pass user
getSunBitzMultiplier("SUN_PASS_SINGLE", "user@example.com")
// Returns: 1.5

// Free user
getSunBitzMultiplier("FREE", "user@example.com")
// Returns: 1
```

## Security Note

⚠️ **Important:** This is a simple hardcoded admin system suitable for development and small-scale use. For production with many admins, you should:

1. Add an `is_admin` column to the `accounts` table
2. Store admin status in the database
3. Use Row Level Security policies
4. Add admin management UI for granting/revoking admin access

For now, this hardcoded approach is fine since you're the only admin.

## Supabase schema requirements (current build)

- Add columns to `children`: `sun_bitz int default 0`, `avatar_body_id text`, `avatar_hair_id text`, `avatar_outfit_id text`, `avatar_pet_id text`, RLS `user_id = auth.uid()`
- Tables with RLS `user_id = auth.uid()`:
  - `lesson_progress` (existing), `streaks` (existing)
  - `owned_cosmetics` (unique on user_id, child_id, item_id)
  - `avatar_configs` (unique on user_id, child_id)
  - `sunbit_ledger` (id uuid pk default uuid_generate_v4(), user_id, child_id, item_id text, delta int, balance_after int, created_at timestamptz default now())
- RPCs (security definer, owner-only, allowed for owner):
  - `increment_sun_bitz(p_user_id uuid, p_child_id uuid, p_amount int) returns int`
  - `decrement_sun_bitz(p_user_id uuid, p_child_id uuid, p_amount int) returns int`

## Next Steps

The admin system is ready! When you build:

- **Phase 4 (Math Lessons):** Admins will automatically get 2x Sun Bitz
- **Phase 5 (Avatar & Shop):** Admins will see all cosmetics unlocked
- **Phase 6 (Subscription Gating):** Admin checks will bypass all paywalls

All the logic is already in place in `src/lib/subscription.ts` - you just need to call these functions when building features.
