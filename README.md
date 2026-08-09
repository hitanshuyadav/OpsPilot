# OpsPilot

> **Your AI Copilot for Cloud & DevOps Troubleshooting**

OpsPilot is a production-quality AI-powered troubleshooting assistant engineered for developers, DevOps engineers, and SREs. It analyzes complex cloud incidents, stack traces, Kubernetes errors, Terraform failures, Docker crashes, Linux system logs, and CI/CD pipeline failures using **Google Gemma through the Google AI API**, producing structured, actionable diagnostic reports.

---

## 🌟 Key Features

- **6 Core DevOps Technology Domains**: Specialized diagnostic rules for **Kubernetes**, **AWS Cloud**, **Docker**, **Terraform**, **Linux**, and **CI/CD**.
- **Powered by Google Gemma AI**: Uses Google's Gemma models via `@google/genai` (configurable via `GEMMA_MODEL`, default `gemma-2-27b-it`).
- **Structured Diagnostic Reports**: Generates clear Incident Summaries, Severity Ratings, Confidence Metrics, Root Cause Analyses, Confirmed Telemetry Evidence, Step-by-Step Investigation Workflows, Recommended Fixes, and Preventative Measures.
- **Terminal-Style Command Blocks with 1-Click Copy**: Displays exact CLI commands with purpose descriptions and single-click copy buttons.
- **Destructive Command Safety Detection**: Automatically identifies potentially destructive actions (`terraform destroy`, `kubectl delete`, `aws ec2 terminate-instances`, `rm -rf`, `docker system prune`) and displays prominent UI safety warnings.
- **Interactive Follow-Up Investigation**: Paste command output back into OpsPilot to refine and deepen the AI diagnosis.
- **1-Click Preset Evaluation**: Includes 6 built-in test incident scenarios to immediately demonstrate diagnostic capabilities.
- **Zero-Trust API Key Architecture**: Secret API keys (`GOOGLE_API_KEY`) remain strictly on the server-side backend API.

---

## 🏗 System Architecture

```
USER
 ↓
OpsPilot Frontend (Next.js React Client)
 ↓
POST /api/analyze
 ↓
OpsPilot Backend API Route
 ↓
Prompt Builder (lib/prompt-builder.ts)
 ↓
Google Gemma API (@google/genai)
 ↓
Response Parser & Sanitizer (lib/response-parser.ts)
 ↓
OpsPilot Frontend (Structured Report UI)
```

For complete technical details and Mermaid architecture diagrams, see [docs/architecture.md](docs/architecture.md).

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **AI Integration**: `@google/genai` (Google Gemma via Google AI Studio API)
- **Deployment Platform**: Vercel Ready

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory:

```env
# Google AI Studio API Key (Required)
GOOGLE_API_KEY=your_google_ai_studio_api_key_here

# Configurable Gemma Model Name (Optional, default: gemma-2-27b-it)
GEMMA_MODEL=gemma-2-27b-it
```

Get a Google AI Studio API key at: [https://aistudio.google.com/](https://aistudio.google.com/)

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables in .env.local
cp .env.example .env.local

# 3. Start Next.js development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📦 Production Build & Verification

```bash
# Run production build check
npm run build

# Start production server
npm run start
```

---

## 🔒 Security & Safety Design

- **Server-Side API Key Proxy**: Secrets never leak to the client browser.
- **Destructive Command Warnings**: Visual warnings for commands that destroy infrastructure or terminate services.
- **No Direct System Execution**: OpsPilot recommends commands for manual engineer execution; it never executes commands automatically on your local machine or cloud account.

---

## 🔮 Future Extensibility & AWS Integrations

OpsPilot is architected with modular stubs (`lib/integrations/`) for future live infrastructure integrations:

- **AWS CloudWatch**: Automated log stream fetching (`lib/integrations/cloudwatch.ts`).
- **AWS EventBridge**: Webhook triggers on EC2/ECS/EKS state changes (`lib/integrations/eventbridge.ts`).
- **AWS EC2**: Live telemetry & security group validation (`lib/integrations/ec2.ts`).

---

## 📄 License

MIT License. Built for the Google Gemma AI Developer Workshop.
