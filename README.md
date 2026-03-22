# 🌸 Completion Bar

A Pinterest-aesthetic personal wellness & productivity app. Track your tasks, water intake, food, sleep, stress, energy, and daily reflections — all in one beautiful dashboard.

## Features

- ✅ **To-Do Checklist** — Today / Week / Month / Year views
- 💧 **Water Intake** — Tap-to-fill drop tracker with goal bar
- 🍽 **Food Journal** — Log meals with calories, protein & carbs
- 🌙 **Wellness Log** — Sleep quality, stress & energy sliders
- 🪞 **Daily Reflection** — Track what uplifts, drains, and your expenses
- 😊 **Mood Picker** — Log your daily mood
- 📊 **Completion Bar** — Live progress ring across all your habits
- 💾 **Persistent** — All data saved to localStorage

---

## Getting Started Locally

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org))
- npm (comes with Node)

### Run locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/completion-bar.git
cd completion-bar

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deploy to GitHub

### Step 1 — Create a GitHub repo

1. Go to [github.com](https://github.com) → click **New repository**
2. Name it `completion-bar`
3. Set it to **Public** (required for free Vercel hosting)
4. Do NOT initialize with README (we already have one)
5. Click **Create repository**

### Step 2 — Push your code

Open your terminal in the project folder and run:

```bash
git init
git add .
git commit -m "✨ initial commit — completion bar app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/completion-bar.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Deploy to Vercel

### Option A — One-click via Vercel dashboard (recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click **Add New → Project**
3. Find and select your `completion-bar` repository
4. Vercel auto-detects Vite — no config needed
5. Click **Deploy**
6. Your app is live at `https://completion-bar-YOUR_USERNAME.vercel.app` 🎉

### Option B — Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts — link to your Vercel account
# First deploy goes to a preview URL
# To deploy to production:
vercel --prod
```

---

## Auto-deploy on every push

Once connected to Vercel, every `git push` to `main` automatically redeploys your app. Just:

```bash
git add .
git commit -m "your update message"
git push
```

---

## Project Structure

```
completion-bar/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Background.jsx     # Animated orbs + botanical SVGs + grain
│   │   ├── BottomNav.jsx      # Fixed bottom navigation bar
│   │   ├── Header.jsx         # Masthead, MoodPicker, CompletionCard, QuoteCard
│   │   ├── HomeTab.jsx        # Home dashboard
│   │   ├── TasksTab.jsx       # To-do list with period filters
│   │   ├── HealthTab.jsx      # Water + Food + Sleep/Stress/Energy
│   │   ├── AnalysisTab.jsx    # Uplift / Drain / Expense tracker
│   │   └── UI.jsx             # Shared primitives (Card, Input, Button…)
│   ├── hooks/
│   │   ├── useStore.js        # All state + localStorage persistence
│   │   └── useToast.jsx       # Toast notification context
│   ├── App.jsx                # Root component + tab routing
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles + CSS variables
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── .gitignore
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| localStorage | Data persistence |
| CSS variables | Theming & design tokens |
| Vercel | Hosting & deployment |

---

## Customisation Tips

- **Change colours** — Edit the CSS variables in `src/index.css` (`:root` block)
- **Add quotes** — Edit the `QUOTES` array in `src/components/Header.jsx`
- **Change water goal** — Search for `8` in `useStore.js` and `HealthTab.jsx`
- **Add a new tab** — Create a new component in `components/`, add it to `BottomNav.jsx` and `App.jsx`

---

Made with 🌸 by Aanal
