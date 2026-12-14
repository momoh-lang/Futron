# FUTRON

**THE FUTURE. ALL IN ONE.**

FUTRON is a multilingual, responsive workspace concept bringing AI, development, creativity, learning, marketplace, and automation into one product experience.

## Current status

This repository contains the first frontend foundation:
- React + TypeScript + Vite
- Arabic-first RTL and English LTR interface
- Dark and light themes
- Responsive landing page and workspace preview
- Free-tier presentation
- No third-party ads

**Important:** This is an early frontend preview. Authentication, live AI models, agents, payments, cloud storage, marketplace transactions, and other backend services are not connected or active yet. The workspace prompt is a visual interaction preview only.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy on Cloudflare Pages

Build command: `npm run build`  
Output directory: `dist`

Connect this GitHub repository to Cloudflare Pages and select the Vite preset. The frontend can use the free Pages tier subject to Cloudflare's current limits. AI APIs and payment services may have separate costs.

## Project principles

- Never expose API secrets in browser code.
- Ask for confirmation before paid or irreversible actions.
- Clearly disclose usage limits and costs.
- Keep the free tier useful and avoid third-party advertising.
- Do not represent demo features as production integrations.
