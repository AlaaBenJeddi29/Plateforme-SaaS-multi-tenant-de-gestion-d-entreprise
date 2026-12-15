<p align="center">
  <img src="docs/banner.svg" width="100%" alt="NovaEntra Frontend banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=6366F1&center=true&vCenter=true&width=760&lines=One+workspace+for+the+whole+business;React+%2B+TypeScript+%2B+Vite;Accessible%2C+real-time+ERP" alt="Typing tagline" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/stack-React%20%2B%20TypeScript%20%2B%20Vite-6366F1?style=flat-square" alt="" />
  <img src="https://img.shields.io/badge/accessibility-WCAG%202.1%20AA-818CF8?style=flat-square" alt="" />
  <img src="https://img.shields.io/badge/status-Active-6366F1?style=flat-square" alt="" />
</p>

## Overview

The frontend of NovaEntra, a multi-tenant ERP for quotes, invoicing, purchases, inventory, treasury and client management. Built with React, TypeScript, Vite and Tailwind CSS, with real-time collaboration, drag-and-drop workflows, AI-assisted tools and accessibility support.

## Highlights

- Sales, purchasing, inventory, treasury and client modules
- Multi-tenant workspaces with role-aware navigation
- Real-time collaboration and drag-and-drop document flows
- AI-assisted helpers built on Google Generative AI
- Accessible components with Radix UI and keyboard navigation
- WCAG 2.1 AA-oriented UX: screen reader support, text-to-speech, high contrast, focus mode and adjustable typography
- Dark mode, responsive layout, PDF export and French/Arabic i18n
- Unit and integration tests with Vitest and Testing Library

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,docker,githubactions,git&theme=dark&perline=8" alt="Tech stack" />
</p>

## Getting started

**Prerequisites:** Node.js 20+ and a running PI-DEV backend.

```bash
npm install
cp .env.example .env
# set VITE_API_URL and VITE_WS_URL
npm run dev
```

The app runs on `http://localhost:5173` by default.

```bash
npm run test:run      # unit and integration tests
npm run lint          # lint
npm run build         # production build
npm run test:coverage # coverage report
```

## Project structure

```text
src/        application code (features, components, hooks, services)
public/     static assets
k8s/        deployment manifests
coverage/   test reports
docs/       banner and project assets
```

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:6366F1,100:0A0A0C&height=110&section=footer" alt="footer" width="100%" />
</p>

<p align="center">
  Built by <a href="https://github.com/AlaaBenJeddi29"><b>Alaa Ben Jeddi</b></a> ·
  <a href="https://github.com/AlaaBenJeddi29?tab=repositories">All repositories</a>
</p>
