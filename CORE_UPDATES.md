# Core File Updates — Mortgage Calculator Skill

After installing this skill, add the following entries to your workspace files. Do NOT paste full docs into these files. Keep entries lean and reference the skill path.

---

## AGENTS.md Addition

Append at the end of the file:

```markdown
## Mortgage Calculator Skill

**Location:** `~/Downloads/mortgage-calculator-skill/`

**Workflow:**
1. Interview the lender one question at a time (see SKILL.md for the 15 questions)
2. Write all answers to `config.json` at the repo root
3. Run `cd site && npm run build` — must pass with zero errors
4. Run `vercel --prod --token $VERCEL_TOKEN --yes`
5. Send the lender the live URL

**Rules:**
- Always confirm Vercel token is set before starting an interview
- Never skip the build step — deploy only after a clean build
- Use defaults from SKILL.md if the lender does not know an answer
- QC every deploy with the checklist in `QC.md`
```

---

## TOOLS.md Addition

Append at the end of the file:

```markdown
## Mortgage Calculator Skill

**Repo:** `~/Downloads/mortgage-calculator-skill/`
**Build:** `cd site && npm run build`
**Deploy:** `vercel --prod --token $VERCEL_TOKEN --yes`
**Config:** `config.json` at repo root (generated from lender interview)
**Script:** `python3 scripts/generate-site.py` (reads config.json, populates template)
**Vercel Token:** stored as `VERCEL_TOKEN` env var
```

---

## MEMORY.md Addition

Append at the end of the file:

```markdown
## Mortgage Calculator Skill
- Installed: [DATE]
- Repo: ~/Downloads/mortgage-calculator-skill/
- Purpose: Personalized mortgage calculator websites for lenders/loan officers
- Deploy target: Vercel (production)
- Key env var: VERCEL_TOKEN
- Full docs: SKILL.md, INSTALL.md, QC.md in the repo root
```
