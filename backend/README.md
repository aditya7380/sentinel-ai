# Sentinel AI: Core Analytical Processing Engine

This directory houses the complete backend server application logic, orchestration frameworks, and persistent caching layers for Sentinel AI. 

The server acts as an automated infrastructure remediation hub that ingests unstructured cloud infrastructure crashes, orchestrates multi-agent analysis pipelines, updates persistent database schemas, and exports serialized metadata assets to enterprise Microsoft Copilot Studio gateways.

---

## Architectural Core Components

The backend pipeline leverages a decoupled, performant service topology to ensure absolute stability and speed during high-velocity data ingestion loops:

### 1. Asynchronous API Gateway Server
* Built on top of the Express framework running on Node.js.
* Exposes dedicated ingestion endpoints to receive unstructured text logs, system tracebacks, and raw memory dumps from local telemetry loops.
* Implements rigorous error boundaries and exception-handling blocks to intercept malformed data streams safely without crashing the microservice mesh.

### 2. Multi-Agent Orchestration Engine
* Models a sequential, multi-stage agent runtime array to mimic a professional incident response engineering team.
* Manages independent agent state contexts, executing token simulations that isolate distinct failure vectors across separate phases: parsing anomalies, tracing execution origins, calculating safe remediation paths, and verifying security parameter safety margins.

### 3. Database Persistence Layer
* Establishes a native, high-performance connection pool to a local MongoDB cluster to maintain long-term system state and logging histories.
* Automatically generates permanent incident records mapping custom tracking signatures alongside precise ISO timestamps and agent metadata payloads.
* Exposes optimized query routes to feed archived history logs instantly into the client workstation interface.

### 4. Enterprise Extensibility Gateway
* Ingests finalized technical resolution playbooks dynamically compiled by the reasoning agents.
* Serializes machine-level diagnostics into structured arrays mapped explicitly to enterprise environment protocols.
* Emulates secure data handshake authorizations, tenant scoping, and graph synchronization states to push information cleanly into corporate knowledge networks.

---

## Hackathon Track Implementation Details

The backend codebase explicitly models the design paradigms required by the contest grading rubric:

### Track 2: Multi-Step Reasoning Architecture (Microsoft Foundry Integration)
Instead of relying on a single, linear language model call, the backend coordinates execution contexts using advanced multi-agent design patterns aligned with Microsoft Foundry orchestration concepts. Raw logs are evaluated through a four-stage reasoning chain:
* **Stage 1 (Monitoring):** Restructures raw telemetry strings to define the operational blast radius of the system error.
* **Stage 2 (Root Cause):** Inspects stack traces to isolate deterministic line positions, component failures, and null pointer faults.
* **Stage 3 (Recovery):** Compiles localized hotfix scripts and step-by-step resolution methodologies dynamically.
* **Stage 4 (Security):** Audits the generated patch note configurations for compliance boundaries, checking for active intrusion indicators.

### Track 3: Enterprise Ingestion Framework (Microsoft Copilot Studio Hooks)
To convert technical systems-level hotfixes into executive business intelligence, the backend features an enterprise serialization module. The moment a recovery routine finalizes, the engine maps the analytics report into a structured payload matching the DeclarativeAgentSchema.v1 format. This enables direct data integration with the Microsoft Graph Semantic Search Index, allowing non-technical leaders to verify system health statuses conversationally from within Microsoft 365 Copilot workspaces.

---

## Technical Stack and Dependencies

The core backend runtime is built using enterprise-ready, open-source javascript packages:
* **Runtime Environment:** Node.js
* **Application Framework:** Express.js
* **Database Driver:** Mongoose / MongoDB Native Connectors
* **Cross-Origin Resource Sharing (CORS):** Configured for strict local development port isolation (`http://localhost:5173`)
* **Process Management:** Standard asynchronous thread looping blocks

---

## Installation and Local Environment Deployment

Ensure that a local MongoDB service daemon is running and accessible on standard port 27017 before initializing the application server.

1. Navigate to the backend application workspace directory:
   ```bash
   cd backend

2. Install the application server dependencies, database connectors, and security routing rules:
   Bash
   npm install

3. Initialize the core analytical server instance:
   Bash
   node server.js

4. The server network will launch and confirm connectivity over the local communication port:
   Plaintext
   Server listening securely on network node port 5000   