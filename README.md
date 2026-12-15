<p align="center">
  <img src="docs/banner.svg" width="100%" alt="NovaEntra — Multi-tenant SaaS ERP platform banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=4338CA&center=true&vCenter=true&width=800&lines=One+platform+to+run+an+entire+business;React+%2B+NestJS+%2B+PostgreSQL+%2B+FastAPI+ML;Multi-tenant+by+design%2C+deployed+on+Kubernetes" alt="Typing tagline" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-Active-4338CA?style=flat-square" alt="status" />
  <img src="https://img.shields.io/badge/architecture-Multi--tenant%20SaaS-6366F1?style=flat-square" alt="multi-tenant" />
  <img src="https://img.shields.io/badge/stack-Full--stack%20%2B%20ML-7C3AED?style=flat-square" alt="full-stack" />
  <img src="https://img.shields.io/badge/CI%2FCD-Jenkins%20%2B%20Docker%20%2B%20Kubernetes-0B7285?style=flat-square" alt="devops" />
</p>

## Overview

**NovaEntra** is a production-grade, multi-tenant SaaS platform for managing an entire business — from quotes and invoices to purchasing, inventory, treasury, collaboration and AI-assisted automation. It is built as three cooperating services: a React + TypeScript frontend, a NestJS + PostgreSQL API, and a FastAPI machine-learning microservice that forecasts purchasing needs.

It is designed around real-world engineering concerns: strict tenant isolation, role-based access, real-time collaboration, accessibility, automated testing, and a containerised delivery pipeline with Jenkins and Kubernetes.

## Architecture

```text
                    ┌─────────────────────────────────────────────┐
                    │   React + TypeScript + Vite (Frontend)      │
                    │   Accessible ERP workspace · WebSocket UI   │
                    └───────────────┬─────────────────────────────┘
                                    │ REST + WebSocket
                    ┌───────────────▼─────────────────────────────┐
                    │   NestJS + TypeScript + PostgreSQL (API)    │
                    │   Auth · RBAC · Tenants · Sales · Purchases │
                    │   Inventory · Treasury · Collaboration      │
                    └───────────────┬─────────────────────────────┘
                                    │ HTTP
                    ┌───────────────▼─────────────────────────────┐
                    │   FastAPI + scikit-learn (ML service)       │
                    │   Purchase-need forecasting & recommendations│
                    └─────────────────────────────────────────────┘
```

All three services ship with Dockerfiles, Kubernetes manifests and Jenkins pipelines, and the ML service also includes a Render deployment blueprint.

## The three services

| Service | Stack | Responsibility | Branch |
| --- | --- | --- | --- |
| **[Frontend](https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise/tree/frontend)** (`frontend` branch) | React, TypeScript, Vite, Tailwind CSS, Radix UI, WebSocket | Multi-tenant ERP workspace: sales, purchasing, inventory, treasury, collaboration, accessibility and AI-assisted tools |
| **[Backend](https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise/tree/backend)** (`backend` branch) | NestJS, TypeScript, PostgreSQL, TypeORM, JWT, Socket.IO | REST + WebSocket API: authentication, RBAC, tenant isolation, business workflows, reporting, PDFs, email, OCR and AI features |
| **[ML service](https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise/tree/machine-learning)** (`machine-learning` branch) | Python, FastAPI, scikit-learn, pandas, SQLAlchemy | Purchase-need forecasting: order quantity, optimal order date, confidence score, trend and seasonality detection, recommendations |

Each service lives on its own branch with a dedicated README and technology-specific setup instructions.

## Highlights

- **Multi-tenant by design** — business-level tenant isolation across the API, with role-aware navigation and granular permissions in the UI
- **End-to-end business workflows** — quotes, invoices, sales orders, delivery notes, recurring invoices, suppliers, purchase orders, goods receipts and three-way matching
- **Inventory & treasury** — warehouse management, stock movements, product tracking, accounts, payments, transfers and reporting
- **Real-time collaboration** — WebSocket messaging with typing indicators, threaded conversations, notifications and a Kanban board with drag-and-drop
- **AI-assisted tools** — OCR document extraction, AI email drafting, AI three-way matching, supplier scoring, automatic subtask generation and ML purchasing forecasts
- **Accessible frontend** — WCAG 2.1 AA-oriented components with Radix UI, keyboard navigation, screen-reader support, text-to-speech, high contrast and focus mode
- **Internationalisation** — French and Arabic support, dark mode, responsive layouts and PDF export
- **Production-ready delivery** — Docker, Jenkins CI/CD pipelines, Kubernetes manifests (deployments, services, config maps, secrets, HPA, PVC) and Render deployment configs

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,nestjs,nodejs,postgres,python,fastapi,scikitlearn,docker,kubernetes,jenkins,git,githubactions&theme=dark&perline=8" alt="Tech stack" />
</p>

## Repository layout

```text
main               this overview README (docs/banner.svg)
frontend           React + TypeScript frontend
backend            NestJS + PostgreSQL API
machine-learning   FastAPI + scikit-learn ML service
```

## Getting started

Each service runs independently from its own branch. Start the backend, then the ML service, then the frontend.

### Backend — `backend` branch

**Prerequisites:** Node.js 20+, PostgreSQL, configured `.env`.

```bash
npm install
cp .env.example .env
# configure DB_* and JWT secrets
npm run migration:run
npm run start:dev          # http://localhost:3001
```

### Frontend — `frontend` branch

**Prerequisites:** Node.js 20+ and a running backend.

```bash
npm install
cp .env.example .env
# set VITE_API_URL and VITE_WS_URL
npm run dev                # http://localhost:5173
```

### ML service — `machine-learning` branch

**Prerequisites:** Python 3.11+.

```bash
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --port 8001 --reload
```

## Testing & quality

```bash
# Backend branch — Jest unit and e2e tests
npm test && npm run test:e2e

# Frontend branch — Vitest + Testing Library
npm run test:run && npm run lint

# Machine-learning branch — pytest
pytest
```

Quality is supported by SonarQube configuration (`sonar-project.properties`), linting, type checks and coverage reports across all three services.

## Deployment

- **Docker** — each service has its own `Dockerfile`
- **Kubernetes** — `k8s/` manifests per service with deployments, services, config maps, secrets, HPAs and persistent storage
- **Jenkins** — CI and CD pipelines (`Jenkinsfile.ci`, `Jenkinsfile.cd`)
- **Render** — `render.yaml` blueprints included

## Contact

<p align="center">
  <b>Alaa Ben Jeddi</b><br/>
  <a href="https://github.com/AlaaBenJeddi29">github.com/AlaaBenJeddi29</a>
</p>

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4338CA,50:6366F1,100:0A0A0C&height=110&section=footer" alt="footer" width="100%" />
</p>

<p align="center">
  Built by <a href="https://github.com/AlaaBenJeddi29"><b>Alaa Ben Jeddi</b></a> ·
  <a href="https://github.com/AlaaBenJeddi29?tab=repositories">All repositories</a>
</p>
