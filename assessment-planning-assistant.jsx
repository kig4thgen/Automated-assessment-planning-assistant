import { useState, useRef, useEffect } from "react";

// ── Design tokens ────────────────────────────────────────────────────────────
const T = {
  bg: "#0B0F1A",
  surface: "#131929",
  surfaceHigh: "#1C2540",
  border: "#242D45",
  borderLight: "#2E3A58",
  accent: "#3B6FFF",
  accentGlow: "rgba(59,111,255,0.18)",
  accentDim: "#2752CC",
  success: "#10B981",
  warn: "#F59E0B",
  danger: "#EF4444",
  textPrimary: "#F0F4FF",
  textSecondary: "#8B96B5",
  textDim: "#4B5578",
};

// ── Assessment type configs ──────────────────────────────────────────────────
const ASSESSMENT_TYPES = [
  { id: "webapp", label: "Web Application", icon: "🌐", desc: "OWASP-aligned web app pentest" },
  { id: "network", label: "Network / Infra", icon: "🖧", desc: "Internal or external network audit" },
  { id: "cloud", label: "Cloud Security", icon: "☁️", desc: "AWS / Azure / GCP config review" },
  { id: "mobile", label: "Mobile App", icon: "📱", desc: "iOS and/or Android app testing" },
  { id: "redteam", label: "Red Team", icon: "🎯", desc: "Adversarial simulation exercise" },
  { id: "codereview", label: "Code Review", icon: "🔍", desc: "Source-code security analysis" },
  { id: "compliance", label: "Compliance Audit", icon: "📋", desc: "SOC 2 / ISO 27001 / PCI DSS" },
  { id: "social", label: "Social Engineering", icon: "🎭", desc: "Phishing / vishing campaigns" },
];

const PHASES = ["Intake", "Scope", "Timeline", "Team", "Plan"];

// ── Tiny components ──────────────────────────────────────────────────────────
function Pill({ children, color = T.accent }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 9px", borderRadius: 20,
      fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
      color, border: `1px solid ${color}33`, background: `${color}15`,
    }}>{children}</span>
  );
}

function PhaseBar({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 32 }}>
      {PHASES.map((p, i) => {
        const done = i < current, active = i === current;
        return (
          <div key={p} style={{ display: "flex", alignItems: "center", flex: i < PHASES.length - 1 ? 1 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 800,
                background: done ? T.success : active ? T.accent : T.surfaceHigh,
                color: done || active ? "#fff" : T.textDim,
                boxShadow: active ? `0 0 0 3px ${T.accentGlow}, 0 0 12px ${T.accent}55` : "none",
                border: `1.5px solid ${done ? T.success : active ? T.accent : T.border}`,
                transition: "all 0.25s",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 10, marginTop: 5, color: active ? T.accent : done ? T.success : T.textDim, fontWeight: active ? 700 : 500, letterSpacing: "0.04em" }}>{p}</span>
            </div>
            {i < PHASES.length - 1 && (
              <div style={{ flex: 1, height: 1.5, background: i < current ? T.success : T.border, margin: "0 4px", marginBottom: 18, transition: "background 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: T.textSecondary, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "10px 14px", borderRadius: 8,
  border: `1.5px solid ${T.border}`, background: T.surfaceHigh,
  color: T.textPrimary, fontSize: 14, outline: "none", boxSizing: "border-box",
  fontFamily: "inherit", transition: "border-color 0.15s",
};

// ── Phase 0: Intake ──────────────────────────────────────────────────────────
function IntakePhase({ data, onChange }) {
  const up = (k, v) => onChange({ ...data, [k]: v });
  return (
    <div>
      <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: T.textPrimary }}>Tell us about the engagement</h3>
      <p style={{ color: T.textSecondary, fontSize: 14, marginBottom: 24 }}>Basic context Claude needs to build your plan.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <Field label="Client / Organization">
          <input style={inputStyle} value={data.client || ""} onChange={e => up("client", e.target.value)} placeholder="Acme Financial Group" />
        </Field>
        <Field label="Engagement Name">
          <input style={inputStyle} value={data.name || ""} onChange={e => up("name", e.target.value)} placeholder="Q3 2026 Web App Assessment" />
        </Field>
      </div>

      <Field label="Assessment Type">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {ASSESSMENT_TYPES.map(t => (
            <button key={t.id} onClick={() => up("type", t.id)}
              style={{
                padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${data.type === t.id ? T.accent : T.border}`,
                background: data.type === t.id ? T.accentGlow : T.surfaceHigh,
                cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 10,
                transition: "all 0.15s",
              }}>
              <span style={{ fontSize: 20 }}>{t.icon}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: data.type === t.id ? T.accent : T.textPrimary }}>{t.label}</div>
                <div style={{ fontSize: 11, color: T.textSecondary }}>{t.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </Field>

      <Field label="Key Objectives">
        <textarea style={{ ...inputStyle, resize: "vertical" }} rows={3}
          value={data.objectives || ""} onChange={e => up("objectives", e.target.value)}
          placeholder="e.g. Test customer-facing APIs, validate MFA, assess third-party integrations before SOC 2 audit..." />
      </Field>

      <Field label="Known Constraints or Concerns">
        <textarea style={{ ...inputStyle, resize: "vertical" }} rows={2}
          value={data.constraints || ""} onChange={e => up("constraints", e.target.value)}
          placeholder="e.g. Production environment, maintenance windows required, PCI systems in scope..." />
      </Field>
    </div>
  );
}

// ── Phase 1: Scope ───────────────────────────────────────────────────────────
function ScopePhase({ data, onChange }) {
  const up = (k, v) => onChange({ ...data, [k]: v });
  const [tag, setTag] = useState("");
  const tags = data.targets || [];
  const addTag = () => { if (tag.trim()) { onChange({ ...data, targets: [...tags, tag.trim()] }); setTag(""); } };

  return (
    <div>
      <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: T.textPrimary }}>Define the scope</h3>
      <p style={{ color: T.textSecondary, fontSize: 14, marginBottom: 24 }}>What's in scope, what's off-limits, and the environment details.</p>

      <Field label="Target Assets / Hosts / URLs">
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input style={{ ...inputStyle, flex: 1 }} value={tag} onChange={e => setTag(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTag()}
            placeholder="e.g. https://app.acme.com  or  10.10.0.0/24" />
          <button onClick={addTag} style={{ padding: "10px 16px", background: T.accent, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>Add</button>
        </div>
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {tags.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: T.surfaceHigh, border: `1px solid ${T.border}`, fontSize: 12, color: T.textPrimary }}>
                {t}
                <span onClick={() => onChange({ ...data, targets: tags.filter((_, j) => j !== i) })}
                  style={{ cursor: "pointer", color: T.textDim, fontWeight: 700, fontSize: 14 }}>×</span>
              </div>
            ))}
          </div>
        )}
      </Field>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <Field label="Environment">
          <select style={inputStyle} value={data.env || ""} onChange={e => up("env", e.target.value)}>
            <option value="">Select…</option>
            <option>Production</option>
            <option>Staging</option>
            <option>Development</option>
            <option>Isolated Lab</option>
          </select>
        </Field>
        <Field label="Authentication Provided?">
          <select style={inputStyle} value={data.auth || ""} onChange={e => up("auth", e.target.value)}>
            <option value="">Select…</option>
            <option>Yes — test accounts provided</option>
            <option>Yes — multiple role levels</option>
            <option>No — unauthenticated only</option>
            <option>Partial</option>
          </select>
        </Field>
      </div>

      <Field label="Out-of-Scope Items">
        <textarea style={{ ...inputStyle, resize: "vertical" }} rows={2}
          value={data.outOfScope || ""} onChange={e => up("outOfScope", e.target.value)}
          placeholder="e.g. Legacy billing system at 10.10.5.x, DoS/DDoS testing, physical premises..." />
      </Field>

      <Field label="Special Rules of Engagement">
        <textarea style={{ ...inputStyle, resize: "vertical" }} rows={2}
          value={data.rules || ""} onChange={e => up("rules", e.target.value)}
          placeholder="e.g. No automated scanning between 9am–5pm EST, written approval needed before exploitation..." />
      </Field>
    </div>
  );
}

// ── Phase 2: Timeline ────────────────────────────────────────────────────────
function TimelinePhase({ data, onChange }) {
  const up = (k, v) => onChange({ ...data, [k]: v });
  return (
    <div>
      <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: T.textPrimary }}>Set the timeline</h3>
      <p style={{ color: T.textSecondary, fontSize: 14, marginBottom: 24 }}>Dates, duration, and deliverable deadlines.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <Field label="Kickoff Date">
          <input type="date" style={inputStyle} value={data.kickoff || ""} onChange={e => up("kickoff", e.target.value)} />
        </Field>
        <Field label="Testing Window End">
          <input type="date" style={inputStyle} value={data.testEnd || ""} onChange={e => up("testEnd", e.target.value)} />
        </Field>
        <Field label="Report Draft Due">
          <input type="date" style={inputStyle} value={data.draftDue || ""} onChange={e => up("draftDue", e.target.value)} />
        </Field>
        <Field label="Final Report Due">
          <input type="date" style={inputStyle} value={data.finalDue || ""} onChange={e => up("finalDue", e.target.value)} />
        </Field>
      </div>

      <Field label="Total Effort Estimate (person-days)">
        <input type="number" min={1} style={inputStyle} value={data.effort || ""} onChange={e => up("effort", e.target.value)} placeholder="e.g. 10" />
      </Field>

      <Field label="Deliverables Expected">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {["Executive Report", "Technical Report", "Findings Spreadsheet", "Remediation Roadmap", "Debrief Call", "Re-test Included"].map(d => {
            const sel = (data.deliverables || []).includes(d);
            return (
              <button key={d} onClick={() => {
                const cur = data.deliverables || [];
                onChange({ ...data, deliverables: sel ? cur.filter(x => x !== d) : [...cur, d] });
              }} style={{
                padding: "9px 14px", borderRadius: 8, border: `1.5px solid ${sel ? T.success : T.border}`,
                background: sel ? `${T.success}18` : T.surfaceHigh, cursor: "pointer",
                color: sel ? T.success : T.textSecondary, fontSize: 13, fontWeight: 600, textAlign: "left",
                transition: "all 0.15s",
              }}>
                {sel ? "✓ " : ""}{d}
              </button>
            );
          })}
        </div>
      </Field>
    </div>
  );
}

// ── Phase 3: Team ────────────────────────────────────────────────────────────
const ROLES = ["Lead Assessor", "Pentest Engineer", "Cloud Specialist", "Mobile Specialist", "Report Author", "Project Manager"];

function TeamPhase({ data, onChange }) {
  const up = (k, v) => onChange({ ...data, [k]: v });
  const [member, setMember] = useState({ name: "", role: ROLES[0], focus: "" });
  const team = data.team || [];

  const add = () => {
    if (!member.name) return;
    onChange({ ...data, team: [...team, { ...member, id: Date.now() }] });
    setMember({ name: "", role: ROLES[0], focus: "" });
  };

  return (
    <div>
      <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: T.textPrimary }}>Assign the team</h3>
      <p style={{ color: T.textSecondary, fontSize: 14, marginBottom: 24 }}>Who's working on this engagement and in what capacity.</p>

      <div style={{ background: T.surfaceHigh, borderRadius: 12, border: `1.5px solid ${T.border}`, padding: 16, marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
          <input style={inputStyle} placeholder="Name" value={member.name} onChange={e => setMember(m => ({ ...m, name: e.target.value }))} />
          <select style={inputStyle} value={member.role} onChange={e => setMember(m => ({ ...m, role: e.target.value }))}>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
          <input style={inputStyle} placeholder="Focus area (optional)" value={member.focus} onChange={e => setMember(m => ({ ...m, focus: e.target.value }))} />
        </div>
        <button onClick={add} style={{ padding: "9px 20px", background: T.accent, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
          + Add Member
        </button>
      </div>

      {team.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {team.map((m, i) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: T.surfaceHigh, borderRadius: 10, border: `1px solid ${T.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#fff", flexShrink: 0 }}>
                {m.name[0]?.toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: T.textPrimary }}>{m.name}</div>
                <div style={{ fontSize: 12, color: T.textSecondary }}>{m.role}{m.focus ? ` · ${m.focus}` : ""}</div>
              </div>
              <button onClick={() => onChange({ ...data, team: team.filter((_, j) => j !== i) })}
                style={{ padding: "4px 10px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textDim, cursor: "pointer", fontSize: 12 }}>Remove</button>
            </div>
          ))}
        </div>
      )}

      <Field label="Point of Contact (Client Side)">
        <input style={inputStyle} value={data.clientPOC || ""} onChange={e => up("clientPOC", e.target.value)} placeholder="Name, title, email / Slack" />
      </Field>
      <Field label="Emergency Escalation Path">
        <input style={inputStyle} value={data.escalation || ""} onChange={e => up("escalation", e.target.value)} placeholder="e.g. CISO direct line for critical findings" />
      </Field>
    </div>
  );
}

// ── Phase 4: AI Plan ─────────────────────────────────────────────────────────
function PlanPhase({ intake, scope, timeline, teamData, plan, loading, onGenerate }) {
  const [tab, setTab] = useState("plan");
  const planSections = plan ? parsePlan(plan) : null;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div>
          <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: T.textPrimary }}>Assessment Plan</h3>
          <p style={{ color: T.textSecondary, fontSize: 14, margin: 0 }}>Claude generates your full plan from all inputs.</p>
        </div>
        {!loading && (
          <button onClick={onGenerate} style={{
            padding: "10px 20px", background: T.accent, color: "#fff", border: "none",
            borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 13,
            boxShadow: `0 0 16px ${T.accent}44`,
          }}>
            {plan ? "↺ Regenerate" : "✦ Generate Plan"}
          </button>
        )}
      </div>

      {loading && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "56px 0", gap: 16 }}>
          <div style={{ position: "relative", width: 56, height: 56 }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", border: `3px solid ${T.border}`, borderTopColor: T.accent, animation: "spin 0.9s linear infinite", position: "absolute" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🛡</div>
          </div>
          <div style={{ color: T.textSecondary, fontSize: 14 }}>Building your assessment plan…</div>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {!loading && !plan && (
        <div style={{ textAlign: "center", padding: "48px 0", color: T.textDim }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: T.textSecondary }}>Your plan will appear here</div>
          <div style={{ fontSize: 13, marginTop: 6 }}>Click Generate Plan to continue</div>
        </div>
      )}

      {!loading && plan && (
        <div>
          {/* Tab bar */}
          <div style={{ display: "flex", gap: 4, marginBottom: 20, background: T.surfaceHigh, borderRadius: 10, padding: 4 }}>
            {["plan", "raw"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "8px", borderRadius: 8, border: "none",
                background: tab === t ? T.accent : "transparent",
                color: tab === t ? "#fff" : T.textSecondary,
                fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
              }}>
                {t === "plan" ? "📌 Structured View" : "📄 Raw Output"}
              </button>
            ))}
          </div>

          {tab === "plan" && planSections && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {planSections.map((s, i) => (
                <div key={i} style={{ background: T.surfaceHigh, borderRadius: 12, border: `1px solid ${T.border}`, overflow: "hidden" }}>
                  <div style={{ padding: "12px 18px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{s.icon}</span>
                    <span style={{ fontWeight: 800, fontSize: 14, color: T.textPrimary, letterSpacing: "-0.01em" }}>{s.title}</span>
                  </div>
                  <div style={{ padding: "14px 18px", fontSize: 13, color: T.textSecondary, lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{s.content}</div>
                </div>
              ))}
            </div>
          )}

          {tab === "raw" && (
            <div style={{
              background: T.bg, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20,
              fontFamily: "'Courier New', monospace", fontSize: 12.5, color: "#A0AABF",
              lineHeight: 1.8, whiteSpace: "pre-wrap", maxHeight: 480, overflowY: "auto",
            }}>
              {plan}
            </div>
          )}

          <button onClick={() => { navigator.clipboard.writeText(plan); }}
            style={{ marginTop: 16, padding: "9px 18px", borderRadius: 8, border: `1px solid ${T.border}`, background: T.surfaceHigh, color: T.textSecondary, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>
            Copy Raw Plan
          </button>
        </div>
      )}
    </div>
  );
}

// ── Plan section parser ───────────────────────────────────────────────────────
const SECTION_ICONS = {
  "executive": "📊", "overview": "📊", "objective": "🎯", "scope": "🗺",
  "timeline": "📅", "schedule": "📅", "phase": "🔄", "methodology": "🔬",
  "team": "👥", "resource": "👥", "checklist": "✅", "test": "🧪",
  "risk": "⚠️", "rule": "📏", "deliverable": "📦", "reporting": "📝",
  "communication": "💬", "tool": "🛠",
};

function parsePlan(text) {
  const lines = text.split("\n");
  const sections = [];
  let current = null;

  for (const line of lines) {
    const heading = line.match(/^#{1,3}\s+(.+)/) || (line.match(/^[A-Z][A-Z\s]{4,}$/) ? [null, line] : null);
    if (heading) {
      if (current) sections.push(current);
      const title = heading[1].trim();
      const icon = Object.entries(SECTION_ICONS).find(([k]) => title.toLowerCase().includes(k))?.[1] || "📌";
      current = { title, icon, content: "" };
    } else if (current) {
      current.content += line + "\n";
    }
  }
  if (current) sections.push(current);
  return sections.length > 0 ? sections : [{ title: "Assessment Plan", icon: "📋", content: text }];
}

// ── Chat sidebar ──────────────────────────────────────────────────────────────
function ChatSidebar({ context, open, onClose }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm here to help refine your assessment plan. Ask me anything — methodology questions, timeline concerns, tool recommendations, or scope clarifications." }
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || thinking) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(m => [...m, { role: "user", text: userMsg }]);
    setThinking(true);

    const contextStr = `Assessment context: ${JSON.stringify(context, null, 2)}`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: `You are an expert security assessment consultant helping plan a security engagement. Here is the current assessment context:\n\n${contextStr}\n\nAnswer questions concisely and practically. Be specific to the engagement details provided.`,
          messages: [
            ...messages.filter(m => m.role !== "system").map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text })),
            { role: "user", content: userMsg }
          ],
        }),
      });
      const data = await res.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Sorry, I couldn't generate a response.";
      setMessages(m => [...m, { role: "assistant", text: reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: "Error connecting to Claude. Please try again." }]);
    } finally {
      setThinking(false);
    }
  };

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", right: 0, top: 0, bottom: 0, width: 380,
      background: T.surface, borderLeft: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column", zIndex: 100,
      boxShadow: "-8px 0 32px rgba(0,0,0,0.4)",
    }}>
      <div style={{ padding: "18px 20px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: T.textPrimary }}>Plan Assistant</div>
          <div style={{ fontSize: 11, color: T.textSecondary }}>Ask anything about this engagement</div>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: T.textDim, cursor: "pointer", fontSize: 20, lineHeight: 1 }}>×</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "88%", padding: "10px 14px", borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
              background: m.role === "user" ? T.accent : T.surfaceHigh,
              color: T.textPrimary, fontSize: 13, lineHeight: 1.65,
              border: m.role === "user" ? "none" : `1px solid ${T.border}`,
            }}>
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div style={{ display: "flex", gap: 4, padding: "10px 14px", background: T.surfaceHigh, borderRadius: "14px 14px 14px 4px", width: "fit-content", border: `1px solid ${T.border}` }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: T.textDim, animation: `bounce 1.2s ${i * 0.2}s infinite` }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ padding: "14px 16px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 8 }}>
        <input style={{ ...inputStyle, flex: 1, padding: "9px 12px" }} value={input}
          onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask about methodology, tools, timeline…" />
        <button onClick={send} disabled={thinking || !input.trim()}
          style={{ padding: "9px 14px", background: T.accent, color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 14, opacity: thinking ? 0.6 : 1 }}>
          ↑
        </button>
      </div>

      <style>{`@keyframes bounce { 0%,80%,100% { transform:translateY(0) } 40% { transform:translateY(-6px) } }`}</style>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState(0);
  const [intake, setIntake] = useState({});
  const [scope, setScope] = useState({});
  const [timeline, setTimeline] = useState({});
  const [teamData, setTeamData] = useState({});
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const context = { intake, scope, timeline, team: teamData };

  const generate = async () => {
    setLoading(true);
    const type = ASSESSMENT_TYPES.find(t => t.id === intake.type);
    const prompt = `You are a senior security assessment consultant. Create a detailed, professional assessment plan for the following engagement.

ENGAGEMENT DETAILS:
Client: ${intake.client || "N/A"}
Engagement: ${intake.name || "N/A"}
Assessment Type: ${type?.label || intake.type || "N/A"}
Objectives: ${intake.objectives || "N/A"}
Constraints: ${intake.constraints || "None specified"}

SCOPE:
Targets: ${(scope.targets || []).join(", ") || "N/A"}
Environment: ${scope.env || "N/A"}
Authentication: ${scope.auth || "N/A"}
Out of Scope: ${scope.outOfScope || "None specified"}
Rules of Engagement: ${scope.rules || "Standard"}

TIMELINE:
Kickoff: ${timeline.kickoff || "TBD"}
Testing End: ${timeline.testEnd || "TBD"}
Draft Report Due: ${timeline.draftDue || "TBD"}
Final Report Due: ${timeline.finalDue || "TBD"}
Effort: ${timeline.effort || "TBD"} person-days
Deliverables: ${(timeline.deliverables || []).join(", ") || "Standard report"}

TEAM:
${(teamData.team || []).map(m => `${m.name} — ${m.role}${m.focus ? ` (${m.focus})` : ""}`).join("\n") || "TBD"}
Client POC: ${teamData.clientPOC || "TBD"}
Escalation: ${teamData.escalation || "TBD"}

Please generate a comprehensive assessment plan with these sections:
# Executive Overview
# Objectives & Success Criteria
# Scope & Boundaries
# Methodology & Approach
# Phase-by-Phase Testing Schedule
# Team Roles & Responsibilities
# Tooling & Infrastructure Checklist
# Risk Management & Rules of Engagement
# Deliverables & Reporting Schedule
# Communication Plan

Be specific, actionable, and tailored to the engagement type. Include relevant testing techniques, tools, and checkpoints.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "Error generating plan.";
      setPlan(text);
    } catch {
      setPlan("Error generating plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const canNext = () => {
    if (phase === 0) return !!(intake.client && intake.type);
    if (phase === 1) return !!(scope.targets?.length || scope.env);
    return true;
  };

  const phaseData = [intake, scope, timeline, teamData, {}];
  const phaseSetters = [setIntake, setScope, setTimeline, setTeamData, () => {}];

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", paddingRight: chatOpen ? 380 : 0, transition: "padding-right 0.3s" }}>
      {/* Top bar */}
      <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, #7C3AED)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🛡</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 16, color: T.textPrimary, letterSpacing: "-0.02em" }}>AssessmentPlanner</div>
            <div style={{ fontSize: 11, color: T.textDim }}>AI-powered security assessment workflow</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {intake.type && <Pill color={T.accent}>{ASSESSMENT_TYPES.find(t => t.id === intake.type)?.label || intake.type}</Pill>}
          <button onClick={() => setChatOpen(o => !o)} style={{
            padding: "8px 16px", background: chatOpen ? T.accent : T.surfaceHigh,
            color: chatOpen ? "#fff" : T.textSecondary,
            border: `1.5px solid ${chatOpen ? T.accent : T.border}`,
            borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700,
            transition: "all 0.15s",
          }}>
            💬 Assistant
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "36px 24px" }}>
        <PhaseBar current={phase} />

        <div style={{ background: T.surface, borderRadius: 16, border: `1px solid ${T.border}`, padding: "32px 36px", boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}>
          {phase === 0 && <IntakePhase data={intake} onChange={setIntake} />}
          {phase === 1 && <ScopePhase data={scope} onChange={setScope} />}
          {phase === 2 && <TimelinePhase data={timeline} onChange={setTimeline} />}
          {phase === 3 && <TeamPhase data={teamData} onChange={setTeamData} />}
          {phase === 4 && <PlanPhase intake={intake} scope={scope} timeline={timeline} teamData={teamData} plan={plan} loading={loading} onGenerate={generate} />}

          {/* Nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32, paddingTop: 24, borderTop: `1px solid ${T.border}` }}>
            <button onClick={() => setPhase(p => Math.max(0, p - 1))} disabled={phase === 0}
              style={{ padding: "10px 22px", borderRadius: 8, border: `1.5px solid ${T.border}`, background: "transparent", color: phase === 0 ? T.textDim : T.textSecondary, cursor: phase === 0 ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 600 }}>
              ← Back
            </button>

            <div style={{ display: "flex", gap: 4 }}>
              {PHASES.map((_, i) => (
                <div key={i} style={{ width: i === phase ? 20 : 6, height: 6, borderRadius: 3, background: i <= phase ? T.accent : T.border, transition: "all 0.2s" }} />
              ))}
            </div>

            {phase < 4 ? (
              <button onClick={() => setPhase(p => Math.min(4, p + 1))} disabled={!canNext()}
                style={{ padding: "10px 24px", borderRadius: 8, border: "none", background: canNext() ? T.accent : T.surfaceHigh, color: canNext() ? "#fff" : T.textDim, cursor: canNext() ? "pointer" : "not-allowed", fontSize: 14, fontWeight: 700, boxShadow: canNext() ? `0 0 12px ${T.accent}55` : "none", transition: "all 0.15s" }}>
                Next →
              </button>
            ) : (
              <button onClick={() => { setPhase(0); setIntake({}); setScope({}); setTimeline({}); setTeamData({}); setPlan(""); }}
                style={{ padding: "10px 20px", borderRadius: 8, border: `1.5px solid ${T.border}`, background: "transparent", color: T.textSecondary, cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
                New Plan
              </button>
            )}
          </div>
        </div>
      </div>

      <ChatSidebar context={context} open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}
