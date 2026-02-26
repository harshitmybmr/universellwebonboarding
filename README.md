# Universell Web Onboarding

Next.js onboarding flow for the Universell platform — helps new users set up their dashboard with personalized module recommendations based on their business type, challenges, and goals.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

The app will be available at `http://localhost:3000`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** Radix UI + shadcn/ui
- **Icons:** Lucide React

## Project Structure

```
app/
├── page.tsx                          # Entry point — redirects to onboarding
├── layout.tsx                        # Root layout (fonts, BrandVaultProvider)
├── globals.css                       # Global styles + Tailwind
├── onboard/                          # Onboarding flows
│   ├── layout.tsx                    # Onboard layout (max-width, padding)
│   ├── page.tsx                      # Full 5-step wizard
│   ├── quick/
│   │   └── page.tsx                  # Quick single-screen flow
│   └── dashboard/
│       ├── page.tsx                  # Setup dashboard
│       └── [module]/page.tsx         # Individual module setup
├── (dashboard)/                      # Main app dashboard (post-onboard)
│   └── dashboard/
│       └── setup/
│           └── preview/page.tsx      # Store preview
└── inventory/                        # Inventory module

components/
├── layout/
│   ├── header.tsx                    # App header
│   └── sidebar.tsx                   # App sidebar navigation
├── onboard/                          # Onboarding components
│   ├── onboard-wizard.tsx            # Full 5-step wizard
│   ├── onboard-quick-single.tsx      # Quick single-screen form + infographics
│   ├── onboard-wizard-quick.tsx      # 3-step condensed wizard (unused)
│   ├── onboard-progress.tsx          # Step progress bar
│   ├── step-business-basics.tsx      # Step 1: Business info
│   ├── step-operations.tsx           # Step 2: Operations
│   ├── step-pain-points.tsx          # Step 3: Challenges
│   ├── step-goals.tsx                # Step 4: Goals
│   ├── step-review.tsx               # Step 5: Review
│   ├── step-operations-and-challenges.tsx  # Combined step (quick wizard)
│   ├── step-goals-and-review.tsx     # Combined step (quick wizard)
│   ├── module-card.tsx               # Module recommendation card
│   ├── module-detail.tsx             # Module detail view
│   ├── persona-summary.tsx           # Business persona summary
│   └── setup-dashboard-content.tsx   # Dashboard content after onboarding
└── ui/                               # shadcn/ui primitives
    ├── button.tsx
    ├── input.tsx
    ├── select.tsx
    ├── badge.tsx
    ├── card.tsx
    ├── dialog.tsx
    ├── tabs.tsx
    └── ... (more)

lib/
├── landing-config.ts                 # Landing page presets (esign, ecommerce, etc.)
├── modules-data.ts                   # Module definitions and metadata
├── onboard-types.ts                  # TypeScript types for onboarding
├── recommendations.ts               # Recommendation engine
├── scenario-presets.ts               # Scenario/preset configurations
├── brand-vault-context.tsx           # Brand vault React context
├── brand-data-normalizer.ts          # Brand data utilities
├── config.ts                         # App configuration
└── utils.ts                          # Utility functions (cn, etc.)
```

## Onboarding Flows

### 1. Full 5-Step Wizard (`/onboard`)

The default onboarding experience with dedicated screens for each step:
1. **Business** — name, industry, team size
2. **Operations** — products, services, physical store, online, employees
3. **Challenges** — pain points (inventory, CRM, marketing, payments, etc.)
4. **Goals** — increase sales, grow customers, launch store, etc.
5. **Review** — summary and submit

### 2. Quick Single-Screen (`/onboard/quick`)

All sections on one scrollable page with a skip option. Supports landing-specific variants:

| Landing Param | URL | Layout |
|---------------|-----|--------|
| `esign` | `/onboard/quick?landing=esign` | Two-column: form + e-sign infographic |
| `ecommerce` | `/onboard/quick?landing=ecommerce` | Two-column: form + FastShop infographic |
| `invoices` | `/onboard/quick?landing=invoices` | Single-column form |
| `general` | `/onboard/quick` | Single-column form |

### Entry Point Redirects

| URL | Destination |
|-----|-------------|
| `/` | `/onboard` (full wizard) |
| `/?landing=esign` | `/onboard/quick?landing=esign` |
| `/?landing=ecommerce` | `/onboard/quick?landing=ecommerce` |
| `/?landing=invoices` | `/onboard/quick?landing=invoices` |

## Key URLs (Development)

```
http://localhost:3000                              → Full wizard
http://localhost:3000/onboard                      → Full wizard
http://localhost:3000/onboard/quick                → Quick (general)
http://localhost:3000/onboard/quick?landing=esign  → Quick (e-sign)
http://localhost:3000/onboard/quick?landing=ecommerce → Quick (ecommerce)
http://localhost:3000/onboard/quick?landing=invoices  → Quick (invoices)
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
