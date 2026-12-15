# LLM API Token Pricing & Production FinOps Benchmark (Dec 2026)

Open-source, machine-readable dataset (`pricing-2026-12.json`, `pricing-2026-12.csv`) and zero-dependency Node.js CLI (`estimate.mjs`) comparing real production LLM API token costs, Chain-of-Thought (CoT) / agent loop inflation, Time-to-First-Token (TTFT), and throughput across **16 frontier and open-weight models** (updated **2026-12-15**).

## Quick Start (Zero Dependencies)

```bash
git clone https://github.com/toxicdreamsnederland/llm-api-pricing-finops-2026.git
cd llm-api-pricing-finops-2026
node estimate.mjs --input 1000000 --output 250000 --cot
```

## December 2026 Benchmark Snapshot

| # | Model | Provider | Input / 1M | Output / 1M | CoT / Loop Inflation | TTFT | Speed |
|---:|---|---|---:|---:|---:|---:|---:|
| 1 | **DeepSeek V3.2** | DeepSeek | $0.14 | $0.42 | +78% | 340 ms | 118 t/s |
| 2 | **Llama 4 Scout 109B** | Meta (Hosted Cloud) | $0.15 | $0.50 | +133% | 170 ms | 260 t/s |
| 3 | **GPT-5.2 Mini** | OpenAI | $0.20 | $0.85 | +88% | 225 ms | 182 t/s |
| 4 | **Qwen 3.5 235B** | Alibaba Qwen (Cloud Hosted) | $0.22 | $0.75 | +114% | 280 ms | 142 t/s |
| 5 | **Gemini 4 Argon** | Google DeepMind | $0.25 | $1.00 | +93% | 210 ms | 195 t/s |
| 6 | **Codestral 26.05** | Mistral AI | $0.30 | $0.90 | +100% | 145 ms | 240 t/s |
| 7 | **Llama 4 Maverick 400B** | Meta (Hosted Cloud) | $0.28 | $0.88 | +136% | 195 ms | 215 t/s |
| 8 | **DeepSeek R2** | DeepSeek | $0.45 | $1.85 | +161% | 620 ms | 84 t/s |
| 9 | **Claude Haiku 5.5** | Anthropic | $0.80 | $4.00 | +91% | 240 ms | 168 t/s |
| 10 | **Mistral Large 3** | Mistral AI | $1.80 | $5.40 | +124% | 310 ms | 124 t/s |
| 11 | **GPT-5.2** | OpenAI | $2.25 | $9.50 | +113% | 390 ms | 108 t/s |
| 12 | **Gemini 4 Carbon** | Google DeepMind | $2.00 | $10.00 | +131% | 540 ms | 92 t/s |
| 13 | **Claude Sonnet 5.5** | Anthropic | $3.00 | $15.00 | +136% | 430 ms | 98 t/s |
| 14 | **Grok 4.7 Heavy** | xAI | $3.50 | $16.00 | +161% | 590 ms | 86 t/s |
| 15 | **Claude Opus 5.5** | Anthropic | $5.00 | $25.00 | +175% | 680 ms | 64 t/s |
| 16 | **OpenAI o4-pro** | OpenAI | $8.00 | $32.00 | +241% | 1450 ms | 52 t/s |

## Companion Open Tools & Resources (Built by Toxic Dreams)

- **Interactive FinOps Calculator & Context-Cliff Simulator:** [TokenLedger](https://tokenledger.dynonode.com/) ([Featured Vendor Slots](https://tokenledger.dynonode.com/sponsor-slot.html))
- **AI Developer Stack Comparator (Auth, DB, Queues, Hosting):** [StackVerdict](https://stackverdict.dynonode.com/) ([Vendor Listing](https://stackverdict.dynonode.com/featured-vendor.html))
- **Production Next.js 15 + Supabase Multi-Tenant SaaS Starter:** [SupaLaunch Boilerplate](https://supalaunch.dynonode.com/ai-saas-boilerplate.html)
- **32 Engineering, Automation & AI FinOps Toolkits (Instant ZIP):** [Digital Vault Hub](https://supalaunch.dynonode.com/toolkits.html)
- **Remote Climate-Tech & Clean Energy Engineering Jobs:** [VoltTerra](https://voltterra.dynonode.com/) ([Post a 30-day Job](https://voltterra.dynonode.com/post-job-fast.html))
- **PostgreSQL EXPLAIN & Migration Lock Linter (MCP):** [SQLPulse](https://sqlpulse.dynonode.com/)

## License

- Data (`pricing-2026-12.json`, `pricing-2026-12.csv`): **CC-BY-4.0**
- Code (`estimate.mjs`): **MIT License** — Toxic Dreams (KvK 74716344, Netherlands)
