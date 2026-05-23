# Sentinel AI: Autonomous Multi-Agent Cloud Reliability Platform

### Microsoft Agents League Contest — AI Skills Fest 2026
* **Tracks:** Track 2 (Reasoning Agents) & Track 3 (Enterprise Agents)
* **Category:** Top Student Award Entry

---

## The Core Problem

When production systems crash, the engineering team hits a wall. Whether it is a database deadlock in MongoDB Atlas or a Linux kernel panic, standard monitoring tools only tell you *that* something broke. They leave engineers drowning in thousands of lines of chaotic logs trying to figure out *why* it happened and *how* to fix it before users notice.

We built Sentinel AI to handle this entire headache automatically. It takes messy, raw error dumps, passes them through a smart chain of four specialized agents to isolate the issue, tests a local fix, and pushes a clean summary directly into the Microsoft 365 Copilot environment so team leads can stay updated without reading a line of code.

---

## How it Works (Track Implementation)

Instead of throwing a massive error log into a single prompt and hoping for a clean answer, we split the heavy lifting across three specific contest targets.

### 1. Track 2: Advanced Reasoning Context (Microsoft Foundry Concepts)
We built a four-stage agent chain where each model handles one specific job, passing its findings down to the next agent in line:
* **The Monitoring Agent:** Reads the raw log file, strips out the background noise, and finds the exact boundaries of the crash.
* **The Root Cause Agent:** Digs into the stack trace to pull out the exact file names and line numbers causing the failure (like finding an explicit null-pointer inside `gatewayAuthService.js`).
* **The Recovery Agent:** Uses the diagnosis to write a step-by-step hotfix playbook and compile localized shell cleanup scripts.
* **The Security Agent:** Reviews the generated script to make sure it is completely safe to run and won't introduce security vulnerabilities or network leaks.

### 2. Track 3: Bringing Tech Data to the Business (Copilot Studio)
Fixing the code is only half the battle; management needs to know the system is secure. The second our local remediation script finishes running, our background engine formats the entire report into a standard `DeclarativeAgentSchema.v1` file. 

This file hooks directly into Copilot Studio to index the event metadata into the Microsoft Graph Semantic Search Index. This means non-technical managers can open Microsoft Teams or Word and simply type: *"Did our servers crash today and how did we fix it?"* Copilot reads our index and explains the technical fix in plain English.

### 3. Track 1: Smooth UI Performance (GitHub Copilot)
To keep the dashboard responsive while logs stream in real time, we used GitHub Copilot to help optimize our React state hooks and asynchronous backend queries. This kept our front-end running at 60fps without browser lag, even during heavy database operations.

---

## The Tech Stack

* **Frontend:** React, Tailwind CSS, Framer Motion (for smooth layout transitions)
* **Icons:** Lucide React
* **Backend Engine:** Node.js, Express API
* **Database:** MongoDB (for storing our persistent incident history and audit logs)
* **Integrations:** Microsoft Foundry Orchestration Logic & Copilot Studio Schema Gateways

---

## Running the Live Demo Case

Our primary test case uses a combined system failure to show off the full pipeline:
1. **The Ingest:** A heavy, multi-layered error traceback (containing a MongoDB deadlock and an application error) is entered into the input field.
2. **The Chain:** Clicking "Initiate Autonomous Fix" fires up the agent loops. You can watch each agent block shift from an active processing state to a green verified checkmark as it finishes its task.
3. **The Script Execution:** Running the automated playbook opens up the console terminal, streaming the hotfix commands line-by-line right on the screen.
4. **The Enterprise Handshake:** The exact millisecond the terminal finishes, the Copilot Studio Hub container drops down, shows a live "Graph Syncing" status, and locks a green "Deployed" badge to prove the index is updated.

---

## Local Installation and Setup

Make sure you have Node.js and a local instance of MongoDB running on your machine.

### 1. Spin up the Backend Server
```bash
cd backend
npm install
node server.js

2. Run the Frontend Workstation
cd ../frontend
npm install
npm run dev

3. Open the Dashboard
Open your browser and head to http://localhost:5173 to test the live automation controls.