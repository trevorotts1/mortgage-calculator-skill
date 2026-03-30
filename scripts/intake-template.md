# Mortgage Calculator Skill — Intake Script

Follow this script step by step when interviewing a lender. Ask each question, record the answer, and fill in the JSON at the end.

---

## Lender Information

**Q1. What is the lender/company name?**
- This appears in the header, footer, and page title.
- No default. Required.

**Q2. What is the tagline or slogan?**
- Appears under the company name in the hero section.
- Default: "Making homeownership possible"

**Q3. What is the logo URL or file path?**
- Accept a URL (https://...) or a local file path (/path/to/logo.png).
- If a local file path is provided, upload it to GHL media library first and use the CDN URL.
- Default: none (site will show company name as text)

**Q4. What is the hero background image URL or file path?**
- Accept a URL or local file path. Upload local files to GHL first.
- Default: a free stock home image placeholder

**Q5. What is the primary brand color?**
- Hex code for buttons, links, and accents.
- Default: #1a73e8

**Q6. What is the secondary brand color?**
- Hex code for secondary elements.
- Default: #34a853

**Q7. What phone number should appear on the site?**
- Displayed in header and contact section.
- No default. Required.

**Q8. What email address should appear on the site?**
- Displayed in header and contact section.
- No default. Required.

**Q9. What is the office address?**
- Displayed in the footer and contact section.
- Default: none (omit from site if not provided)

**Q10. What is the NMLS number?**
- Required for compliance. Displayed in footer.
- No default. Required.

**Q11. What is the state license number?**
- Displayed in footer.
- Default: none (omit if not provided)

---

## Calculator Settings

**Q12. What is the default loan amount?**
- Pre-filled in the calculator.
- Default: 350000

**Q13. What is the minimum loan amount allowed?**
- Default: 50000

**Q14. What is the maximum loan amount allowed?**
- Default: 2000000

**Q15. What is the default interest rate?**
- Pre-filled in the calculator.
- Default: 6.5

**Q16. What is the default loan term in years?**
- Pre-filled in the calculator.
- Default: 30

**Q17. What loan term options should be available?**
- Comma-separated list of years.
- Default: 15, 20, 30

**Q18. What is the default down payment percentage?**
- Pre-filled in the calculator.
- Default: 20

**Q19. What is the default annual property tax?**
- Pre-filled in the calculator.
- Default: 4000

**Q20. What is the default annual homeowner's insurance?**
- Pre-filled in the calculator.
- Default: 1500

**Q21. What is the default monthly HOA fee?**
- Pre-filled in the calculator.
- Default: 0

**Q22. What is the default PMI percentage?**
- Applied when down payment is below 20%.
- Default: 0.5

---

## SEO Settings

**Q23. What is the page title?**
- Shown in browser tab and search results.
- Default: "{Lender Name} — Mortgage Calculator"

**Q24. What is the meta description?**
- Shown in search results. Max 160 characters.
- Default: "Calculate your monthly mortgage payment with {Lender Name}. Free, easy-to-use mortgage calculator with real-time rates."

**Q25. What city/area does this lender serve?**
- Used in SEO copy throughout the site.
- Default: "your area"

---

## Property Listings (Repeatable — up to 6)

For each property listing, collect the following. Repeat up to 6 times. If the lender has no listings, skip this section.

### Property [N]

**Q26.[N] Property title**
- Example: "Charming 3BR Colonial in Bethesda"
- Required if adding a listing.

**Q27.[N] Property price**
- Example: 485000

**Q28.[N] Property address**
- Example: "123 Oak Street, Bethesda, MD 20814"

**Q29.[N] Bedrooms**
- Example: 3

**Q30.[N] Bathrooms**
- Example: 2.5

**Q31.[N] Square footage**
- Example: 2200

**Q32.[N] Property image URL or file path**
- Accept a URL or local file path. Upload local files to GHL first.
- Required if adding a listing.

**Q33.[N] Property description**
- Brief 1-2 sentence description.
- Default: none

**Q34.[N] Listing URL**
- Link to the full listing (Zillow, MLS, etc.).
- Default: none

---

## Testimonials (Repeatable — up to 6)

For each testimonial, collect the following. Repeat up to 6 times. If the lender has no testimonials, skip this section.

### Testimonial [N]

**Q35.[N] Client name**
- Example: "James and Maria T."
- Required if adding a testimonial.

**Q36.[N] Testimonial quote**
- The client's words.
- Required if adding a testimonial.

**Q37.[N] Star rating (1-5)**
- Default: 5

**Q38.[N] Client photo URL or file path**
- Accept a URL or local file path. Upload local files to GHL first.
- Default: none (show initials avatar)

**Q39.[N] Loan type**
- Example: "Conventional", "FHA", "VA", "Jumbo"
- Default: none

---

## After the Interview

Once all questions are answered, do the following:

### Step 1: Write the answers JSON

Save all answers to a JSON file at `/tmp/mortgage-calculator-skill/answers.json` using this structure:

```json
{
  "lender_name": "",
  "tagline": "",
  "logo_url": "",
  "hero_image_url": "",
  "primary_color": "#1a73e8",
  "secondary_color": "#34a853",
  "phone": "",
  "email": "",
  "address": "",
  "nmls_number": "",
  "state_license": "",
  "default_loan_amount": 350000,
  "min_loan_amount": 50000,
  "max_loan_amount": 2000000,
  "default_interest_rate": 6.5,
  "default_loan_term": 30,
  "loan_term_options": [15, 20, 30],
  "default_down_payment_pct": 20,
  "default_property_tax": 4000,
  "default_insurance": 1500,
  "default_hoa": 0,
  "default_pmi_pct": 0.5,
  "page_title": "",
  "meta_description": "",
  "service_area": "your area",
  "properties": [],
  "testimonials": []
}
```

For properties, use this shape:
```json
{
  "title": "",
  "price": 0,
  "address": "",
  "bedrooms": 0,
  "bathrooms": 0,
  "sqft": 0,
  "image_url": "",
  "description": "",
  "listing_url": ""
}
```

For testimonials, use this shape:
```json
{
  "name": "",
  "quote": "",
  "rating": 5,
  "photo_url": "",
  "loan_type": ""
}
```

### Step 2: Generate config.json

Run the config generator:

```
python3 /tmp/mortgage-calculator-skill/scripts/generate-config.py /tmp/mortgage-calculator-skill/answers.json
```

Confirm it prints "Config generated successfully."

### Step 3: Build and deploy

Run the build and deploy script:

```
bash /tmp/mortgage-calculator-skill/scripts/build-and-deploy.sh
```

Confirm it prints the deployment URL at the end.

### Step 4: Report back

Tell the lender:
- Their site is live at [DEPLOYMENT_URL]
- The calculator is fully functional
- Provide a brief summary of settings used
