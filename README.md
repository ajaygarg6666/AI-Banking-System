<div align="center">

# 🏦 LedgerX

### Enterprise Treasury, Spend Management & AI Risk Engine

*High-concurrency corporate expense infrastructure built for real-time budget enforcement, zero-sum double-entry ledger integrity, and AI-powered fraud & natural-language analytics.*

<p>
  <img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-6.2-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Redis-BullMQ-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis & BullMQ" />
  <img src="https://img.shields.io/badge/Google_Gemini-AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <a href="https://ai-bankingsystem-jwfapmq6d-ajays-projects-14675b47.vercel.app/">
    <img src="https://img.shields.io/badge/Vercel-Live_Demo-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Live Demo" />
  </a>
</p>

[Live Demo (Vercel)](https://ai-bankingsystem-jwfapmq6d-ajays-projects-14675b47.vercel.app/) • [Architecture](#-system-architecture) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start)

</div>

---

## 📌 Overview

**LedgerX** is a full-stack B2B financial infrastructure platform modeled after modern corporate treasury systems. Rather than a simple CRUD application, it is an **event-driven transaction processing engine** engineered to eliminate double-spend race conditions, enforce hierarchical department budgets in real time, and surface anomalous spend through statistical and LLM-driven analytics.

### ✨ Key Capabilities

| Capability | Description |
| :--- | :--- |
| 🏢 **Multi-Tenant Organizations** | Tenant-isolated organizations and departments with configurable monthly spend caps and role-based access control (`Employee`, `Finance Manager`, `Org Admin`, `System Admin`). |
| ⚡ **Real-Time Budget Enforcement** | Evaluates `currentMonthSpend + requestedAmount <= budgetLimit` inside pessimistic row-level locks before funds settle. |
| 📒 **Immutable Double-Entry Ledger** | Append-only credit/debit ledger entries guaranteeing zero-sum consistency, auditability, and compensating reversal entries. |
| 🛡️ **Idempotency & Concurrency** | Redis-backed idempotency middleware prevents duplicate charges on retries; ordered `SELECT ... FOR UPDATE` locks eliminate deadlocks under `Serializable` isolation. |
| 🤖 **Hybrid AI Fraud & NLP** | Z-Score statistical outlier detection (`> 3σ`), Redis sliding-window velocity checks, and Google Gemini + LangChain natural-language financial querying. |
| 📊 **Live System Telemetry** | Real-time infrastructure dashboard tracking BullMQ queue latency, worker throughput, and database health. |

---

## 🏗 System Architecture

LedgerX decouples transaction ingestion from settlement using an asynchronous **BullMQ + Redis** pipeline, keeping API latency low during traffic spikes while preserving strict ACID guarantees in **PostgreSQL**.

```mermaid
flowchart TB
    Client["Next.js 14 App Router<br/>(TailwindCSS • shadcn/ui • Recharts • GSAP)"]

    subgraph API["API & Security Layer (Express + TypeScript)"]
        Auth["JWT & Google OAuth (Passport)"]
        Idem["Redis Idempotency Middleware"]
        NLP["AI Query Engine (LangChain + Gemini)"]
    end

    subgraph Queue["Async Processing (Redis + BullMQ)"]
        Q["Transaction Queue"]
        W["Transaction Worker"]
        V["Velocity Sliding Window"]
    end

    subgraph Data["Persistence & Ledger (PostgreSQL + Prisma)"]
        Lock["Ordered Row Locking<br/>(SELECT ... FOR UPDATE)"]
        Budget["Department Budget Check"]
        Ledger["Double-Entry Ledger<br/>(Debit / Credit)"]
    end

    subgraph Risk["AI Risk & Telemetry"]
        Z["Z-Score Anomaly Detector"]
        Rev["Compensating Reversal Engine"]
    end

    Client -->|HTTPS / REST + WS| Auth
    Auth --> Idem
    Auth --> NLP
    Idem -->|Cache Hit| Client
    Idem -->|New Request| Q
    Q --> W
    W --> Lock
    Lock --> Budget
    Budget -->|Approved| Ledger
    Budget -->|Exceeded| Client
    W --> V
    Ledger --> Z
    NLP -->|Cached Queries| Queue
    NLP -->|Read Analytics| Ledger
```

---

## 🛠 Tech Stack

<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>Technologies</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Frontend</strong></td>
      <td>Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), Recharts, Framer Motion, GSAP, Zod, React Hook Form</td>
    </tr>
    <tr>
      <td><strong>Backend API</strong></td>
      <td>Node.js, Express, TypeScript, Zod, Passport (JWT &amp; Google OAuth 2.0), Helmet, CORS</td>
    </tr>
    <tr>
      <td><strong>Database &amp; ORM</strong></td>
      <td>PostgreSQL, Prisma ORM 6, PL/pgSQL functions, Serializable transactions &amp; pessimistic row-level locking</td>
    </tr>
    <tr>
      <td><strong>Queue &amp; Caching</strong></td>
      <td>Redis (ioredis), BullMQ job queues, Redis idempotency keys, sliding-window rate &amp; velocity checks</td>
    </tr>
    <tr>
      <td><strong>AI &amp; Analytics</strong></td>
      <td>Google Gemini AI, LangChain (<code>@langchain/google-genai</code>, <code>@langchain/openai</code>), Z-Score statistical anomaly detection</td>
    </tr>
    <tr>
      <td><strong>DevOps &amp; Testing</strong></td>
      <td>Docker &amp; Docker Compose, GitHub Actions CI, Vercel (Frontend), Vitest, Supertest, k6 Load Testing</td>
    </tr>
  </tbody>
</table>

---

## ⚡ Engineering Highlights & Performance

- **Zero Double-Spend Under Load**: Tested with **k6** (`load_test.js`) at **500+ concurrent requests/sec** with zero ledger inconsistencies.
- **Sub-50ms Queue Drain**: Asynchronous BullMQ workers absorb traffic bursts without blocking HTTP ingestion.
- **Sub-10ms Budget Checks**: Composite indexing on `departmentId` and `timestamp` keeps monthly spend aggregation fast.
- **Audit-Compliant Reversals**: Instead of mutating historical rows, reversals append compensating debit/credit entries linked via `parentId`.

---

## 📂 Project Structure

```text
LedgerX/
├── backend/
│   ├── prisma/                  # Prisma schema, migrations & demo seed
│   └── src/
│       ├── ai/                  # Z-Score anomaly model & LangChain/Gemini NLP parser
│       ├── config/              # Passport auth, Redis & environment configuration
│       ├── controllers/         # Accounts, transactions, analytics & admin handlers
│       ├── middleware/          # Redis idempotency, auth guards & rate limiting
│       ├── queues/              # BullMQ transaction queue setup
│       ├── routes/              # REST API route definitions
│       └── workers/             # Core budget enforcement & row-locking worker
├── frontend/
│   ├── app/                     # Next.js 14 App Router pages (Dashboard, NLP, Admin)
│   ├── components/              # shadcn/ui primitives & real-time system widgets
│   ├── hooks/                   # Transaction status & UI hooks
│   └── vercel.json              # Vercel deployment configuration
├── .github/workflows/           # CI build & test pipeline
├── docker-compose.yml           # Local PostgreSQL, Redis & service orchestration
└── load_test.js                 # k6 concurrency & spike test script
```

---

## 🚀 Quick Start

### 1. Start Infrastructure (PostgreSQL & Redis)

```bash
docker-compose up -d
```

### 2. Configure Environment & Migrate Database

```bash
cp .env.example .env
cd backend
cp .env.example .env
pnpm install
npx prisma migrate deploy
npx tsx prisma/seed.ts
```

### 3. Run Backend, Worker & Frontend

```bash
# Terminal 1 — Backend API
cd backend && pnpm run dev

# Terminal 2 — BullMQ Transaction Worker
cd backend && pnpm run worker

# Terminal 3 — Next.js Frontend
cd frontend && cp .env.example .env.local && pnpm install && pnpm run dev
```

Open **`http://localhost:3000`** to access the dashboard, test real-time department budget rejections, explore AI natural-language spend queries, and inspect live queue telemetry.

---

## 🧪 Testing

```bash
# Backend unit & integration tests
cd backend && pnpm test

# Frontend component & page tests
cd frontend && pnpm test

# k6 load test
k6 run load_test.js
```
