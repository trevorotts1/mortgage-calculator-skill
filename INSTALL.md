# Mortgage Calculator Skill — Installation Guide

## Prerequisites

Before installing, make sure you have:

1. **Node.js** v18 or higher (`node -v` to check)
2. **npm** v9 or higher (`npm -v` to check)
3. **Git** installed (`git --version` to check)
4. **Vercel CLI** installed globally
5. **A Vercel account** with a deployment token

---

## Step 1: Install the Vercel CLI

```bash
npm install -g vercel
```

Verify it works:

```bash
vercel --version
```

---

## Step 2: Get Your Vercel Token

1. Go to https://vercel.com/account/tokens
2. Click **Create Token**
3. Name it something like `mortgage-calc-deploy`
4. Copy the token value
5. Save it as an environment variable:

```bash
# Add to your shell profile (~/.zshrc or ~/.bashrc)
export VERCEL_TOKEN="your-token-here"

# Reload your shell
source ~/.zshrc
```

---

## Step 3: Clone the Repository

```bash
cd ~/Downloads
git clone https://github.com/trevorotts1/mortgage-calculator-skill.git
cd mortgage-calculator-skill
```

---

## Step 4: Install Dependencies

```bash
cd site
npm install
```

This installs all Next.js dependencies and any packages the calculator needs.

---

## Step 5: Verify the Build

Run a test build to make sure everything compiles:

```bash
npm run build
```

You should see a successful build output with no errors. If there are errors, check that Node.js is v18+ and all dependencies installed correctly.

---

## Step 6: Link Your Vercel Project

From inside the `site/` directory:

```bash
vercel link
```

Follow the prompts:
- Select your Vercel account/team
- Link to an existing project or create a new one
- Confirm the settings

This creates a `.vercel/` folder with the project configuration.

---

## Step 7: Set Up the GitHub Repo (Optional)

If you want version control and automatic deploys:

```bash
cd ..
git init
git remote add origin https://github.com/YOUR_USERNAME/mortgage-calculator-skill.git
git add .
git commit -m "Initial commit"
git push -u origin main
```

Then in Vercel dashboard:
1. Go to your project settings
2. Connect to your GitHub repo
3. Enable automatic deploys on push

---

## Step 8: Test a Full Build + Deploy

Run the full pipeline manually to confirm everything works:

```bash
# From the repo root
cd site
npm run build
vercel --prod --token $VERCEL_TOKEN --yes
```

You should get a live URL back. Open it in a browser and verify the site loads.

---

## Step 9: Verify config.json Structure

The `generate-site.py` script reads `config.json` at the repo root. Make sure the sample config is valid:

```bash
cd ..
python3 scripts/generate-site.py
```

If you see no errors, the script ran successfully and the site template is ready.

---

## Troubleshooting

### `vercel` command not found
Make sure you installed it globally: `npm install -g vercel`

### Build fails with memory errors
Increase Node memory: `export NODE_OPTIONS="--max-old-space-size=4096"` then retry.

### Vercel token rejected
Regenerate the token at https://vercel.com/account/tokens and update your env var.

### config.json validation errors
Run `python3 -m json.tool config.json` to check for syntax issues.

---

## After Installation

Read `CORE_UPDATES.md` for the AGENTS.md / TOOLS.md / MEMORY.md additions to wire this skill into your OpenClaw workspace.
