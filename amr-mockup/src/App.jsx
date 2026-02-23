import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const riskHistory = [
  { t: 'Jan', v: 52, vol: 18 }, { t: 'Fév', v: 58, vol: 22 }, { t: 'Mar', v: 71, vol: 34 },
  { t: 'Avr', v: 63, vol: 28 }, { t: 'Mai', v: 55, vol: 20 }, { t: 'Jun', v: 60, vol: 25 },
  { t: 'Jul', v: 64, vol: 29 },
];
const portfolio = [
  { t: 'Jan', v: 100000 }, { t: 'Fév', v: 108500 }, { t: 'Mar', v: 104200 },
  { t: 'Avr', v: 119800 }, { t: 'Mai', v: 132000 }, { t: 'Jun', v: 128400 }, { t: 'Jul', v: 142700 },
];
const volumes = [
  { t: 'L', v: 40 }, { t: 'M', v: 70 }, { t: 'Me', v: 55 }, { t: 'J', v: 90 },
  { t: 'V', v: 65 }, { t: 'S', v: 30 }, { t: 'D', v: 20 },
];

const markets = [
  { name: 'S&P 500', val: '5 812.4', chg: '+1.24%', pos: true },
  { name: 'Nasdaq', val: '18 304.2', chg: '+1.89%', pos: true },
  { name: 'BTC/USD', val: '68 240', chg: '-0.42%', pos: false },
  { name: 'Brent', val: '$82.14', chg: '+0.67%', pos: true },
  { name: 'Or (XAU)', val: '$2 421', chg: '+0.31%', pos: true },
  { name: 'EUR/USD', val: '1.0831', chg: '-0.12%', pos: false },
];

const agents = [
  { name: 'Agent Macro', ico: '📡', score: 0.78, status: 'active', change: '+4.2%' },
  { name: 'Agent Technologie', ico: '💻', score: 0.92, status: 'active', change: '+12.5%' },
  { name: 'Agent Commodités', ico: '🛢️', score: 0.45, status: 'warn', change: '-2.1%' },
  { name: 'Agent Crypto', ico: '₿', score: 0.67, status: 'active', change: '+8.9%' },
  { name: 'Agent Sentiment', ico: '📰', score: 0.81, status: 'active', change: '+3.1%' },
  { name: 'Agent Local (SN)', ico: '🇸🇳', score: 0.55, status: 'active', change: '+1.4%' },
  { name: 'Agent Divergence', ico: '⚡', score: 0.70, status: 'active', change: '+5.7%' },
  { name: 'Agent Business', ico: '📊', score: 0.88, status: 'active', change: '+9.2%' },
];

const alerts = [
  { text: "Disruption chaîne d'approvisionnement pétrole détectée", time: "il y a 2h", tag: "Commodités", color: "#f06060", tagBg: "rgba(240,96,96,0.1)" },
  { text: "Révision à la hausse du PIB Sénégal Q2 2026", time: "il y a 5h", tag: "Local", color: "#22d3a0", tagBg: "rgba(34,211,160,0.1)" },
  { text: "Signal de pic de cycle semi-conducteurs", time: "il y a 1j", tag: "Tech", color: "#6390f5", tagBg: "rgba(99,144,245,0.1)" },
  { text: "Divergence prix BTC / sentiment news", time: "il y a 2j", tag: "Crypto", color: "#a78bfa", tagBg: "rgba(167,139,250,0.1)" },
];

const trades = [
  { side: 'buy', asset: 'BTC/USD', qty: '0.15 BTC', pnl: '+$2,140', pos: true },
  { side: 'sell', asset: 'Brent Oil', qty: '2 contrats', pnl: '-$340', pos: false },
  { side: 'buy', asset: 'S&P 500', qty: '3 contrats', pnl: '+$5,280', pos: true },
];

// ─── TOOLTIP CUSTOM ──────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, unit = '' }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <p style={{ color: '#8888a8', marginBottom: 4, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontWeight: 700 }}>{unit}{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</p>
      ))}
    </div>
  );
};

// ─── SPARKLINE ───────────────────────────────────────────────────────────────
const Spark = ({ data, color }) => (
  <ResponsiveContainer width="100%" height={50}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id={`sg-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={color} stopOpacity={0.25} />
          <stop offset="95%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#sg-${color})`} dot={false} />
    </AreaChart>
  </ResponsiveContainer>
);

// ─── PUBLIC DASHBOARD ─────────────────────────────────────────────────────────
const PublicView = () => (
  <>
    {/* KPI STRIP */}
    <div className="kpi-grid">
      <div className="kpi-card gold">
        <div className="kpi-icon gold">🌐</div>
        <div className="kpi-change up">MODÉRÉ</div>
        <div className="kpi-value text-gold">64.2</div>
        <div className="kpi-name">AMR Global Risk Score™</div>
      </div>
      <div className="kpi-card green">
        <div className="kpi-icon green">💻</div>
        <div className="kpi-change up">+8.3%</div>
        <div className="kpi-value text-green">0.87</div>
        <div className="kpi-name">AMR Tech Momentum Index™</div>
      </div>
      <div className="kpi-card red">
        <div className="kpi-icon red">🛢️</div>
        <div className="kpi-change down">-2.1%</div>
        <div className="kpi-value" style={{ color: '#f59e0b' }}>0.45</div>
        <div className="kpi-name">Commodity Pressure Index™</div>
      </div>
      <div className="kpi-card blue">
        <div className="kpi-icon blue">📈</div>
        <div className="kpi-change up">+3.2%</div>
        <div className="kpi-value" style={{ color: '#6390f5' }}>0.72</div>
        <div className="kpi-name">AMR Macro Cycle Score™</div>
      </div>
    </div>

    {/* MAIN CHARTS ROW */}
    <div className="grid-2-1" style={{ marginBottom: 14 }}>
      {/* RISK SCORE CHART */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <span>📊</span> Évolution du Risk Score Global
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['1M', '3M', '6M', '1A'].map(p => (
              <button key={p} className="btn btn-ghost btn-sm" style={p === '6M' ? { background: 'var(--bg-hover)', color: 'var(--text-primary)' } : {}}>{p}</button>
            ))}
          </div>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={riskHistory}>
              <defs>
                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c5a059" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#c5a059" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="t" tick={{ fill: '#55556a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 80]} tick={{ fill: '#55556a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={60} stroke="rgba(197,160,89,0.2)" strokeDasharray="4 4" />
              <Area type="monotone" dataKey="v" stroke="#c5a059" strokeWidth={2.5} fill="url(#riskGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ALERTS PANEL */}
      <div className="card">
        <div className="card-header">
          <div className="card-title"><span>🔔</span> Alertes Stratégiques</div>
          <span className="section-badge">Live</span>
        </div>
        <div className="card-body">
          {alerts.map((a, i) => (
            <div className="alert-item" key={i}>
              <div className="alert-dot" style={{ background: a.color, boxShadow: `0 0 6px ${a.color}60` }} />
              <div>
                <div className="alert-text">{a.text}</div>
                <div className="alert-meta">
                  <span className="alert-time">{a.time}</span>
                  <span className="alert-tag" style={{ color: a.color, background: a.tagBg }}>{a.tag}</span>
                </div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: 12 }}>Voir toutes les alertes →</button>
          </div>
        </div>
      </div>
    </div>

    {/* MARKETS STRIP */}
    <div className="card" style={{ marginBottom: 14 }}>
      <div className="card-header">
        <div className="card-title"><span>🌍</span> Marchés en Temps Réel</div>
        <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>Données en léger différé · 23 Fév 2026</span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Actif</th>
              <th>Prix</th>
              <th>Variation</th>
              <th>Tendance (7j)</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((m, i) => (
              <tr key={i}>
                <td><span className="ticker">{m.name}</span></td>
                <td className="font-mono">{m.val}</td>
                <td><span className={m.pos ? 'positive' : 'negative'}>{m.chg}</span></td>
                <td style={{ width: 100 }}>
                  <Spark data={riskHistory.map((r, j) => ({ v: r.v + (i * 3) - j }))} color={m.pos ? '#22d3a0' : '#f06060'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* REPORT + INDEX CARDS */}
    <div className="grid-2">
      <div className="report-card">
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>📄 Rapport Institutionnel</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", marginBottom: 6 }}>Note Macro — Fév 2026</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>Analyse de la conjoncture macro-financière mondiale et des impacts sur les marchés émergents africains.</div>
        <button className="btn btn-gold">Télécharger PDF ↓</button>
        <div style={{ position: 'absolute', right: -10, bottom: -10, fontSize: 80, opacity: 0.04, lineHeight: 1 }}>📊</div>
      </div>
      <div className="index-card">
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>🔬 Méthodologie AMR</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", marginBottom: 6 }}>Construction des Indices Propriétaires</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>Nos indices sont construits à partir d'un consensus multi-agents combinant données macro, sentiment de marché et indicateurs locaux.</div>
        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
          <span style={{ fontSize: 11, background: 'var(--bg-hover)', padding: '4px 10px', borderRadius: 6, color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>8 Agents Actifs</span>
          <span style={{ fontSize: 11, background: 'var(--bg-hover)', padding: '4px 10px', borderRadius: 6, color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>Mis à jour chaque heure</span>
        </div>
      </div>
    </div>
  </>
);

// ─── PRIVATE DASHBOARD ─────────────────────────────────────────────────────────
const PrivateView = () => (
  <>
    {/* AGENT GRID */}
    <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Couche Agents — 8 Actifs</div>
      <span className="section-badge">● Live</span>
    </div>
    <div className="agent-grid">
      {agents.map((a, i) => (
        <div className="agent-card" key={i}>
          <div className="agent-top">
            <div className="agent-ico">{a.ico}</div>
            <span className={`agent-status ${a.status}`}>{a.status === 'active' ? 'Actif' : 'Alerte'}</span>
          </div>
          <div className="agent-name">{a.name}</div>
          <div className="agent-score" style={{ color: a.score > 0.7 ? '#22d3a0' : a.score > 0.5 ? '#c5a059' : '#f06060' }}>
            {a.score.toFixed(2)}
            <span style={{ fontSize: 12, marginLeft: 6, color: a.change.startsWith('+') ? '#22d3a0' : '#f06060', fontWeight: 600 }}>{a.change}</span>
          </div>
          <div className="agent-bar">
            <div className="agent-bar-fill" style={{ width: `${a.score * 100}%`, background: a.score > 0.7 ? 'var(--green)' : a.score > 0.5 ? 'linear-gradient(90deg, var(--gold), var(--gold-light))' : 'var(--red)' }} />
          </div>
        </div>
      ))}
    </div>

    {/* CHARTS ROW */}
    <div className="grid-2-1" style={{ marginBottom: 14 }}>
      {/* STREAM */}
      <div className="card">
        <div className="card-header">
          <div className="card-title"><span>⚡</span> Intelligence Streams — Corrélations</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost btn-sm">Divergence</button>
            <button className="btn btn-gold btn-sm">Deep Dive</button>
          </div>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={riskHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="t" tick={{ fill: '#55556a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#55556a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="v" stroke="#22d3a0" strokeWidth={2.5} dot={{ fill: '#22d3a0', r: 3, strokeWidth: 0 }} name="Risk Score" />
              <Line type="monotone" dataKey="vol" stroke="#6390f5" strokeWidth={2} strokeDasharray="5 3" dot={false} name="Volatilité" />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}><div style={{ width: 20, height: 2, background: '#22d3a0', borderRadius: 2 }} /> Risk Score</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}><div style={{ width: 20, height: 2, background: '#6390f5', borderRadius: 2 }} /> Volatilité Implicite</div>
          </div>
        </div>
      </div>

      {/* PAPER TRADING */}
      <div className="card">
        <div className="card-header">
          <div className="card-title"><span>📈</span> Paper Trading — Simulateur</div>
          <span className="section-badge">Virtuel</span>
        </div>
        <div className="card-body" style={{ paddingTop: 16 }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Valeur Portefeuille</div>
            <div style={{ fontSize: 32, fontWeight: 900, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>$142,700</div>
            <div style={{ fontSize: 13, color: '#22d3a0', fontWeight: 700, marginTop: 2 }}>+42.7% depuis inception</div>
          </div>
          <ResponsiveContainer width="100%" height={100}>
            <AreaChart data={portfolio}>
              <defs>
                <linearGradient id="ptGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3a0" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22d3a0" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke="#22d3a0" strokeWidth={2} fill="url(#ptGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, margin: '16px 0' }}>
            {[
              { l: 'Rendement mensuel', v: '+14.2%', c: 'var(--green)' },
              { l: 'Sharpe Ratio', v: '2.14', c: 'var(--gold)' },
              { l: 'Max Drawdown', v: '-3.4%', c: 'var(--red)' },
              { l: 'Positions ouvertes', v: '5', c: 'var(--blue)' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'var(--bg-hover)', borderRadius: 8, padding: '10px 12px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', marginBottom: 4 }}>{s.l}</div>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", color: s.c }}>{s.v}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dim)', marginBottom: 8 }}>Dernières Exécutions</div>
          {trades.map((t, i) => (
            <div className="trade-row" key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className={`trade-side ${t.side}`}>{t.side === 'buy' ? 'ACHAT' : 'VENTE'}</span>
                <span className="trade-asset">{t.asset}</span>
                <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>{t.qty}</span>
              </div>
              <span className="trade-pnl" style={{ color: t.pos ? 'var(--green)' : 'var(--red)' }}>{t.pnl}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* VOLUME + MARKETS */}
    <div className="grid-2" style={{ marginBottom: 14 }}>
      <div className="card">
        <div className="card-header">
          <div className="card-title"><span>📊</span> Volume d'Activité Agents (7j)</div>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={volumes} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="t" tick={{ fill: '#55556a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip unit="signaux · " />} />
              <Bar dataKey="v" fill="#c5a059" radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-title"><span>📰</span> Journal des Signaux</div>
          <button className="btn btn-ghost btn-sm">Exporter ↓</button>
        </div>
        <div style={{ padding: '0 20px 16px' }}>
          {[
            { agent: 'Agent Macro', signal: 'Inversion courbe taux US — risque récession élevé', conf: 87, col: '#f06060' },
            { agent: 'Agent Technologie', signal: 'Cycle IA : phase de consolidation amorcée', conf: 92, col: '#6390f5' },
            { agent: 'Agent Crypto', signal: 'Dominance BTC en hausse → risk-off probable', conf: 74, col: '#a78bfa' },
            { agent: 'Agent Local (SN)', signal: 'Afflux IDE Sénégal : secteur énergie en tête', conf: 68, col: '#22d3a0' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '12px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: s.col, marginTop: 6, flexShrink: 0, boxShadow: `0 0 6px ${s.col}60` }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', fontWeight: 700, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.agent}</div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.4 }}>{s.signal}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: s.col, fontFamily: "'Space Grotesk', sans-serif", flexShrink: 0 }}>{s.conf}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </>
);

// ─── NAV ITEMS ────────────────────────────────────────────────────────────────
const NavItem = ({ ico, label, active, badge, onClick }) => (
  <div className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
    <span style={{ fontSize: 15 }}>{ico}</span>
    <span>{label}</span>
    {badge && <span className="badge">{badge}</span>}
  </div>
);

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState('public');
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="mark">AM</div>
          <div>
            <div className="name">Al Maktoum</div>
            <div className="sub">Research Lab</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div className="sidebar-section">
            <div className="sidebar-section-label">Vitrine Publique</div>
            <NavItem ico="🌐" label="Think Tank" active={view === 'public'} onClick={() => setView('public')} />
            <NavItem ico="📄" label="Rapports" />
            <NavItem ico="📰" label="Indicateurs" />
          </div>

          <div className="sidebar-section" style={{ marginTop: 8 }}>
            <div className="sidebar-section-label">Research Core</div>
            <NavItem ico="🔬" label="Dashboard Privé" active={view === 'private'} onClick={() => setView('private')} />
            <NavItem ico="🤖" label="Agents" badge="8" />
            <NavItem ico="📡" label="Flux de Données" />
            <NavItem ico="⚡" label="Signaux" badge="4" />
            <NavItem ico="📈" label="Paper Trading" />
          </div>

          <div className="sidebar-section" style={{ marginTop: 8 }}>
            <div className="sidebar-section-label">Système</div>
            <NavItem ico="⚙️" label="Configuration" />
            <NavItem ico="📚" label="Documentation" />
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="status-dot">
            <div className="pulse" />
            <span>8 Agents Actifs</span>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <div className="view-pills">
              <div className={`pill ${view === 'public' ? 'active' : ''}`} onClick={() => setView('public')}>🌐 Vitrine Publique</div>
              <div className={`pill gold ${view === 'private' ? 'active gold' : ''}`} onClick={() => setView('private')}>🔒 Research Core</div>
            </div>
          </div>
          <div className="topbar-right">
            <span className="topbar-time">
              {now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} UTC
            </span>
            <div className="avatar">G</div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="content">
          <div className="page-header">
            <h1>{view === 'public' ? '🏛️ Think Tank — Analyses Publiques' : '🔬 Research Core — Tableau de Bord'}</h1>
            <div className="sub">
              {view === 'public'
                ? 'Indicateurs agrégés et analyses macro accessibles au public. Mis à jour en continu.'
                : 'Accès restreint · Système de renseignement économique agentique · Dakar, Sénégal'}
            </div>
          </div>

          {view === 'public' ? <PublicView /> : <PrivateView />}
        </main>
      </div>
    </div>
  );
}
