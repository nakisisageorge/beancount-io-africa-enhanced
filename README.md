<p align="center">
  <a href="https://github.com/nakisisageorge/beancount-io-africa-enhanced">
    <img width="88" src="https://beancount.io/img/favicon.png" alt="Beancount.io Africa Enhanced logo">
  </a>
</p>

<h1 align="center">Beancount.io Africa Enhanced</h1>

<p align="center">
  <strong>Your money in plain text, forever — now built for Africa.</strong>
  <br>
  Beautiful reports, a phone app, a terminal CLI, and AI agents with African financial intelligence.
</p>

<p align="center">
  <sub>No lock-in. No database you can't read. Your ledger is a <code>.bean</code> file you own, diff, and back up with Git.</sub>
</p>

<p align="center">
  <a href="https://github.com/nakisisageorge/beancount-io-africa-enhanced"><img src="https://img.shields.io/github/stars/nakisisageorge/beancount-io-africa-enhanced?style=flat-square&logo=github&label=Star" alt="Star on GitHub"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT license"></a>
  <a href="https://pypi.org/project/beancount-io/"><img src="https://img.shields.io/pypi/v/beancount-io?style=flat-square&label=bea%20cli" alt="beancount-io on PyPI"></a>
  <a href="https://github.com/nakisisageorge/beancount-io-africa-enhanced/actions"><img src="https://img.shields.io/github/actions/workflow/status/nakisisageorge/beancount-io-africa-enhanced/ci.yml?style=flat-square" alt="CI Status"></a>
  <a href="https://nakisisageorge.github.io/beancount-io-africa-enhanced/architecture/"><img src="https://img.shields.io/badge/Architecture-Interactive-4F46E5?style=flat-square&logo=reactflow&logoColor=white" alt="Interactive Architecture"></a>
</p>

<p align="center">
  <a href="https://nakisisageorge.github.io/beancount-io-africa-enhanced/architecture/">
    <img src="./docs/images/architecture-overview.png" alt="Beancount Africa Architecture Overview" width="80%">
  </a>
</p>

<p align="center">
  <sub>Plain-text ledger in, reports you can explore out — with African mobile money, currencies, and languages built in.</sub>
</p>

---

## 🌍 African Enhancements

This fork adds comprehensive African financial ecosystem support to the excellent Beancount.io platform:

### 💳 Mobile Money Providers (18+ across 30+ countries)
| Provider | Countries | Currency | Type |
|----------|-----------|----------|------|
| **M-Pesa** | Kenya, Tanzania | KES, TZS | Mobile |
| **MTN MoMo** | Uganda, Ghana, Rwanda, Ivory Coast, etc. | UGX, GHS, RWF, XOF | Mobile |
| **Airtel Money** | Tanzania, Kenya, Nigeria, Uganda, etc. | TZS, KES, NGN, UGX | Mobile |
| **Orange Money** | Senegal, Ivory Coast, Mali, etc. | XOF | Mobile |
| **Wave** | Senegal, Ivory Coast | XOF | Mobile |
| **EcoCash** | Zimbabwe | ZWL | Mobile |
| **Paga** | Nigeria | NGN | Mobile |
| **OPay** | Nigeria, Egypt | NGN, EGP | Mobile |
| **Flutterwave** | Nigeria, Ghana, Kenya, South Africa, etc. | NGN, GHS, KES, ZAR | API |
| **Chipper Cash** | Nigeria, Ghana, Uganda, Rwanda, etc. | NGN, GHS, UGX, RWF | Mobile |
| **WorldRemit** | Global remittance to Africa | USD, Local | API |
| **Paystack** | Nigeria, Ghana, South Africa | NGN, GHS, ZAR | API |
| **Vodacom M-Pesa** | Tanzania, DRC, Mozambique, Lesotho | TZS, CDF, MZN, LSL | Mobile |
| **Tigo Pesa** | Tanzania, Senegal | TZS, XOF | Mobile |
| **Halopesa** | Senegal | XOF | Mobile |
| **EazzyPay** | Nigeria | NGN | Mobile |
| **M-Pawa** | Kenya | KES | Mobile |
| **MoKash** | Nigeria | NGN | Mobile |

### 💰 African Currencies (23 with CFA franc euro-peg)
- **West Africa (CFA BCEAO - XOF)**: Benin, Burkina Faso, Ivory Coast, Guinea-Bissau, Mali, Niger, Senegal, Togo
- **Central Africa (CFA BEAC - XAF)**: Cameroon, Central African Republic, Chad, Republic of Congo, Equatorial Guinea, Gabon
- **East Africa**: KES (Kenya), TZS (Tanzania), UGX (Uganda), RWF (Rwanda), ETB (Ethiopia)
- **Southern Africa**: ZAR (South Africa), ZMW (Zambia), MWK (Malawi), BWP (Botswana), NAD (Namibia), MUR (Mauritius), SCR (Seychelles)
- **West Africa (Non-CFA)**: NGN (Nigeria), GHS (Ghana), XOF (shared), GMD (Gambia), GNF (Guinea), LRD (Liberia), SLE (Sierra Leone)
- **North Africa**: EGP (Egypt), MAD (Morocco), TND (Tunisia), DZD (Algeria), LYD (Libya)
- **Other**: AOA (Angola), CDF (DRC), MZN (Mozambique), ZWL (Zimbabwe), STN (São Tomé), KMF (Comoros)

### 🗣️ African Languages (7 + RTL support)
- **Swahili (sw)** — Kenya, Tanzania, Uganda, Rwanda, DRC
- **Luganda (lg)** — Uganda
- **Amharic (am)** — Ethiopia
- **Hausa (ha)** — Nigeria, Niger, Ghana
- **Yoruba (yo)** — Nigeria, Benin, Togo
- **Zulu (zu)** — South Africa
- **Xhosa (xh)** — South Africa
- **RTL Support** — Arabic script languages (Hausa Ajami, Arabic Africa)

---

## 🏗️ Architecture

This project follows the Beancount.io monorepo structure with African enhancements:

```
beancount-io-africa-enhanced/
├── mobile/                    # React Native + Expo app (iOS/Android)
│   ├── src/translations/      # 13+ languages including 7 African
│   └── src/common/currency-util.ts  # African currency symbols & formatting
├── dashboard/                 # React + TypeScript web dashboard
├── cli/                       # Python CLI (`bea`) with AI skills
├── backend-cluster/
│   ├── backend-v2/            # GraphQL/REST/MCP API Gateway (TypeScript)
│   │   ├── src/features/ai-agent/tools/
│   │   │   ├── african-tools/         # African MCP tools
│   │   │   ├── architecture-visualization/  # React Flow viz
│   │   │   └── benchmark-tools/       # Regression detection
│   │   └── ...
│   └── ledger/                # Rust Beancount engine
├── skills/                    # 17+ Beancount AI skills
├── deploy/                    # Docker, Bex, self-hosting
└── docs/
    ├── architecture/          # Interactive React Flow visualization
    ├── adrs/                  # Architecture Decision Records
    └── skills/                # Skill documentation
```

### 🎯 Key Architectural Improvements

| Area | Original | Enhanced |
|------|----------|----------|
| **AI/MCP** | Basic MCP server | 5 transports + African tools (currency, mobile money, benchmark, architecture viz) |
| **Mobile** | 6 languages | 13 languages (7 African added) |
| **Currencies** | ISO 4217 | 23 African currencies with CFA euro-peg |
| **Mobile Money** | None | 18+ providers with transaction limits |
| **Benchmarking** | None | SQLite-based regression detection (5% threshold, 7 categories) |
| **Architecture Viz** | None | Interactive React Flow (7 views, 30+ nodes) |
| **CI/CD** | Basic | Security scanning (TruffleHog, Semgrep, OSV, CycloneDX SBOM, License check) |
| **Documentation** | Basic | DESIGN_DOCUMENT, PORTFOLIO_CASE_STUDY, BEFORE_AFTER, Interactive Tree |

---

## 🤖 AI Agent Integration (MCP)

The enhanced MCP server exposes African financial tools to AI agents:

```json
{
  "tools": [
    "africanCurrency",      // Lookup 23 African currencies
    "africanMobileMoney",   // Lookup 18+ mobile money providers
    "architectureVisualization", // Generate React Flow diagrams
    "benchmarkRegression",  // Detect performance regressions
    "runBqlQuery",          // Query ledger with BQL
    "listLedgerFiles",      // List ledger files
    "readLedgerFiles",      // Read ledger contents
    "addLedgerEntries",     // Add transactions
    ... // 20+ more tools
  ]
}
```

### African MCP Tools

**African Currency Lookup**
```typescript
africanCurrency({ currency: "NGN" })
// Returns: { currency: "NGN", country: "Nigeria", symbol: "₦", name: "Naira", ... }
```

**African Mobile Money Lookup**
```typescript
africanMobileMoney({ provider: "M-Pesa" })
// Returns: { provider: "M-Pesa", country: "Kenya", currency: "KES", apiUrl: "...", limits: {...} }
```

**Architecture Visualization**
```typescript
architectureVisualization({ diagramType: "component", detailLevel: "detailed", exportFormat: "png" })
// Returns: { visualizationUrl, diagram: { nodes, edges, ... } }
```

**Benchmark Regression Detection**
```typescript
benchmarkRegression({ operation: "query", metric: "duration", period: "lastWeek", threshold: 0.05 })
// Returns: { regression: false, current: 145, historical: 140, delta: 0.036, significant: false }
```

---

## 🚀 Quick Start

### Web Demo
Visit the live demo at [beancount.io](https://beancount.io) (original) or explore the [architecture visualization](https://nakisisageorge.github.io/beancount-io-africa-enhanced/architecture/).

### Mobile App
```bash
cd mobile
yarn install
yarn start
# Scan QR with Expo Go or run on simulator
```

### CLI (`bea`)
```bash
# macOS
brew install bex-co/tap/bea

# Or with uv (Python 3.12+)
uv tool install beancount-io
```

### Self-Host with Docker
```bash
cd deploy/docker
cp .env.example .env
# Edit .env with your configuration
docker compose up -d
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Architecture Visualization](https://nakisisageorge.github.io/beancount-io-africa-enhanced/architecture/) | Interactive React Flow diagrams (7 views) |
| [DESIGN_DOCUMENT.md](./backend-cluster/backend-v2/docs/DESIGN_DOCUMENT.md) | Technical architecture & design decisions |
| [PORTFOLIO_CASE_STUDY.md](./backend-cluster/backend-v2/docs/PORTFOLIO_CASE_STUDY.md) | Impact metrics & lessons learned |
| [BEFORE_AFTER.md](./backend-cluster/backend-v2/docs/BEFORE_AFTER.md) | Detailed before/after comparison |
| [API Documentation](./backend-cluster/backend-v2/docs/api-parity.md) | REST/GraphQL/MCP API parity |
| [ADR Index](./docs/adrs/README.md) | Architecture Decision Records |

---

## 🧪 Testing & Quality

```bash
# Mobile
cd mobile && yarn test:unit && yarn lint && yarn typecheck

# Dashboard
cd dashboard && yarn test && yarn lint && yarn build

# CLI
cd cli && make check-all

# Backend
cd backend-cluster/backend-v2 && yarn test && yarn lint
```

### CI/CD Pipeline
- ✅ **Unit/Integration Tests** — All packages
- ✅ **Type Checking** — TypeScript (strict), Python (mypy), Rust (clippy)
- ✅ **Linting** — Biome, Ruff, Clippy
- ✅ **Security Scanning** — TruffleHog (secrets), Semgrep (SAST), OSV (vulns)
- ✅ **SBOM Generation** — CycloneDX for all packages
- ✅ **License Compliance** — Automated license checking
- ✅ **Dependency Review** — High-severity vulnerability blocking
- ✅ **Benchmark Regression** — 5% threshold with historical comparison

---

## 🔐 Security

- **Secret Scanning** — TruffleHog on every push
- **SAST** — Semgrep with security rulesets
- **Dependency Scanning** — OSV + GitHub Dependency Review
- **SBOM** — CycloneDX for supply chain transparency
- **License Compliance** — GPL/AGPL blocking, approved license list
- **No Hardcoded Secrets** — All credentials via environment variables

---

## 📊 Benchmark Regression Detection

The platform includes automated benchmark regression detection:

- **Storage**: SQLite database with historical metrics
- **Categories**: Query, Import, Sync, Ledger Load (7 total)
- **Metrics**: Duration, Memory, CPU, Throughput
- **Threshold**: 5% degradation triggers alert
- **Statistical Significance**: p-value calculation
- **MCP Tool**: `benchmarkRegression` for AI agents

---

## 🎨 Architecture Visualization

Interactive React Flow diagrams covering:

1. **System Overview** — Full stack from mobile to database
2. **Mobile App** — React Native screens, components, hooks, offline
3. **Backend Services** — API Gateway, Auth, Ledger, AI, Plaid, Mobile Money
4. **Data Flow** — User input → validation → processing → storage → reports
5. **AI & MCP Layer** — MCP server, tools, skills, LLM integration
6. **African Features** — Mobile money, currencies, languages, compliance
7. **Deployment** — GitHub Actions → Docker → Production

[View Interactive Architecture →](https://nakisisageorge.github.io/beancount-io-africa-enhanced/architecture/)

---

## 🛠️ Development

### Prerequisites
- Node.js 22+ (mobile, dashboard, backend)
- Python 3.12+ (CLI)
- Rust 1.75+ (Ledger engine)
- Go 1.22+ (Backend services)
- Docker & Docker Compose

### Monorepo Structure
Each package is independent — work inside one package directory:
```bash
cd mobile        # yarn commands
cd dashboard     # yarn commands (Corepack + Yarn 4)
cd cli           # uv / make commands
cd backend-cluster/backend-v2  # yarn commands
```

### Running Tests
```bash
# All packages have their own test commands
cd mobile && yarn test:unit
cd dashboard && yarn test
cd cli && make check-all
cd backend-cluster/backend-v2 && yarn test
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

---

## 📜 License

MIT License — see [LICENSE](./LICENSE) for details.

---

## 🙏 Attribution

This project is an enhanced fork of [Beancount.io](https://github.com/bex-co/beancount-io) by **bex-co**, adding:

- African mobile money provider integrations
- African currency support (23 currencies)
- African language translations (7 languages)
- MCP server enhancements (African tools, architecture viz, benchmarks)
- Comprehensive security scanning pipeline
- Interactive architecture visualization
- Enhanced documentation suite

**Original Authors**: bex-co team  
**Enhancements**: George Nakisisa / GICT Africa Technologies  
**License**: MIT (same as upstream)

---

## 📫 Contact & Links

- **Author**: George Nakisisa
- **Company**: GICT Africa Technologies
- **Website**: [gictafrica.com](https://gictafrica.com)
- **GitHub**: [nakisisageorge](https://github.com/nakisisageorge)
- **Email**: nakisisageorge@gmail.com
- **Location**: Kampala, Uganda 🇺🇬

---

<p align="center">
  <strong>Built for Africa. Built for the world.</strong>
</p>