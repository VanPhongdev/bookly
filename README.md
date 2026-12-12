# Bookly — AI-Powered Service Booking Platform

Bookly is a full-stack service booking platform that connects customers with independent service providers.

## Core Features

- Authentication and role-based authorization
- Service and provider management
- Dynamic scheduling and availability
- Booking concurrency control
- Online and offline payments
- AI-powered approval workflows
- Administration and reporting

## Tech Stack

**Frontend:** Next.js, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod.

**Backend:** NestJS, TypeScript, Prisma, PostgreSQL, Redis, BullMQ.

**Infrastructure:** Docker, Docker Compose, GitHub Actions, Nginx.

## Architecture

Modular Monolith with Background Worker.

## Repository Structure

```text
bookly/
├── apps/
├── packages/
├── infrastructure/
├── docs/
└── .github/
```

## Prerequisites

- Node.js 22.19.0
- pnpm 10.34.10
- Git
- Docker and Docker Compose

## Getting Started

```bash
pnpm install
```

## Development Roadmap

- [x] M0 — Requirements & System Design
- [ ] M1 — Project Initialization
- [ ] M2 — Authentication & Authorization
- [ ] M3 — Provider & Service Management
- [ ] M4 — Scheduling & Availability
- [ ] M5 — Booking Engine & Concurrency
- [ ] M6 — Frontend Development
- [ ] M7 — Admin & Offline Payment
- [ ] M8 — Testing & Optimization
- [ ] M9 — Deployment & Documentation
- [ ] P1 — Online Payment Integration
- [ ] A1 — AI Decision Engine

## Project Status

Under development.
