# Seedly - The Entrepreneurial Learning Platform

Seedly is a playful, orange-branded pre-incubation platform designed for students to start their entrepreneurial journey through a 6-phase learning experience, gamification, and project tracking.

## Features

### 🚀 6-Phase Entrepreneurial Journey
- **Explorer**: Discover entrepreneurship fundamentals
- **Inventor**: Ideate and validate your concept
- **Builder**: Build your MVP
- **Tester**: Test with real users
- **Pitcher**: Perfect your pitch
- **Founder**: Launch your venture

### 🎮 Gamification System
- **XP Rewards**: Earn experience points by completing capsules, assignments, and milestones
- **Level Progression**: Start as an Explorer and work your way to Founder
- **Badge System**: Unlock achievements as you progress
- **Real-time Progress**: Track your journey with visual progress bars

### 📚 Learning Capsules
- Video-based learning modules
- Structured assignments for each capsule
- Progress tracking per phase
- Unlock phases as you advance levels

### 🎯 Project Management
- Track your startup from Idea to Launch
- Milestone-based progress tracking
- Stage management (Research, Development, Testing, Launch)
- Visual project status dashboard

### 💡 Opportunities & Resources
- Competition listings
- Mentorship programs
- Educational resources
- Funding opportunities
- Curated tools and books for entrepreneurs

### 👨‍💼 Admin Dashboard
- User management and analytics
- Content management (Phases, Capsules, Opportunities, Badges)
- User statistics and engagement metrics
- Real-time activity monitoring

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL with RLS)
- **Authentication**: Supabase Auth with email/password
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS 4.2
- **Forms**: React Hook Form + Zod validation
- **State Management**: localStorage (gamification), React Context (auth)
- **Icons**: Lucide React
- **Charts**: Recharts

## Project Structure

```
app/
├── (authenticated)/          # Protected routes with sidebar
│   ├── dashboard/           # Main dashboard with phase roadmap
│   ├── journey/             # 6-phase learning journey
│   │   └── phase/[id]/      # Individual phase with capsules
│   ├── project/             # Project tracker
│   ├── opportunities/       # Opportunities listing
│   ├── resources/           # Resources and tools
│   ├── profile/             # User profile settings
│   └── admin/               # Admin dashboard
├── auth/                    # Authentication pages
│   ├── login/
│   ├── sign-up/
│   └── error/
├── api/                     # API routes
│   ├── xp/                 # XP management
│   └── capsule/            # Capsule completion
├── layout.tsx              # Root layout
└── page.tsx                # Landing page

components/
├── navigation-sidebar.tsx   # Main sidebar navigation
├── ui/                      # shadcn/ui components

hooks/
└── useXP.ts                # Gamification hook

lib/
├── supabase/
│   ├── client.ts           # Supabase browser client
│   ├── server.ts           # Supabase server client
│   └── proxy.ts            # Session management
```

## Getting Started

### 1. Setup Environment Variables

Add these to your `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 2. Setup Database

The database schema includes:
- `users`: User profiles with XP and level tracking
- `cohorts`: Student cohorts/groups
- `phases`: The 6 learning phases
- `capsules`: Learning modules within phases
- `assignments`: Tasks for each capsule
- `user_capsule_progress`: Track completion
- `user_projects`: Project tracking
- `project_milestones`: Project stages
- `opportunities`: Competitions and programs
- `resources`: Learning resources
- `badges`: Achievement badges
- `user_badges`: Badge tracking

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Authentication Flow

1. **Sign Up** (`/auth/sign-up`): Users create account with email/password
2. **Confirmation**: Email confirmation required (Supabase default)
3. **Login** (`/auth/login`): Return users log in
4. **Dashboard** (`/dashboard`): Authenticated users see the main dashboard
5. **Logout**: Users can logout from the sidebar

## Gamification Details

### XP Rewards
- Complete capsule: 50 XP
- Complete assignment: 100 XP
- Complete milestone: 200 XP
- Complete phase: 500 XP

### Level Thresholds
- Level 1 (Explorer): 0 XP
- Level 2 (Inventor): 500 XP
- Level 3 (Builder): 1,200 XP
- Level 4 (Tester): 2,000 XP
- Level 5 (Pitcher): 3,000 XP
- Level 6 (Founder): 4,500 XP

### Phase Progression
Users unlock phases as they level up. Each phase contains learning capsules and assignments that provide XP rewards.

## Customization

### Colors
The app uses an orange color scheme (#F97316 primary) throughout. Update Tailwind classes to change the branding.

### Content
All learning content (phases, capsules, assignments, opportunities) can be managed through:
1. Admin Dashboard for UI management
2. Direct database modifications for bulk changes

### XP Rewards
Modify rewards in `hooks/useXP.ts`:
```typescript
export const XP_REWARDS = {
  capsule: 50,
  assignment: 100,
  milestone: 200,
  phaseCompletion: 500,
}
```

## Future Enhancements

- [ ] Video embedding for capsules
- [ ] Peer feedback system
- [ ] Investor network integration
- [ ] Real-time notifications
- [ ] Mobile app
- [ ] Analytics dashboard improvements
- [ ] Multiplayer challenges
- [ ] Integration with external tools (Slack, etc.)

## API Routes

### POST `/api/xp`
Award XP to a user.
```json
{
  "xpAmount": 50,
  "source": "capsule"
}
```

### POST `/api/capsule/complete`
Mark capsule as complete.
```json
{
  "capsuleId": "cap_1_1"
}
```

## Contributing

This is a v0-generated project. For changes and improvements, use v0.app.

## License

MIT
