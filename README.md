# NSBT Assistant

A public-facing chatbot for Nduom School of Business and Technology. The app uses a local, source-backed NSBT knowledge database and a deterministic retrieval layer so answers cite sources and avoid guessing.

## What It Does

- Answers questions about NSBT overview, programmes, admissions, fees, academic calendar, contacts, governance, and news.
- Shows the source records used for each answer.
- Refuses to answer private student-record questions.
- Flags time-sensitive areas such as fees, deadlines, calendars, and requirements for direct NSBT confirmation.
- Runs as a Vite + React static app, suitable for Vercel.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Build:

```powershell
npm.cmd run build
```

## Knowledge Database

The local database lives in `src/data/nsbtKnowledge.ts`.

Each record has:

- category
- title
- summary
- details
- source title and URL
- confidence level
- last checked date
- retrieval keywords

Add new official NSBT records there whenever admissions pages, fee schedules, calendars, brochures, or policy documents are verified.

## Deployment

This folder is ready for GitHub and Vercel after dependencies install successfully.

```powershell
git init
npm.cmd install
npm.cmd run build
git add .
git commit -m "Build NSBT Assistant"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

On Vercel:

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

## Next Upgrade

The current version is deterministic and source-bound. A later API version can add an LLM endpoint that receives only retrieved NSBT records as context, preserving the same guardrails.
