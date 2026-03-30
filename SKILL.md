# Mortgage Calculator Website Skill

Creates a personalized mortgage calculator website for any lender/loan officer. The agent interviews the lender, collects their info, generates a config.json, builds the site, and deploys it to Vercel.

## What It Does
- 15-step mortgage calculator with amortization formula
- Current rates display
- Property listings showcase
- Client testimonials
- Lender branding (name, photo, company, NMLS)
- Responsive design, teal/navy theme

## How It Works
1. Agent interviews the lender (one question at a time)
2. Agent writes config.json with all answers
3. Agent builds the site (npm run build)
4. Agent deploys to Vercel
5. Agent sends lender the live URL

## Interview Questions
1. What is your name?
2. What is your title? (default: Mortgage Loan Officer)
3. Upload your headshot photo
4. What is your company name?
5. Upload your company logo
6. What is your NMLS number?
7. What state are you licensed in?
8. What is your phone number?
9. What is your email?
10. Hero headline? (default: "Helping you afford your dream home.")
11. Current rates? (defaults provided if they don't know)
12. Property listings? (up to 6, with images)
13. Client testimonials? (up to 6)
14. Color theme? (default: teal/navy)
15. CTA button text? (default: "Get Your Custom Rate")

## After Interview
- Write all answers to config.json
- Run: cd site && npm run build
- Run: vercel --prod --token $VERCEL_TOKEN --yes
- Send lender the URL

## File Structure
```
mortgage-calculator-skill/
├── SKILL.md              # This file
├── INSTALL.md            # Installation guide
├── CORE_UPDATES.md       # AGENTS.md / TOOLS.md / MEMORY.md additions
├── QC.md                 # Quality control checklist
├── config.json           # Generated from interview
├── site/                 # Next.js project
│   ├── package.json
│   ├── components/       # 5 core components
│   ├── pages/
│   └── public/
└── scripts/
    └── generate-site.py  # Reads config.json, replaces placeholders
```

## Core Components
1. **Calculator** — Amortization formula, monthly payment breakdown
2. **Rates Display** — Current rate cards by loan type
3. **Property Listings** — Up to 6 properties with images
4. **Testimonials** — Up to 6 client quotes
5. **Lender Profile** — Name, photo, company, NMLS, contact

## Defaults
| Field | Default Value |
|-------|---------------|
| Title | Mortgage Loan Officer |
| Hero headline | Helping you afford your dream home. |
| Color theme | Teal/Navy |
| CTA button | Get Your Custom Rate |
| Rates (if unknown) | 30yr fixed: 6.875%, 15yr fixed: 6.125%, ARM 5/1: 6.250% |
