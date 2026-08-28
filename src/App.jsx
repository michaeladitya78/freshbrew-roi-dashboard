import { useState, useEffect } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import "./App.css";

// ---------- Inline icons (no external icon dependency) ----------
const Icon = ({ children, size = 18, color = "currentColor", strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const TrendingUp = (p) => (
  <Icon {...p}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </Icon>
);
const AlertTriangle = (p) => (
  <Icon {...p}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Icon>
);
const Zap = (p) => (
  <Icon {...p}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </Icon>
);
const Sparkles = (p) => (
  <Icon {...p}>
    <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
    <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
  </Icon>
);
const Loader = (p) => (
  <Icon {...p}>
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </Icon>
);
const CheckCircle = (p) => (
  <Icon {...p}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </Icon>
);
const FileText = (p) => (
  <Icon {...p}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="13" x2="15" y2="13" />
    <line x1="9" y1="17" x2="15" y2="17" />
  </Icon>
);
const Download = (p) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);

function Navbar() {
  return (
    <div className="navbar">
      <div className="brand">
        <div className="brand-mark">S</div>
        <span className="brand-name">Scale100x<span className="accent">.Ai</span></span>
      </div>
      <div className="metric-pill mono">
        AI: 76% <span className="dim">|</span> Human: 24%
      </div>
    </div>
  );
}

function ReadinessDial({ score = 88 }) {
  const [animated, setAnimated] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 150);
    return () => clearTimeout(t);
  }, [score]);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;
  return (
    <div className="dial">
      <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="70" cy="70" r={radius} stroke="#1F2937" strokeWidth="10" fill="none" />
        <circle
          cx="70" cy="70" r={radius} stroke="#10B981" strokeWidth="10" fill="none"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="dial-label">
        <span className="mono dial-value">{animated}%</span>
        <span className="dial-caption">AI Readiness</span>
      </div>
    </div>
  );
}

function SubScoreBar({ label, value, color }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), 250);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div className="subscore">
      <div className="subscore-row">
        <span className="subscore-label">{label}</span>
        <span className="mono subscore-value" style={{ color }}>{value}%</span>
      </div>
      <div className="subscore-track">
        <div className="subscore-fill" style={{ width: `${w}%`, background: color }} />
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="card header-card">
      <div className="header-copy">
        <div className="eyebrow">Franchise Model &amp; ROI Engine</div>
        <h1>FreshBrew QSR — Tier 1 City Expansion Profile</h1>
        <p className="subtext">
          Cloud-kitchen QSR franchise model · Generated from onboarding data · Last updated just now
        </p>
      </div>
      <div className="header-score">
        <ReadinessDial score={88} />
        <div className="subscores">
          <SubScoreBar label="Financial Data Quality" value={92} color="#10B981" />
          <SubScoreBar label="Marketing Readiness" value={58} color="#F59E0B" />
          <SubScoreBar label="Operational Scale" value={81} color="#10B981" />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub, accent }) {
  return (
    <div className="card metric-card">
      <div className="metric-label">{label}</div>
      <div className="mono metric-value" style={accent ? { color: accent } : undefined}>{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </div>
  );
}

function FranchiseModelGrid() {
  return (
    <div className="metrics-grid">
      <MetricCard label="Initial CapEx" value="₹20,00,000" sub="Interiors, equipment, licensing, deposits" />
      <MetricCard label="Target Monthly Revenue" value="₹7,50,000" sub="Steady-state, Month 3 onward" />
      <MetricCard label="Blended Gross Margin" value="65%" accent="#10B981" sub="After 35% food/packaging COGS" />
      <MetricCard label="Est. Payback Period" value="12.6 mo" accent="#10B981" sub="Interpolated from monthly cash flow" />
    </div>
  );
}

const chartData = [
  { year: "Year 1", Revenue: 84.4, Profit: 18.8 },
  { year: "Year 2", Revenue: 99.1, Profit: 25.7 },
  { year: "Year 3", Revenue: 108.9, Profit: 31.3 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-label">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="mono tooltip-row" style={{ color: p.color }}>
          <span>{p.name}</span><span className="tooltip-val">₹{p.value}L</span>
        </div>
      ))}
    </div>
  );
}

function ROIChart() {
  return (
    <div className="card chart-card">
      <div className="chart-head">
        <h2>3-Year Revenue vs Profit</h2>
        <span className="chart-note">All figures in ₹ Lakhs</span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333333" vertical={false} />
          <XAxis dataKey="year" stroke="#6B7280" tick={{ fill: "#9CA3AF", fontSize: 12.5 }} axisLine={{ stroke: "#333333" }} tickLine={false} />
          <YAxis stroke="#6B7280" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="Revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
          <Area type="monotone" dataKey="Profit" stroke="#10B981" strokeWidth={2.5} fill="url(#profGrad)" name="Profit" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function InsightRow({ icon, tag, tagColor, text }) {
  return (
    <div className="insight-row">
      <div className="insight-icon" style={{ background: `${tagColor}1A` }}>
        {icon({ size: 16, color: tagColor })}
      </div>
      <div>
        <span className="mono insight-tag" style={{ color: tagColor }}>{tag}</span>
        <p className="insight-text">{text}</p>
      </div>
    </div>
  );
}

function BrochureCTA() {
  // idle -> loading -> ready
  const [status, setStatus] = useState("idle");

  const handleClick = () => {
    if (status === "loading") return;
    if (status === "ready") { setStatus("idle"); return; }
    setStatus("loading");
    setTimeout(() => setStatus("ready"), 1400);
  };

  return (
    <div>
      <button
        className={`cta-button${status === "ready" ? " cta-success" : ""}`}
        onClick={handleClick}
        disabled={status === "loading"}
      >
        {status === "idle" && (<><Zap size={15} />Generate Franchise Sales Brochure</>)}
        {status === "loading" && (<><Loader size={15} className="spin" />Generating…</>)}
        {status === "ready" && (<><CheckCircle size={15} />Brochure Ready — Click to Reset</>)}
      </button>

      <div className={`brochure-preview${status === "ready" ? " brochure-preview-open" : ""}`}>
        <div className="brochure-card">
          <div className="brochure-card-head">
            <FileText size={15} color="#3B82F6" />
            <span>FreshBrew_QSR_Franchise_Brief.pdf</span>
          </div>
          <p className="brochure-card-sub">
            Auto-compiled from this profile · CapEx, ROI projections &amp; benchmark insights · 1 page
          </p>
          <button className="brochure-download">
            <Download size={13} />
            Download Preview
          </button>
        </div>
      </div>
    </div>
  );
}

function InsightsPanel() {
  return (
    <div className="card insights-card">
      <div className="insights-head">
        <Sparkles size={16} color="#3B82F6" />
        <h2>AI Benchmark Insights</h2>
      </div>
      <p className="chart-note" style={{ marginBottom: 8 }}>India vs. US cloud-kitchen benchmarks</p>
      <InsightRow icon={TrendingUp} tag="OPPORTUNITY" tagColor="#10B981"
        text="Labor costs in Tier 2 Indian markets allow for a 12% higher EBITDA margin compared to benchmarked US counterparts." />
      <InsightRow icon={AlertTriangle} tag="RISK" tagColor="#F59E0B"
        text="CapEx sensitivity detected. An unexpected increase of ₹2,00,000 in initial build-out extends the payback period by 1.8 months." />
      <BrochureCTA />
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-content">
        <HeaderSection />
        <FranchiseModelGrid />
        <div className="split-grid">
          <ROIChart />
          <InsightsPanel />
        </div>
      </div>
    </div>
  );
}
