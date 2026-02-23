<div align="center">

<img src="https://img.shields.io/badge/Status-MVP%20Mockup-c5a059?style=for-the-badge&labelColor=080810" />
<img src="https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20Recharts-6390f5?style=for-the-badge&labelColor=080810" />
<img src="https://img.shields.io/badge/Localisation-Dakar%2C%20Sénégal-22d3a0?style=for-the-badge&labelColor=080810" />

# ◈ Al Maktoum Research

**Laboratoire d'Intelligence Économique & Technologique**

*Dakar, Sénégal · Fondé 2026*

</div>

---

## À Propos

**Al Maktoum Research (AMR)** est un laboratoire indépendant d'intelligence économique et technologique. Notre mission est de construire un *cerveau économique agentique* capable d'analyser les marchés financiers mondiaux, de détecter les dynamiques macro-systémiques, et de produire des indicateurs propriétaires à forte valeur analytique.

AMR opère sur deux niveaux :

| Couche | Vocation | Accès |
|--------|----------|-------|
| **AMR Core** | R&D, analyse approfondie, apprentissage statistique, paper trading | 🔒 Privé |
| **AMR Public** | Think Tank émergent, indicateurs synthétiques, rapports périodiques | 🌐 Public |

---

## ◈ Vision Stratégique

```
Marchés Financiers Globaux
Cycles Technologiques          ──►  Agents IA  ──►  Scoring  ──►  Décision
Commodities Stratégiques                                           Anticipation
Économie Locale (Sénégal)
```

AMR n'est **pas** un bot de trading.  
AMR est un **laboratoire d'intelligence économique agentique**.

---

## ◈ Architecture

```
amr-root/
├── apps/
│   ├── web-public/          # Vitrine institutionnelle (Next.js)
│   └── web-private/         # Dashboard analytique avancé (Next.js)
├── services/
│   ├── gateway/             # FastAPI — Point d'entrée
│   ├── agents/              # Microservices Agents IA
│   │   ├── base_agent.py
│   │   ├── macro/           # Agent Macro
│   │   ├── tech/            # Agent Technologie
│   │   ├── crypto/          # Agent Crypto
│   │   ├── commodities/     # Agent Commodités
│   │   ├── sentiment/       # Agent Sentiment News
│   │   └── local/           # Agent Économie Locale (SN)
│   ├── ingestion/           # Collecteurs de données & WebSockets
│   └── analytics/           # Moteur corrélation & scoring
├── core/
│   ├── database/            # Modèles SQLAlchemy/SQLModel
│   ├── schema/              # Modèles Pydantic
│   └── utils/
└── infra/
    └── docker-compose.yml
```

---

## ◈ Dashboard Mockup (Phase 1)

Ce dépôt contient actuellement le **mockup interactif** du système AMR, construit avec :

- ⚛️ **React + Vite** — Moteur frontend rapide
- 📊 **Recharts** — Graphiques financiers interactifs
- 🎨 **CSS Custom** — Design system premium (pas de dépendance UI tierce)
- 🔤 **Inter + Space Grotesk** — Typographie institutionnelle

### Fonctionnalités du Mockup

**🌐 Vue Publique — Think Tank**
- AMR Global Risk Score™ avec historique graphique
- Tableau marchés temps réel (indices, crypto, commodités, forex)
- Panel d'alertes stratégiques en temps réel
- Accès aux rapports institutionnels PDF

**🔒 Vue Privée — Research Core**
- Grille des 8 agents IA avec scores et statuts
- Intelligence Streams : corrélations Risk Score / Volatilité
- Paper Trading Simulator (valeur, Sharpe, drawdown)
- Journal des signaux avec niveaux de confiance

---

## ◈ Lancer le Projet

```bash
# Cloner le dépôt
git clone https://github.com/tafa1618/Maktoum-Research.git
cd Maktoum-Research/amr-mockup

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

→ Ouvrir **http://localhost:5173** dans le navigateur.

---

## ◈ Roadmap

```
Phase 1 — MVP (3 mois)        [ ██████████░░░░░░░░░░ ]  50% — Mockup ✓
Phase 2 — Intelligence (6 mois)  [ ░░░░░░░░░░░░░░░░░░░░ ]  0%
Phase 3 — Prédiction (12 mois)   [ ░░░░░░░░░░░░░░░░░░░░ ]  0%
```

| Phase | Objectif | Livrables Clés |
|-------|----------|----------------|
| **1 — MVP** | Fondation & Surveillance | Ingestion données, Agents Macro/Tech, Dashboard privé, Vitrine statique |
| **2 — Intelligence** | Système Agentique | Sentiment Agent, Crypto Agent, AMR Global Risk Score, Paper Trading |
| **3 — Prédiction** | Laboratoire Prédictif | Détection anomalies, Indices propriétaires publics, Rapports PDF auto |

---

## ◈ Stack Technique Cible

| Composant | Technologie |
|-----------|-------------|
| Frontend | Next.js, Tailwind CSS, Framer Motion, Recharts |
| Backend | Python, FastAPI, Celery |
| Base de données | PostgreSQL, TimescaleDB |
| Cache / Queuing | Redis |
| Infra | Docker Compose → Kubernetes |
| Agents | Python (microservices découplés) |

---

## ◈ Indicateurs Propriétaires

| Indicateur | Description | Disponibilité |
|------------|-------------|---------------|
| **AMR Global Risk Score™** | Indice synthétique de stabilité marché mondial | Public |
| **AMR Tech Momentum Index™** | Momentum du cycle technologique global | Public |
| **Commodity Pressure Index™** | Pression sur les matières premières stratégiques | Public |
| **AMR Signal Journal** | Journal des décisions agentiques | Privé |

---

<div align="center">

**Al Maktoum Research** · Laboratoire Indépendant · Dakar, Sénégal  
*Intelligence économique. Rigueur analytique. Vision long terme.*

</div>
