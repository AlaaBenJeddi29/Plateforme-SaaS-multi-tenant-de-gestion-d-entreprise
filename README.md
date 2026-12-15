<p align="center">
  <img src="docs/banner.svg" width="100%" alt="NovaEntra Backend animated banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=818CF8&center=true&vCenter=true&width=760&lines=Enterprise+ERP%2C+one+API;NestJS+%2B+PostgreSQL;Multi-tenant+by+design" alt="Typing tagline" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-API-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/TypeORM-ORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white" alt="TypeORM" />
  <img src="https://img.shields.io/badge/Socket.IO-realtime-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO" />
</p>

<p align="center">
  <img src="docs/stats.svg" width="100%" alt="Backend highlights: multi-tenant, JWT and RBAC, REST and WebSocket, 5 AI features" />
</p>

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Overview

> **NovaEntra Backend** is the API behind the ERP platform: **NestJS and PostgreSQL** with authentication, tenant isolation, business workflows, reporting and AI-assisted features.

Designed to be containerised and shipped with **Docker, Jenkins and Kubernetes**.

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Highlights

| | Capability | What it brings |
| :---: | --- | --- |
| 🔐 | **Security** | JWT authentication, RBAC and business-level tenant isolation |
| 📄 | **Sales flow** | Quotes, invoices, sales orders, delivery notes and recurring invoices |
| 🚚 | **Purchasing flow** | Suppliers, purchase orders, goods receipts and three-way matching |
| 📦 | **Inventory** | Stock movements, warehouse management and product tracking |
| 💰 | **Treasury & reporting** | Payments, reports and scheduled jobs |
| 🧑‍💼 | **Portals** | Client and supplier portals with secure token-based access |
| 🤖 | **AI features** | OCR extraction, AI email generation, AI three-way matching, supplier scoring and subtask generation |
| 🔔 | **Real-time** | WebSocket updates, notifications and email templates |
| 🚀 | **Deployment** | Docker, Jenkins pipelines and Kubernetes manifests included |

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nestjs,ts,nodejs,postgres,docker,kubernetes,jenkins,git&theme=dark&perline=8" alt="Tech stack" />
</p>

## Getting started

**Prerequisites:** Node.js 20+, PostgreSQL and a configured `.env` file.

```bash
npm install
cp .env.example .env
# configure DB_* and JWT secrets
npm run migration:run
npm run start:dev
```

The API listens on `http://localhost:3001` by default.

| Command | Purpose |
| --- | --- |
| `npm run start:dev` | Start the API in watch mode |
| `npm run migration:run` | Apply TypeORM migrations |
| `npm test` | Unit tests |
| `npm run test:e2e` | End-to-end tests |
| `npm run lint` | Lint the codebase |
| `npm run build` | Production build |

## Project structure

```text
src/         modules, controllers, services and entities
migrations/  TypeORM migrations
test/        unit and e2e tests
k8s/         deployment manifests
docs/        animated banner, stats, dividers and assets
```

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4338CA,100:0A0A0C&height=110&section=footer" alt="footer" width="100%" />
</p>

<p align="center">
  Built by <a href="https://github.com/AlaaBenJeddi29"><b>Alaa Ben Jeddi</b></a> ·
  <a href="https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise">Project overview</a> ·
  <a href="https://github.com/AlaaBenJeddi29?tab=repositories">All repositories</a>
</p>
