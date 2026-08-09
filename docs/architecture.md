# OpsPilot Architecture Documentation

## 1. System Overview

OpsPilot is an AI-powered DevOps and Cloud infrastructure troubleshooting assistant designed to assist engineers in diagnosing incidents, analyzing log telemetry, and determining precise remediation workflows.

```mermaid
graph TD
    A[User / DevOps Engineer] -->|1. Paste Incident & Select Domain| B[OpsPilot React Frontend]
    B -->|2. POST /api/analyze| C[OpsPilot Next.js Backend]
    C -->|3. Read GOOGLE_API_KEY & Build Context| D[Prompt Builder lib/prompt-builder.ts]
    D -->|4. Request Content Generation| E[Google Gemma AI API]
    E -->|5. Raw Gemma Model Response| F[Response Parser lib/response-parser.ts]
    F -->|6. Validated Structured JSON Report| C
    C -->|7. JSON Response| B
    B -->|8. Interactive Diagnostic UI| A
```

---

## 2. Core Architecture Pipeline

1. **User Interaction**:
   - The user selects one of the 6 supported technology domains (**Kubernetes**, **AWS**, **Docker**, **Terraform**, **Linux**, **CI/CD**).
   - The user pastes an incident log, stack trace, error message, or configuration snippet, along with optional environment context.

2. **Frontend Layer (`app/page.tsx`)**:
   - Manages client-side state for domain selection, incident input, loading progress, diagnostic report display, and follow-up interaction history.
   - Dispatches requests to the server API endpoint via `POST /api/analyze`.

3. **Backend API Route (`app/api/analyze/route.ts`)**:
   - Validates input payload and ensures required telemetry is provided.
   - Verifies presence of the server-side `GOOGLE_API_KEY`.
   - Never exposes secret API keys or raw LLM stack traces to the client browser.

4. **Prompt Engineering (`lib/prompt-builder.ts`)**:
   - Constructs a domain-tailored system prompt instructing Gemma to act as OpsPilot.
   - Incorporates target technology domain guidance, telemetry evidence constraints, and safety guidelines for destructive commands.
   - Appends prior conversation history for multi-turn interactive follow-up investigations.

5. **AI Inference (`lib/gemma.ts`)**:
   - Utilizes the official `@google/genai` SDK to execute content generation with Google Gemma (`GEMMA_MODEL`, default `gemma-2-27b-it`).

6. **Response Parsing & Sanitization (`lib/response-parser.ts`)**:
   - Strips markdown formatting and extracts the structured JSON object.
   - Detects potentially destructive shell commands (`terraform destroy`, `kubectl delete`, `aws ec2 terminate-instances`, `rm -rf`, `docker system prune`).
   - Provides graceful fallback object generation if JSON parsing encounters malformed model outputs.

7. **Interactive Follow-Up Diagnosis**:
   - Enables engineers to copy recommended diagnostic commands, execute them in their local or cloud terminal, and paste the output back into OpsPilot to refine the root-cause analysis.

---

## 3. Zero-Trust Security Design

- **Server-Side API Key Storage**: The `GOOGLE_API_KEY` exists exclusively as a server environment variable (`.env.local` or Vercel environment variables). It is never sent to or embedded within client JavaScript bundles.
- **Controlled System Prompts**: All model interactions pass through the backend prompt builder, preventing client-side prompt manipulation or arbitrary model calls.
- **Safety Warnings**: Potentially destructive commands are flagged with prominent UI warning badges to protect production infrastructure.
