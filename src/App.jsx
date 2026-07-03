import { useState, useRef, useEffect } from "react";
import {
  Sunrise, TrendingUp, TrendingDown, Package, Truck, MessageCircle,
  Wallet, Bot, Bell, FileText, Send, ChevronRight, AlertTriangle,
  CheckCircle2, Clock, ArrowUpRight, ArrowDownRight, Download, Store,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";

/* ---------------------------------- THEME ---------------------------------- */
const C = {
  bg: "#F7F4EE",
  panel: "#FFFFFF",
  panelSunk: "#F1EDE3",
  border: "#E3DDCD",
  text: "#2A241C",
  muted: "#8B8271",
  faint: "#B3AB9A",
  accent: "#3B6B4F",
  accentSoft: "#E6EEE6",
  accentDeep: "#274B37",
  warn: "#C1872E",
  warnSoft: "#F5EAD5",
  danger: "#B2493C",
  dangerSoft: "#F5E3E0",
};

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');`;

/* ---------------------------------- MOCK DATA ---------------------------------- */
const SHOP = { name: "Fielding & Co. Market", owner: "Jordan" };

const SALES_TREND = [
  { day: "Jun 20", sales: 1840 }, { day: "Jun 21", sales: 2010 }, { day: "Jun 22", sales: 1720 },
  { day: "Jun 23", sales: 2210 }, { day: "Jun 24", sales: 1950 }, { day: "Jun 25", sales: 2380 },
  { day: "Jun 26", sales: 2260 }, { day: "Jun 27", sales: 1990 }, { day: "Jun 28", sales: 2150 },
  { day: "Jun 29", sales: 1680 }, { day: "Jun 30", sales: 1470 }, { day: "Jul 1", sales: 2040 },
  { day: "Jul 2", sales: 2290 }, { day: "Jul 3", sales: 1820 },
];

const TOP_PRODUCTS = [
  { name: "Cold Brew Coffee", units: 214, revenue: 962, trend: 18 },
  { name: "Oat Milk 1L", units: 178, revenue: 623, trend: 12 },
  { name: "Sourdough Loaf", units: 140, revenue: 700, trend: 6 },
  { name: "Sparkling Water 6pk", units: 132, revenue: 528, trend: 4 },
];

const SLOW_PRODUCTS = [
  { name: "Snack Bundle #3", units: 6, daysInStock: 34 },
  { name: "Herbal Tea — Chamomile", units: 9, daysInStock: 29 },
  { name: "Granola Bars, Family Pack", units: 11, daysInStock: 26 },
];

const INVENTORY = [
  { product: "Cold Brew Coffee", stock: 18, daysLeft: 3, reorderQty: 60, status: "low" },
  { product: "Oat Milk 1L", stock: 24, daysLeft: 4, reorderQty: 48, status: "low" },
  { product: "Whole Milk 1L", stock: 61, daysLeft: 9, reorderQty: 0, status: "ok" },
  { product: "Sourdough Loaf", stock: 22, daysLeft: 6, reorderQty: 24, status: "watch" },
  { product: "Snack Bundle #3", stock: 41, daysLeft: 90, reorderQty: 0, status: "excess" },
  { product: "Sparkling Water 6pk", stock: 55, daysLeft: 11, reorderQty: 0, status: "ok" },
];

const SUPPLIERS = [
  { name: "Supplier A", product: "Coffee beans", price: 8.4, delivery: 3, priceChange: 0 },
  { name: "Supplier B", product: "Coffee beans", price: 7.1, delivery: 2, priceChange: -0.3 },
  { name: "Supplier C", product: "Dairy", price: 3.9, delivery: 4, priceChange: 0.4 },
  { name: "Supplier D", product: "Bakery", price: 5.2, delivery: 1, priceChange: 0 },
];

const CUSTOMER_MESSAGES = [
  { customer: "Aaliyah R.", message: "Do you carry oat milk in the half-liter size?", time: "8:12 AM", status: "open" },
  { customer: "Marcus T.", message: "My order was missing the sourdough I paid for.", time: "8:41 AM", status: "escalate" },
  { customer: "Nina P.", message: "What time do you close on Sundays?", time: "9:03 AM", status: "open" },
  { customer: "Devon K.", message: "Thanks for sorting out my refund so fast!", time: "9:20 AM", status: "resolved" },
];

const FINANCIALS_WEEKLY = [
  { week: "May 8", profit: 3200, expenses: 2100 },
  { week: "May 15", profit: 3450, expenses: 2300 },
  { week: "May 22", profit: 3100, expenses: 2450 },
  { week: "May 29", profit: 3680, expenses: 2200 },
  { week: "Jun 5", profit: 3990, expenses: 2600 },
  { week: "Jun 12", profit: 3820, expenses: 2700 },
  { week: "Jun 19", profit: 4210, expenses: 2550 },
];

const NOTIFICATIONS = [
  { type: "Inventory", message: "Cold Brew Coffee will run out in 3 days.", time: "7:02 AM", severity: "warn" },
  { type: "Sales", message: "Snack sales dropped 9% vs last week.", time: "7:15 AM", severity: "warn" },
  { type: "Supplier", message: "Supplier C raised dairy prices by 0.4/unit.", time: "7:30 AM", severity: "danger" },
  { type: "Customer", message: "Complaint volume up 2 vs yesterday.", time: "8:41 AM", severity: "danger" },
  { type: "Sales", message: "Cold Brew Coffee sold 18% above average yesterday.", time: "Yesterday", severity: "good" },
];

const REPORTS = [
  { name: "Daily business report", period: "Today" },
  { name: "Weekly performance report", period: "This week" },
  { name: "Monthly financial report", period: "June" },
  { name: "Inventory report", period: "Today" },
  { name: "Supplier comparison report", period: "This month" },
  { name: "Customer behavior report", period: "This month" },
  { name: "Profitability report", period: "This month" },
];

const RECOMMENDED_ACTIONS = [
  "Reorder Cold Brew Coffee and Oat Milk today — both under 5 days of stock.",
  "Contact Supplier C about the dairy price increase before your next order.",
  "Respond to Marcus T.'s missing-item complaint — flagged for escalation.",
  "Launch a discount on Snack Bundle #3 — 34 days in stock with almost no movement.",
];

/* Context string handed to the AI advisor so it answers grounded in this data */
const BUSINESS_CONTEXT = `
Shop: ${SHOP.name}, owner: ${SHOP.owner}.
Yesterday's sales: $1,820, down 12% vs the Tuesday before. Beverage sales up 18%, snack sales down 9%.
Top sellers: ${TOP_PRODUCTS.map(p => `${p.name} (${p.units} units, $${p.revenue})`).join("; ")}.
Slow movers: ${SLOW_PRODUCTS.map(p => `${p.name} (${p.units} units, ${p.daysInStock} days in stock)`).join("; ")}.
Inventory levels: ${INVENTORY.map(i => `${i.product}: ${i.stock} units, ~${i.daysLeft} days left, status ${i.status}`).join("; ")}.
Suppliers: ${SUPPLIERS.map(s => `${s.name} sells ${s.product} at $${s.price}/unit, ${s.delivery} day delivery, price change ${s.priceChange >= 0 ? "+" : ""}${s.priceChange}`).join("; ")}.
Open customer messages: ${CUSTOMER_MESSAGES.filter(m => m.status !== "resolved").map(m => `${m.customer}: "${m.message}" (${m.status})`).join("; ")}.
This week's profit: $4,210, up 8% vs last week. Inventory costs rose 15%.
Recommended actions for today: ${RECOMMENDED_ACTIONS.join(" | ")}.
`.trim();

/* ---------------------------------- API HELPER ---------------------------------- */
async function askAdvisor(history) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system:
        `You are the AI business advisor built into ${SHOP.name}'s shop dashboard. You speak directly to the owner, ${SHOP.owner}, in a concise, practical, numbers-first way — like an experienced store manager, not a generic chatbot. ` +
        `Use only the business data below; if something isn't in it, say you don't have that data yet rather than inventing numbers. Keep answers short: 2-5 sentences, or a short list for multi-part questions.\n\nBUSINESS DATA:\n${BUSINESS_CONTEXT}`,
      messages: history,
    }),
  });
  if (!res.ok) throw new Error("Request failed (" + res.status + ")");
  const data = await res.json();
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n");
}

/* ---------------------------------- SHARED UI ---------------------------------- */
function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 11, letterSpacing: "0.08em", color: C.muted, textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>
      {children}
    </div>
  );
}

function Panel({ children, style }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, ...style }}>
      {children}
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    low: { bg: C.dangerSoft, fg: C.danger, label: "Reorder now" },
    watch: { bg: C.warnSoft, fg: C.warn, label: "Watch" },
    ok: { bg: C.accentSoft, fg: C.accent, label: "Healthy" },
    excess: { bg: C.panelSunk, fg: C.muted, label: "Excess" },
  };
  const m = map[status];
  return (
    <span style={{ fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: m.bg, color: m.fg }}>
      {m.label}
    </span>
  );
}

function Delta({ value, suffix = "%" }) {
  const up = value >= 0;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 12.5, fontWeight: 600, color: up ? C.accent : C.danger }}>
      {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
      {Math.abs(value)}{suffix}
    </span>
  );
}

/* ---------------------------------- VIEWS ---------------------------------- */

function BriefingView({ goToAdvisor }) {
  const openCount = CUSTOMER_MESSAGES.filter(m => m.status !== "resolved").length;
  const lowStock = INVENTORY.filter(i => i.status === "low");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Panel style={{ background: C.accentDeep, border: "none", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Sunrise size={16} />
          <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Morning briefing · Jul 3</span>
        </div>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 600, marginBottom: 6, maxWidth: 640 }}>
          Sales are down 12% from last Tuesday — beverages are up 18%, snacks are down 9%.
        </div>
        <div style={{ fontSize: 13.5, opacity: 0.85, maxWidth: 640, lineHeight: 1.6 }}>
          Rainy weather likely cut foot traffic, and the beverage promotion that ended two days ago is still driving orders. Two products need reordering today, and one customer issue is flagged for you.
        </div>
      </Panel>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <MiniStat label="Yesterday's revenue" value="$1,820" delta={-12} />
        <MiniStat label="Low stock items" value={String(lowStock.length)} delta={null} tone="warn" />
        <MiniStat label="Open customer issues" value={String(openCount)} delta={null} tone="danger" />
        <MiniStat label="Week profit" value="$4,210" delta={8} />
      </div>

      <Panel>
        <SectionLabel>Recommended actions for today</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {RECOMMENDED_ACTIONS.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "10px 4px", borderBottom: i < RECOMMENDED_ACTIONS.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <CheckCircle2 size={16} style={{ color: C.accent, marginTop: 2, flexShrink: 0 }} />
              <div style={{ fontSize: 13.5, lineHeight: 1.5 }}>{a}</div>
            </div>
          ))}
        </div>
      </Panel>

      <button onClick={goToAdvisor} style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
        background: C.accentSoft, border: `1px solid ${C.accent}33`, borderRadius: 12,
        padding: "14px 18px", cursor: "pointer", textAlign: "left",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Bot size={18} style={{ color: C.accent }} />
          <span style={{ fontSize: 13.5, color: C.accentDeep, fontWeight: 500 }}>Ask the advisor "What should I focus on today?"</span>
        </div>
        <ChevronRight size={16} style={{ color: C.accent }} />
      </button>
    </div>
  );
}

function MiniStat({ label, value, delta, tone }) {
  const toneColor = tone === "warn" ? C.warn : tone === "danger" ? C.danger : C.text;
  return (
    <Panel style={{ padding: 16 }}>
      <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 600, marginTop: 6, color: toneColor }}>{value}</div>
      {delta !== null && <div style={{ marginTop: 4 }}><Delta value={delta} /></div>}
    </Panel>
  );
}

function SalesView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Panel>
        <SectionLabel>Sales, last 14 days</SectionLabel>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={SALES_TREND} margin={{ left: -10, top: 6 }}>
            <CartesianGrid stroke={C.border} vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: C.muted }} axisLine={{ stroke: C.border }} tickLine={false} interval={1} />
            <YAxis tick={{ fontSize: 11, fill: C.muted }} axisLine={false} tickLine={false} width={48} />
            <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12.5 }} />
            <Line type="monotone" dataKey="sales" stroke={C.accent} strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Panel>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Panel>
          <SectionLabel>Best sellers</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {TOP_PRODUCTS.map((p, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: i < TOP_PRODUCTS.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{p.units} units · ${p.revenue}</div>
                </div>
                <Delta value={p.trend} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <SectionLabel>Slow movers</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SLOW_PRODUCTS.map((p, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: i < SLOW_PRODUCTS.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{p.units} units sold · {p.daysInStock} days in stock</div>
                </div>
                <span style={{ fontSize: 11.5, color: C.warn, fontWeight: 600 }}>Discount?</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function InventoryView() {
  return (
    <Panel>
      <SectionLabel>Inventory levels</SectionLabel>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
        <thead>
          <tr>
            {["Product", "Stock", "Days left", "Reorder qty", "Status"].map(h => (
              <th key={h} style={{ textAlign: "left", fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.04em", padding: "8px 10px", borderBottom: `1px solid ${C.border}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {INVENTORY.map((row, i) => (
            <tr key={i}>
              <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontWeight: 500 }}>{row.product}</td>
              <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: "'JetBrains Mono', monospace" }}>{row.stock}</td>
              <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: "'JetBrains Mono', monospace" }}>{row.daysLeft}</td>
              <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: "'JetBrains Mono', monospace", color: row.reorderQty ? C.text : C.faint }}>{row.reorderQty || "—"}</td>
              <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}` }}><StatusPill status={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function PurchasingView() {
  const best = SUPPLIERS.reduce((a, b) => (a.price < b.price ? a : b));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Panel style={{ background: C.accentSoft, border: `1px solid ${C.accent}33` }}>
        <div style={{ fontSize: 13.5, color: C.accentDeep }}>
          <strong>{best.name}</strong> currently offers the best price on {best.product.toLowerCase()} at ${best.price}/unit with {best.delivery}-day delivery.
        </div>
      </Panel>
      <Panel>
        <SectionLabel>Supplier comparison</SectionLabel>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
          <thead>
            <tr>
              {["Supplier", "Product", "Price / unit", "Delivery", "Price change"].map(h => (
                <th key={h} style={{ textAlign: "left", fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.04em", padding: "8px 10px", borderBottom: `1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUPPLIERS.map((s, i) => (
              <tr key={i}>
                <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, color: C.muted }}>{s.product}</td>
                <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: "'JetBrains Mono', monospace" }}>${s.price.toFixed(2)}</td>
                <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: "'JetBrains Mono', monospace" }}>{s.delivery}d</td>
                <td style={{ padding: "11px 10px", borderBottom: `1px solid ${C.border}` }}>
                  {s.priceChange === 0 ? <span style={{ color: C.faint, fontSize: 12.5 }}>No change</span> : <Delta value={s.priceChange >= 0 ? s.priceChange * 10 : s.priceChange * 10} suffix="%" />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function CustomersView() {
  const statusMap = {
    open: { bg: C.warnSoft, fg: C.warn, label: "Needs reply" },
    escalate: { bg: C.dangerSoft, fg: C.danger, label: "Escalated" },
    resolved: { bg: C.accentSoft, fg: C.accent, label: "Resolved" },
  };
  return (
    <Panel>
      <SectionLabel>Customer messages</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {CUSTOMER_MESSAGES.map((m, i) => {
          const s = statusMap[m.status];
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "13px 4px", borderBottom: i < CUSTOMER_MESSAGES.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>{m.customer}</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 2, maxWidth: 460 }}>{m.message}</div>
                <div style={{ fontSize: 11.5, color: C.faint, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}><Clock size={11} /> {m.time}</div>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: s.bg, color: s.fg, height: "fit-content", whiteSpace: "nowrap" }}>{s.label}</span>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function FinancialsView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        <MiniStat label="Week profit" value="$4,210" delta={8} />
        <MiniStat label="Inventory costs" value="$2,550" delta={15} />
        <MiniStat label="Refund rate" value="1.8%" delta={-0.3} suffix="pt" />
      </div>
      <Panel>
        <SectionLabel>Profit vs. expenses, last 7 weeks</SectionLabel>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={FINANCIALS_WEEKLY} margin={{ left: -10, top: 6 }}>
            <CartesianGrid stroke={C.border} vertical={false} />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: C.muted }} axisLine={{ stroke: C.border }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: C.muted }} axisLine={false} tickLine={false} width={48} />
            <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12.5 }} />
            <Bar dataKey="profit" fill={C.accent} radius={[3, 3, 0, 0]} />
            <Bar dataKey="expenses" fill={C.faint} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}

function NotificationsView() {
  const sevMap = {
    warn: { bg: C.warnSoft, fg: C.warn, icon: AlertTriangle },
    danger: { bg: C.dangerSoft, fg: C.danger, icon: AlertTriangle },
    good: { bg: C.accentSoft, fg: C.accent, icon: TrendingUp },
  };
  return (
    <Panel>
      <SectionLabel>Notifications</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {NOTIFICATIONS.map((n, i) => {
          const s = sevMap[n.severity];
          const Icon = s.icon;
          return (
            <div key={i} style={{ display: "flex", gap: 12, padding: "12px 4px", borderBottom: i < NOTIFICATIONS.length - 1 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={14} style={{ color: s.fg }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: "0.04em" }}>{n.type}</div>
                <div style={{ fontSize: 13.5, marginTop: 2 }}>{n.message}</div>
              </div>
              <div style={{ fontSize: 11.5, color: C.faint, whiteSpace: "nowrap" }}>{n.time}</div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function ReportsView() {
  return (
    <Panel>
      <SectionLabel>Reports</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {REPORTS.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 4px", borderBottom: i < REPORTS.length - 1 ? `1px solid ${C.border}` : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <FileText size={15} style={{ color: C.muted }} />
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{r.period}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={pillBtn}>PDF <Download size={12} /></button>
              <button style={pillBtn}>Excel <Download size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const pillBtn = {
  display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500,
  color: C.accentDeep, background: C.accentSoft, border: "none", borderRadius: 20,
  padding: "6px 12px", cursor: "pointer",
};

/* ---------------------------------- ADVISOR CHAT ---------------------------------- */

const ADVISOR_PRESETS = [
  "What should I focus on today?",
  "Should I reorder coffee?",
  "Why were sales lower yesterday?",
  "Which products aren't profitable?",
];

function AdvisorView() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Morning, ${SHOP.owner}. I've been through last night's numbers — ask me anything about sales, inventory, suppliers, or customers.` },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const reply = await askAdvisor(next.map(m => ({ role: m.role, content: m.content })));
      setMessages([...next, { role: "assistant", content: reply.trim() }]);
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Panel style={{ padding: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 160px)", minHeight: 420 }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: C.accentSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bot size={15} style={{ color: C.accent }} />
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>Business Advisor</div>
          <div style={{ fontSize: 11.5, color: C.muted }}>Grounded in today's sales, inventory, and supplier data</div>
        </div>
      </div>

      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "72%", fontSize: 13.5, lineHeight: 1.55, padding: "10px 14px", borderRadius: 12,
              background: m.role === "user" ? C.accentDeep : C.panelSunk,
              color: m.role === "user" ? "#fff" : C.text,
              whiteSpace: "pre-wrap",
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ fontSize: 13, color: C.muted, padding: "10px 14px", borderRadius: 12, background: C.panelSunk }}>thinking…</div>
          </div>
        )}
        {error && <div style={{ fontSize: 12.5, color: C.danger }}>{error}</div>}
      </div>

      <div style={{ padding: "12px 20px 16px", borderTop: `1px solid ${C.border}` }}>
        {messages.length < 2 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
            {ADVISOR_PRESETS.map((p, i) => (
              <button key={i} onClick={() => send(p)} style={{ fontSize: 12, color: C.accentDeep, background: C.accentSoft, border: "none", borderRadius: 20, padding: "6px 12px", cursor: "pointer" }}>
                {p}
              </button>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about sales, inventory, suppliers, customers…"
            style={{ flex: 1, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", fontSize: 13.5, fontFamily: "'Inter', sans-serif", background: C.panelSunk, color: C.text }}
          />
          <button onClick={() => send()} disabled={loading || !input.trim()} style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            background: loading || !input.trim() ? C.panelSunk : C.accent,
            color: loading || !input.trim() ? C.faint : "#fff",
            border: "none", borderRadius: 8, width: 40, cursor: loading || !input.trim() ? "default" : "pointer",
          }}>
            <Send size={15} />
          </button>
        </div>
      </div>
    </Panel>
  );
}

/* ---------------------------------- APP SHELL ---------------------------------- */

const NAV = [
  { id: "briefing", label: "Daily Briefing", icon: Sunrise },
  { id: "sales", label: "Sales", icon: TrendingUp },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "purchasing", label: "Purchasing", icon: Truck },
  { id: "customers", label: "Customers", icon: MessageCircle },
  { id: "financials", label: "Financials", icon: Wallet },
  { id: "advisor", label: "Advisor", icon: Bot },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "reports", label: "Reports", icon: FileText },
];

const TITLES = {
  briefing: ["Daily Briefing", "Your morning summary and recommended actions."],
  sales: ["Sales Analysis", "Trends, best sellers, and slow movers."],
  inventory: ["Inventory Management", "Stock levels and reorder recommendations."],
  purchasing: ["Purchasing Assistant", "Compare suppliers and plan orders."],
  customers: ["Customer Support", "Messages that need your attention."],
  financials: ["Financial Monitoring", "Profit, expenses, and cost trends."],
  advisor: ["Business Advisor", "Ask anything about how the shop is doing."],
  notifications: ["Notifications", "Alerts from across the business."],
  reports: ["Reports", "Download reports as PDF or Excel."],
};

export default function App() {
  const [view, setView] = useState("briefing");
  const [Title, Subtitle] = TITLES[view];
  const notifCount = NOTIFICATIONS.filter(n => n.severity !== "good").length;

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Inter', sans-serif", display: "flex" }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        input:focus { outline: none; border-color: ${C.accent} !important; }
        button { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
      `}</style>

      {/* Sidebar */}
      <aside style={{ width: 232, flexShrink: 0, background: C.panel, borderRight: `1px solid ${C.border}`, padding: "22px 14px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 10px 22px" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.accentDeep, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Store size={15} style={{ color: "#fff" }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 14.5, lineHeight: 1.2 }}>{SHOP.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>Owner console</div>
          </div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV.map(item => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left",
                  padding: "9px 10px", borderRadius: 8, border: "none", cursor: "pointer",
                  background: active ? C.accentSoft : "transparent",
                  color: active ? C.accentDeep : C.muted,
                  fontSize: 13.5, fontWeight: 500,
                }}
              >
                <Icon size={15} />
                {item.label}
                {item.id === "notifications" && notifCount > 0 && (
                  <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 700, background: C.danger, color: "#fff", borderRadius: 20, padding: "1px 6px" }}>{notifCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: `1px solid ${C.border}`, fontSize: 12, color: C.muted }}>
          Signed in as {SHOP.owner}
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "26px 34px", maxWidth: 1080 }}>
        <header style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, fontWeight: 600 }}>{Title}</div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{Subtitle}</div>
        </header>

        {view === "briefing" && <BriefingView goToAdvisor={() => setView("advisor")} />}
        {view === "sales" && <SalesView />}
        {view === "inventory" && <InventoryView />}
        {view === "purchasing" && <PurchasingView />}
        {view === "customers" && <CustomersView />}
        {view === "financials" && <FinancialsView />}
        {view === "advisor" && <AdvisorView />}
        {view === "notifications" && <NotificationsView />}
        {view === "reports" && <ReportsView />}
      </main>
    </div>
  );
}
