# Mortgage Calculator Skill — Quality Control Checklist

Run this checklist after every build and before every deploy. Do not skip steps.

---

## Phase 1: config.json Validation

- [ ] `config.json` exists at the repo root
- [ ] File passes `python3 -m json.tool config.json` with no errors
- [ ] `lenderName` is populated (not empty, not placeholder text)
- [ ] `lenderTitle` is populated
- [ ] `headshotUrl` is a valid URL or path
- [ ] `companyName` is populated
- [ ] `companyLogoUrl` is a valid URL or path
- [ ] `nmlsNumber` is populated and is numeric
- [ ] `licensedState` is populated
- [ ] `phone` is populated
- [ ] `email` is populated and contains `@`
- [ ] `heroHeadline` is populated
- [ ] `rates` object exists with at least one rate entry
- [ ] `testimonials` array has 1-6 entries, each with `name` and `quote`
- [ ] `listings` array has 0-6 entries, each with `address` and `imageUrl`
- [ ] `colorTheme` is populated
- [ ] `ctaButtonText` is populated

---

## Phase 2: Build Verification

- [ ] `cd site && npm run build` completes with exit code 0
- [ ] No TypeScript/ESLint errors in the build output
- [ ] Build output includes all expected pages
- [ ] No missing module warnings

---

## Phase 3: Component Rendering

Open the local preview (`npm run dev`) or check the built output and verify:

- [ ] **Calculator** — Input fields render, entering values produces a monthly payment
- [ ] **Rates Display** — Rate cards show current rates by loan type
- [ ] **Property Listings** — Up to 6 property cards render with images
- [ ] **Testimonials** — Client quotes render with names
- [ ] **Lender Profile** — Name, photo, company, NMLS, and contact info all visible

---

## Phase 4: Lender Data Accuracy

Verify the deployed or previewed site shows:

- [ ] Correct lender name in the header/profile section
- [ ] Correct NMLS number in the footer or profile section
- [ ] Correct company name in the header/profile section
- [ ] Headshot photo loads (not a broken image placeholder)
- [ ] Company logo loads
- [ ] Phone number matches config
- [ ] Email matches config

---

## Phase 5: Calculator Accuracy

Test the calculator with known values:

**Test case 1:**
- Loan amount: $400,000
- Interest rate: 6.875%
- Term: 30 years
- Expected monthly payment: ~$2,625.42 (principal + interest only)

**Test case 2:**
- Loan amount: $250,000
- Interest rate: 6.125%
- Term: 15 years
- Expected monthly payment: ~$2,129.53 (principal + interest only)

**Test case 3:**
- Loan amount: $0
- Expected result: No crash, graceful error or $0.00

- [ ] Test case 1 produces expected result (within $5 tolerance)
- [ ] Test case 2 produces expected result (within $5 tolerance)
- [ ] Test case 3 does not crash the page
- [ ] Down payment field subtracts correctly from loan amount
- [ ] Changing term length updates the monthly payment
- [ ] Changing interest rate updates the monthly payment

---

## Phase 6: Deploy Verification

After `vercel --prod` returns a URL:

- [ ] URL loads in a browser without authentication prompts
- [ ] Page loads in under 5 seconds
- [ ] No 404 errors for images, styles, or scripts
- [ ] No console errors in browser dev tools (F12 > Console)
- [ ] Site is responsive — check at 375px (mobile), 768px (tablet), 1440px (desktop)
- [ ] CTA button is visible and clickable
- [ ] All links and navigation work

---

## Summary

All 6 phases must pass before the URL is sent to the lender. If any item fails, fix it and re-run from that phase. Do not deploy until Phase 2 is clean. Do not send the URL until Phase 6 is clean.
