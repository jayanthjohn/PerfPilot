# PerfPilot

An open-source portfolio project for turning performance test results into evidence-backed answers.

## Phase 1: Foundation

This phase provides a Next.js 14 setup screen, a FastAPI liveness route, and a private Postgres service in Docker Compose. Uploads, parsing, AI, and charting are intentionally not implemented yet.

## Phase 1 screenshots

![PerfPilot setup screen on desktop](docs/screenshots/phase-1-desktop.png)

[View the mobile layout](docs/screenshots/phase-1-mobile.png).

## Cloud validation

The production build and TypeScript check passed from a fresh source archive. The Python 3.11 API test and live `/health` request passed. Chromium rendered the desktop and mobile layouts with no horizontal overflow or page errors.

The Compose file was checked for valid YAML and service wiring. Docker was not available on the validation machine, so container startup and Postgres readiness still need an end-to-end Docker run.

## Quick start

Requirements: Docker Engine or Docker Desktop with Docker Compose v2, and internet access for the first build.

```sh
docker compose up --build
```

- UI: http://localhost:3000
- API health: http://localhost:8000/health
- API docs: http://localhost:8000/docs

No API keys are required. Defaults are for local development only. To change ports or database settings, copy `.env.example` to `.env` before starting. Postgres has no host port; the web and API ports bind to loopback. Stop with `docker compose down`. To erase the local database volume, use `docker compose down -v` only if you intend to delete its data.

## Layout

- `frontend/app`: Next.js App Router and Phase 1 foundation screen
- `backend/app`: FastAPI HTTP entry point
- `backend/tests`: API smoke test
- `config`: future SLA/anomaly settings
- `samples`: reserved for synthetic test result fixtures
- `docs/screenshots`: Phase 1 screenshots and future workflow captures
- `scripts`: reserved for seed and demo utilities

## Local checks

```sh
cd backend
python3.11 -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
python -m pytest -q
```

```sh
cd frontend
npm ci
npm run typecheck
npm run build
```

## Design decisions

- Keep the metric engine independent of the language model; later answers will use computed evidence.
- Keep uploads and run state behind the API, not in the web frontend or as public database endpoints.
- The API health route reports liveness, not storage readiness. Compose separately checks Postgres before starting the API.
- **Local development only.** The scaffold keeps the requested Next.js 14 baseline; the production dependency audit reports high and critical advisories on this version. Do not expose the service publicly. Upgrade to a [supported, patched Next.js release](https://nextjs.org/support-policy) and repeat the audit before deployment.
- Phase 1 includes only the web/API bootstrap dependencies. Parsers, providers, visualization and evaluation libraries are introduced in their designated phases.

## Roadmap

1. Setup (this release)
2. Parsing, metrics and Postgres persistence
3. Tool-backed streaming chat
4. Interactive dashboard
5. Anomalies and regression comparison
6. Mock chaos simulation and AI evaluation
7. Portfolio documentation and MIT licence
8. Synthetic demo data
9. Final QA and GitHub Actions
10. Deployment guide
