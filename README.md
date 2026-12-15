<p align="center">
  <img src="docs/banner.svg" width="100%" alt="NovaEntra Frontend animated banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=818CF8&center=true&vCenter=true&width=760&lines=One+workspace+for+the+whole+business;React+%2B+TypeScript+%2B+Vite;Accessible%2C+real-time+ERP" alt="Typing tagline" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-6366F1?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-fast-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="docs/stats.svg" width="100%" alt="Frontend highlights: 5 ERP modules, WCAG 2.1 AA, live collaboration, Vitest tested" />
</p>

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Overview

> **NovaEntra Frontend** is the interface layer of a multi-tenant ERP for quotes, invoicing, purchases, inventory, treasury and client management.

Built with **React, TypeScript, Vite and Tailwind CSS**, it pairs real-time collaboration and drag-and-drop document flows with AI-assisted tools and a strong accessibility layer.

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Highlights

| | Capability | What it brings |
| :---: | --- | --- |
| 🧩 | **Business modules** | Sales, purchasing, inventory, treasury and client management |
| 🏢 | **Multi-tenant workspaces** | Role-aware navigation per tenant |
| ⚡ | **Real-time collaboration** | Live updates and drag-and-drop document workflows |
| 🤖 | **AI-assisted helpers** | Built on Google Generative AI |
| ♿ | **Accessible by default** | Radix UI components, keyboard navigation and screen reader support |
| 🎯 | **WCAG 2.1 AA-oriented UX** | Text-to-speech, high contrast, focus mode and adjustable typography |
| 🌍 | **Polish & localization** | Dark mode, responsive layout, PDF export and French/Arabic i18n |
| 🧪 | **Tested** | Unit and integration tests with Vitest and Testing Library |

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,docker,githubactions,git&theme=dark&perline=8" alt="Tech stack" />
</p>

## Getting started

**Prerequisites:** Node.js 20+ and a running NovaEntra backend.

```bash
npm install
cp .env.example .env
# set VITE_API_URL and VITE_WS_URL
npm run dev
```

The app runs on `http://localhost:5173` by default.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run test:run` | Unit and integration tests |
| `npm run test:coverage` | Coverage report |
| `npm run lint` | Lint the codebase |
| `npm run build` | Production build |

## Project structure

```text
src/        application code (features, components, hooks, services)
public/     static assets
k8s/        deployment manifests
coverage/   test reports
docs/       animated banner, stats, dividers and assets
```

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:6366F1,100:0A0A0C&height=110&section=footer" alt="footer" width="100%" />
</p>

<p align="center">
  Built by <a href="https://github.com/AlaaBenJeddi29"><b>Alaa Ben Jeddi</b></a> ·
  <a href="https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise">Project overview</a> ·
  <a href="https://github.com/AlaaBenJeddi29?tab=repositories">All repositories</a>
</p>
