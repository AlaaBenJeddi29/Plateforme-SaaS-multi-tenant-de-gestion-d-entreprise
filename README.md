<p align="center">
  <img src="docs/banner.svg" width="100%" alt="NovaEntra ML animated banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=A78BFA&center=true&vCenter=true&width=760&lines=Predict+what+to+buy+next;FastAPI+%2B+scikit-learn;Trends%2C+seasonality%2C+confidence" alt="Typing tagline" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-REST-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/scikit--learn-ML-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="scikit-learn" />
  <img src="https://img.shields.io/badge/Docker-ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

<p align="center">
  <img src="docs/stats.svg" width="100%" alt="ML highlights: confidence score, batch predictions, trend and seasonality, FastAPI REST" />
</p>

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Overview

> **NovaEntra ML** is a machine-learning microservice that forecasts future purchasing needs from order history.

It predicts **order quantity** and the **best order date**, returns a **confidence score**, detects **trend and seasonality**, and produces recommendations with urgency levels — exposed as a documented **FastAPI REST service**.

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Highlights

| | Capability | What it brings |
| :---: | --- | --- |
| 📈 | **Demand prediction** | Order-quantity and optimal-order-date forecasting |
| 🎯 | **Confidence score** | 0 to 100% confidence for every prediction |
| 🔍 | **Signal detection** | Trend and seasonality analysis |
| ⏰ | **Actionable output** | Urgency-aware purchasing recommendations |
| 📦 | **Batch predictions** | Forecast multiple products in one request |
| 🐳 | **Deployment ready** | Docker image, Kubernetes manifests and Render blueprint |
| 🧪 | **Tested** | Unit tests with pytest |

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

## Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,fastapi,docker,kubernetes,git,githubactions&theme=dark&perline=8" alt="Tech stack" />
</p>

## Getting started

**Prerequisites:** Python 3.11+ and a trained model bundle.

```bash
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --port 8001 --reload
```

| Command | Purpose |
| --- | --- |
| `uvicorn app.main:app --port 8001 --reload` | Start the API on port 8001 |
| `pytest` | Run unit tests |

## Project structure

```text
app/          FastAPI application and ML pipelines
tests/        unit tests
k8s/          deployment manifests
docs/         animated banner, stats, dividers and assets
render.yaml   deployment blueprint
```

<p align="center">
  <img src="docs/divider.svg" width="100%" alt="" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:7C3AED,100:0A0A0C&height=110&section=footer" alt="footer" width="100%" />
</p>

<p align="center">
  Built by <a href="https://github.com/AlaaBenJeddi29"><b>Alaa Ben Jeddi</b></a> ·
  <a href="https://github.com/AlaaBenJeddi29/Plateforme-SaaS-multi-tenant-de-gestion-d-entreprise">Project overview</a> ·
  <a href="https://github.com/AlaaBenJeddi29?tab=repositories">All repositories</a>
</p>
