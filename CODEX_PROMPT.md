# BrightWorld 3D - Complete Implementation Prompt for AI Codex

## Project Context

You are building **BrightWorld 3D**, a kids learning game (ages 3-13) with a full-stack Next.js app using:
- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS with custom colors (buttercup, gelatin, babypink, midnight)
- Supabase (auth + database)
- React Three Fiber + Drei (3D world)
- Zustand (state management)

## Already Complete ✅

- Auth system (signup/login with Supabase)
- Protected routes with SessionGuard
- Child profile creation with age-based difficulty
- Database schema in Supabase (accounts, children, lesson_progress, streaks, owned_cosmetics)
- Route structure: `/dashboard`, `/world`, `/subject/[slug]`, `/subject/[slug]/play`, `/avatar`, `/shop`, `/account`
- Zustand store for child profiles
- Subjects config (7 subjects: math, reading, science, art, pe, music, history)
- Reward system helpers (Sun Bitz calculation)

## What You Need to Build

### Phase 3: 3D World with React Three Fiber

**Objective:** Create an interactive 3D hub where kids click on subject portals to start lessons.

**Tasks:**

1. **Create 3D Scene Structure**
   - Create `src/three/SceneWrapper.tsx` - Client component wrapper for R3F Canvas
   - Create `src/three/WorldScene.tsx` - Main 3D scene with:
     - Central floating island (hub)
     - 7 smaller floating islands/portals for each subject
     - Simple geometric shapes (spheres, boxes, cylinders)
     - Bright, cartoony materials using buttercup, gelatin, babypink colors
   - Create `src/three/SubjectPortal.tsx` - Clickable portal component that:
     - Shows subject icon as 3D text or floating sprite
     - Glows on hover
     - Navigates to `/subject/[slug]` on click

2. **Lighting & Camera**
   - Add ambient light + 2-3 directional lights for soft shadows
   - Use `OrbitControls` from Drei (limited rotation, kid-friendly)
   - Or use fixed camera with smooth animation between views

3. **Update `/world` Page**
   - Replace the placeholder in `src/app/world/page.tsx` with `<SceneWrapper />`
   - Keep the 2D subject grid as fallback for devices that don't support WebGL

4. **Performance**
   - Use `<Suspense>` with loading fallback
   - Keep poly count low (<10k total)
   - Test on mobile/tablet

**Files to Create:**
- `src/three/SceneWrapper.tsx`
- `src/three/WorldScene.tsx`
- `src/three/SubjectPortal.tsx`
- `src/three/Island.tsx` (reusable island mesh)
- `src/three/helpers.ts` (utility functions for positioning, colors)

**Files to Modify:**
- `src/app/world/page.tsx` - Import and render SceneWrapper

---

### Phase 4: Math Lessons (Template for All Subjects)

**Objective:** Build a fully working math lesson system with question generation, answer checking, AI encouragement, and Sun Bitz rewards.

**Tasks:**

1. **Question Generator**
   - Create `src/game/subjects/math.ts` with:
     - `generateMathQuestion(difficultyLevel: number)` - Returns question object
     - Question types by difficulty:
       - Levels 1-2: Counting (1-10), simple addition (1+1)
       - Levels 3-4: Addition/subtraction (up to 20)
       - Levels 5-6: Multiplication (up to 10x10), division
       - Levels 7-8: Fractions, decimals
       - Levels 9-10: Multi-step word problems, percentages
     - Each question has: `id`, `text`, `answer`, `choices` (for multiple choice)

2. **Lesson Runner**
   - Create `src/components/LessonPlayer.tsx` - Generic lesson player that:
     - Shows question text
     - Displays multiple choice buttons OR input field
     - Checks answer
     - Shows feedback (correct/incorrect with animation)
     - Calls `getEncouragement(scorePercentage)` from `src/lib/aiTeacher.ts`
     - Tracks score and progress
     - Shows Sun Bitz earned at end
   - Runs 5-10 questions per session
   - Stores result in Supabase `lesson_progress` table

3. **Update `/subject/[slug]/play` Page**
   - Replace placeholder in `src/app/subject/[subjectSlug]/play/page.tsx`
   - Import and render `<LessonPlayer subject={subjectSlug} difficulty={child.difficultyLevel} />`
   - Show "Lesson Complete" screen with:
     - Score percentage
     - Sun Bitz earned
     - Encouragement message
     - Button to return to world or try again

4. **Sun Bitz Integration**
   - Use `calculateSunBitz()` from `src/game/config/rewards.ts`
   - Update child's `sun_bitz` total in Supabase after lesson
   - Update Zustand store to track current Sun Bitz
   - Show Sun Bitz balance in top nav/header

5. **Progress Tracking**
   - Save `LessonResult` to `lesson_progress` table via new function in `src/lib/db/progress.ts`
   - Update streak in `streaks` table
   - Show progress on subject page (`/subject/[slug]`)

**Files to Create:**
- `src/game/subjects/math.ts`
- `src/components/LessonPlayer.tsx`
- `src/lib/db/progress.ts` (functions: `saveLessonProgress`, `updateStreak`, `addSunBitz`)
- `src/store/sunBitzStore.ts` (Zustand store for Sun Bitz balance)

**Files to Modify:**
- `src/app/subject/[subjectSlug]/play/page.tsx` - Render LessonPlayer
- `src/app/subject/[subjectSlug]/page.tsx` - Show real progress data
- `src/lib/aiTeacher.ts` - Expand encouragement messages (currently basic)

6. **Clone for Other Subjects**
   - Create `src/game/subjects/reading.ts` (stub with simple questions)
   - Create `src/game/subjects/science.ts` (stub)
   - Create `src/game/subjects/art.ts` (stub - could be creative prompts)
   - Create `src/game/subjects/pe.ts` (stub - timing/rhythm games)
   - Create `src/game/subjects/music.ts` (stub - pattern matching)
   - Create `src/game/subjects/history.ts` (stub - timeline questions)
   - Keep the same `LessonPlayer` interface for all subjects

---

### Phase 5: Avatar & Shop

**Objective:** Let kids customize 3D avatars and buy cosmetics with Sun Bitz.

**Tasks:**

1. **Avatar System**
   - Create `src/game/config/avatar-options.ts` with data for:
     - Body bases (3-5 simple body types)
     - Hair styles (5-10 options)
     - Hair colors (10 colors)
     - Outfit sets (5-10 outfits)
     - Pets (5-10 companion pets)
     - Emotes (5 animations)
   - Each item has: `id`, `name`, `price` (in Sun Bitz), `unlocked_by_default` (boolean)

2. **3D Avatar Model**
   - Create `src/three/AvatarModel.tsx` - Builds 3D avatar from config:
     - Takes props: `bodyId`, `hairId`, `outfitId`, `petId`
     - Uses simple primitives (spheres, cylinders, boxes)
     - Keep poly count very low (<1000 total)
     - Use Drei helpers like `<Sphere>`, `<Box>`, `<Cylinder>`

3. **Avatar Customization Page**
   - Update `src/app/avatar/page.tsx`:
     - Render `<AvatarModel>` in preview area
     - Show category tabs (Body, Hair, Outfits, Pets, Emotes)
     - Show grid of options for selected category
     - Lock items that aren't owned (show lock icon + price)
     - "Save" button to update `avatar_config_id` in child profile
   - Store avatar config in child profile or separate `avatar_configs` table

4. **Shop System**
   - Create `src/game/config/shop-items.ts` - List of purchasable items:
     - Pull from avatar-options but filter to non-default items
     - Add special items (backgrounds, effects, etc.)
   - Update `src/app/shop/page.tsx`:
     - Show Sun Bitz balance at top
     - Grid of shop items with: icon, name, price, "Buy" button
     - On purchase:
       - Check if child has enough Sun Bitz
       - Deduct Sun Bitz from balance
       - Add item to `owned_cosmetics` table
       - Update Zustand store
     - Show "Owned" badge on purchased items

5. **Database Helpers**
   - Create `src/lib/db/cosmetics.ts`:
     - `purchaseItem(childId, itemId, price)` - Deducts Sun Bitz, adds to owned_cosmetics
     - `getOwnedItems(childId)` - Returns list of owned item IDs
     - `updateAvatarConfig(childId, config)` - Saves avatar selection

**Files to Create:**
- `src/game/config/avatar-options.ts`
- `src/game/config/shop-items.ts`
- `src/three/AvatarModel.tsx`
- `src/lib/db/cosmetics.ts`

**Files to Modify:**
- `src/app/avatar/page.tsx` - Full avatar customization UI
- `src/app/shop/page.tsx` - Full shop with purchase logic
- `src/types/user.ts` - Add `AvatarConfig` type

---

### Phase 6: Subscription Gating

**Objective:** Implement FREE vs SUN_PASS_SINGLE vs SUN_PASS_FAMILY tiers.

**Tasks:**

1. **Subscription Logic**
   - Create `src/lib/subscription.ts` with:
     - `canAccessContent(subscriptionType, contentType)` - Returns boolean
     - `getSubscriptionPerks(subscriptionType)` - Returns list of unlocked features
   - Content gating rules:
     - **FREE**: Difficulty levels 1-5 only, base cosmetics only, standard Sun Bitz
     - **SUN_PASS_SINGLE**: All difficulty levels, 1.5x Sun Bitz, bonus cosmetics
     - **SUN_PASS_FAMILY**: Same as SINGLE but up to 3 child profiles

2. **Gating UI**
   - Create `src/components/SubscriptionGate.tsx` - Shows upgrade prompt
   - If user tries to access gated content:
     - Show friendly modal explaining Sun Pass benefits
     - "Upgrade" button (placeholder for now, no real payment)
     - "Maybe later" button
   - Gate these areas:
     - Difficulty levels 6-10 in lessons
     - Premium cosmetics in shop
     - Adding 2nd/3rd child (family only)

3. **Account Page Updates**
   - Update `src/app/account/page.tsx`:
     - Show current subscription type
     - "Upgrade to Sun Pass" card with benefits list
     - For family pass: Show list of child profiles (max 3)
     - "Add child" button (gated if not family pass)

4. **Sun Bitz Multiplier**
   - Update `calculateSunBitz()` in `src/game/config/rewards.ts`:
     - Check subscription type from Zustand/context
     - Apply 1.5x multiplier for Sun Pass users
   - Show "Sun Pass Bonus!" in lesson complete screen

**Files to Create:**
- `src/lib/subscription.ts`
- `src/components/SubscriptionGate.tsx`
- `src/store/subscriptionStore.ts` (Zustand store for current subscription)

**Files to Modify:**
- `src/app/account/page.tsx` - Subscription management UI
- `src/app/onboarding/page.tsx` - Check child limit before creating
- `src/game/config/rewards.ts` - Add subscription multiplier
- `src/components/LessonPlayer.tsx` - Gate difficulty levels
- `src/app/shop/page.tsx` - Hide/lock premium items for free users

---

## Design & UX Guidelines

**Colors (from Tailwind config):**
- Primary: `buttercup` (#FFD75E) - Bright yellow-gold
- Accent 1: `gelatin` (#FF8A3C) - Orange
- Accent 2: `babypink` (#FFB7D5) - Soft pink
- Background: `midnight` (#0A0B1A) - Deep blue-black

**Typography:**
- Use large, friendly fonts (system-ui, -apple-system)
- All copy should be kid-friendly, ages 3-13
- Avoid jargon, keep sentences short

**3D Style:**
- Low-poly, cartoony, bright colors
- No realistic textures
- Soft lighting, no harsh shadows
- Whimsical, floating islands aesthetic
- Think Katamari Damacy meets Monument Valley

**Interactions:**
- Large tap targets (min 48px)
- Clear hover/focus states
- Smooth animations (300-500ms)
- Immediate feedback on all actions
- Celebrate wins with animations/particles

**No Combat:**
- PE/action subjects use rhythm, timing, coordination
- No weapons, fighting, or competitive language
- Focus on play, movement, creativity

---

## Technical Requirements

**TypeScript:**
- Strict mode enabled
- All functions typed
- Use interfaces from `src/types/`

**Performance:**
- Keep 3D scenes under 10k polygons
- Use `Suspense` for code splitting
- Optimize images (WebP, proper sizing)
- Test on mobile (Chrome Android, Safari iOS)

**Accessibility:**
- Keyboard navigation for all interactive elements
- ARIA labels on buttons
- High contrast text (WCAG AA)
- Focus indicators visible

**Database:**
- All Supabase queries use Row Level Security (already set up)
- Error handling for all DB operations
- Optimistic UI updates where possible

**State Management:**
- Use Zustand for: child profile, Sun Bitz, subscription, owned items
- Use localStorage persistence for offline resilience
- React Query for server state (optional, can use raw Supabase client)

---

## File Organization Summary

```
src/
├── app/                    # Next.js pages (already set up)
├── components/             # React components
│   ├── SessionGuard.tsx    ✅ Done
│   ├── LessonPlayer.tsx    ⬜ Phase 4
│   └── SubscriptionGate.tsx ⬜ Phase 6
├── game/
│   ├── config/
│   │   ├── difficulties.ts  ✅ Done
│   │   ├── rewards.ts       ✅ Done (needs update in Phase 6)
│   │   ├── subjects.ts      ✅ Done
│   │   ├── avatar-options.ts ⬜ Phase 5
│   │   └── shop-items.ts    ⬜ Phase 5
│   └── subjects/
│       ├── math.ts          ⬜ Phase 4
│       ├── reading.ts       ⬜ Phase 4
│       ├── science.ts       ⬜ Phase 4
│       ├── art.ts           ⬜ Phase 4
│       ├── pe.ts            ⬜ Phase 4
│       ├── music.ts         ⬜ Phase 4
│       └── history.ts       ⬜ Phase 4
├── lib/
│   ├── auth.ts              ✅ Done
│   ├── supabaseClient.ts    ✅ Done
│   ├── aiTeacher.ts         ✅ Done (needs expansion)
│   ├── subjects.ts          ✅ Done
│   ├── subscription.ts      ⬜ Phase 6
│   └── db/
│       ├── children.ts      ✅ Done
│       ├── progress.ts      ⬜ Phase 4
│       └── cosmetics.ts     ⬜ Phase 5
├── store/
│   ├── childProfileStore.ts ✅ Done
│   ├── sunBitzStore.ts      ⬜ Phase 4
│   └── subscriptionStore.ts ⬜ Phase 6
├── three/
│   ├── SceneWrapper.tsx     ⬜ Phase 3
│   ├── WorldScene.tsx       ⬜ Phase 3
│   ├── SubjectPortal.tsx    ⬜ Phase 3
│   ├── Island.tsx           ⬜ Phase 3
│   ├── AvatarModel.tsx      ⬜ Phase 5
│   └── helpers.ts           ⬜ Phase 3
└── types/
    ├── game.ts              ✅ Done
    └── user.ts              ✅ Done (may need AvatarConfig type)
```

---

## Testing Checklist

After each phase, test:

**Phase 3:**
- [ ] 3D world loads without errors
- [ ] All 7 subject portals are visible
- [ ] Clicking a portal navigates to correct subject page
- [ ] Scene works on mobile (or shows fallback)

**Phase 4:**
- [ ] Math questions generate correctly for all difficulty levels
- [ ] Answer checking works (correct/incorrect feedback)
- [ ] Sun Bitz are awarded and saved to database
- [ ] Progress is saved to `lesson_progress` table
- [ ] Streak updates in `streaks` table
- [ ] AI teacher shows encouragement messages

**Phase 5:**
- [ ] Avatar preview renders in 3D
- [ ] Changing options updates avatar in real-time
- [ ] Saving avatar updates database
- [ ] Shop shows items with prices
- [ ] Purchasing item deducts Sun Bitz
- [ ] Owned items appear in avatar customizer
- [ ] Can't buy items without enough Sun Bitz

**Phase 6:**
- [ ] Free users can't access difficulty 6-10
- [ ] Upgrade prompt shows when accessing gated content
- [ ] Sun Bitz multiplier works for Sun Pass users
- [ ] Can't add 2nd child without family pass
- [ ] Subscription perks display correctly

---

## Example Code Snippets

### Phase 3: SubjectPortal Component

```tsx
// src/three/SubjectPortal.tsx
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sphere, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'
import type { SubjectConfig } from '@/types/game'

interface SubjectPortalProps {
  subject: SubjectConfig
  position: [number, number, number]
}

export default function SubjectPortal({ subject, position }: SubjectPortalProps) {
  const router = useRouter()
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[1, 32, 32]}
        onClick={() => router.push(`/subject/${subject.slug}`)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={hovered ? '#FFD75E' : '#FF8A3C'}
          emissive={hovered ? '#FFD75E' : '#000000'}
          emissiveIntensity={hovered ? 0.5 : 0}
        />
      </Sphere>
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {subject.icon}
      </Text>
    </group>
  )
}
```

### Phase 4: Math Question Generator

```typescript
// src/game/subjects/math.ts
export interface MathQuestion {
  id: string
  text: string
  answer: number
  choices: number[]
  type: 'addition' | 'subtraction' | 'multiplication' | 'division' | 'word-problem'
}

export function generateMathQuestion(difficultyLevel: number): MathQuestion {
  const id = crypto.randomUUID()

  if (difficultyLevel <= 2) {
    // Levels 1-2: Simple counting and addition
    const a = Math.floor(Math.random() * 5) + 1
    const b = Math.floor(Math.random() * 5) + 1
    const answer = a + b
    return {
      id,
      text: `What is ${a} + ${b}?`,
      answer,
      choices: generateChoices(answer, 4, 1, 10),
      type: 'addition',
    }
  }

  if (difficultyLevel <= 4) {
    // Levels 3-4: Addition/subtraction up to 20
    const operation = Math.random() > 0.5 ? 'add' : 'subtract'
    if (operation === 'add') {
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * 10) + 1
      const answer = a + b
      return {
        id,
        text: `${a} + ${b} = ?`,
        answer,
        choices: generateChoices(answer, 4, 1, 20),
        type: 'addition',
      }
    } else {
      const a = Math.floor(Math.random() * 15) + 5
      const b = Math.floor(Math.random() * a) + 1
      const answer = a - b
      return {
        id,
        text: `${a} - ${b} = ?`,
        answer,
        choices: generateChoices(answer, 4, 0, 20),
        type: 'subtraction',
      }
    }
  }

  // Add more difficulty levels...
  // Levels 5-6: Multiplication/division
  // Levels 7-8: Fractions, decimals
  // Levels 9-10: Word problems, percentages

  return {
    id,
    text: 'Placeholder question',
    answer: 42,
    choices: [40, 41, 42, 43],
    type: 'addition',
  }
}

function generateChoices(correctAnswer: number, count: number, min: number, max: number): number[] {
  const choices = [correctAnswer]
  while (choices.length < count) {
    const choice = Math.floor(Math.random() * (max - min + 1)) + min
    if (!choices.includes(choice)) {
      choices.push(choice)
    }
  }
  return choices.sort(() => Math.random() - 0.5)
}
```

### Phase 5: Avatar Options Config

```typescript
// src/game/config/avatar-options.ts
export interface AvatarOption {
  id: string
  name: string
  category: 'body' | 'hair' | 'outfit' | 'pet' | 'emote'
  price: number
  unlockedByDefault: boolean
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  // Bodies
  { id: 'body-round', name: 'Round', category: 'body', price: 0, unlockedByDefault: true },
  { id: 'body-tall', name: 'Tall', category: 'body', price: 100, unlockedByDefault: false },
  { id: 'body-small', name: 'Small', category: 'body', price: 100, unlockedByDefault: false },

  // Hair
  { id: 'hair-short', name: 'Short', category: 'hair', price: 0, unlockedByDefault: true },
  { id: 'hair-long', name: 'Long', category: 'hair', price: 50, unlockedByDefault: false },
  { id: 'hair-spiky', name: 'Spiky', category: 'hair', price: 75, unlockedByDefault: false },

  // Outfits
  { id: 'outfit-casual', name: 'Casual', category: 'outfit', price: 0, unlockedByDefault: true },
  { id: 'outfit-hero', name: 'Hero Cape', category: 'outfit', price: 150, unlockedByDefault: false },

  // Pets
  { id: 'pet-star', name: 'Star Friend', category: 'pet', price: 200, unlockedByDefault: false },
  { id: 'pet-cloud', name: 'Cloud Buddy', category: 'pet', price: 250, unlockedByDefault: false },
]

export function getOptionsByCategory(category: AvatarOption['category']): AvatarOption[] {
  return AVATAR_OPTIONS.filter(opt => opt.category === category)
}
```

---

## Priority Order

1. **Phase 4 (Math Lessons)** - Core gameplay loop, most important
2. **Phase 3 (3D World)** - Visual polish, makes it feel like a "game"
3. **Phase 5 (Avatar & Shop)** - Engagement/retention, spending Sun Bitz
4. **Phase 6 (Subscription)** - Monetization, can be added last

---

## Final Notes

- Keep everything kid-friendly (ages 3-13)
- No combat, no weapons, no scary content
- Focus on positive encouragement and celebration
- Test on mobile (50%+ of kids use tablets)
- Keep 3D scenes simple for performance
- Save progress frequently (every action)
- Make sure RLS policies protect all data

**You have all the context and structure. Build this step by step, test each phase, and create an amazing learning game for kids!** 🌞🎮
