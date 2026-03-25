"use client";

import { useEffect, useRef, useState, useCallback, forwardRef } from "react";

// ─── KEYFRAMES ────────────────────────────────────────────────────────────────
const KEYFRAMES = `
@keyframes spin    { to { transform: rotate(360deg); } }
@keyframes spinSlow { to { transform: rotate(360deg); } }
@keyframes pulse   { 0%,100% { opacity:1; } 50% { opacity:0.35; } }
@keyframes drawDown { from { height: 0px } to { height: 100px } }
@keyframes bounce  { 0%,100% { transform:translateY(0); } 50% { transform:translateY(8px); } }
@keyframes scanLine { 0% { top: 0%; } 100% { top: 100%; } }
@keyframes ripple  { 0%{ transform:scale(0.7); opacity:0.8; } 100%{ transform:scale(1.8); opacity:0; } }
@keyframes ping    { 0%{ transform:scale(1); opacity:0.9; } 100%{ transform:scale(2.2); opacity:0; } }
@keyframes dash    { to{ stroke-dashoffset: 0; } }
@keyframes fillBar { from{ width:0% } to{ width: var(--target-w); } }
@keyframes countUp { from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:translateY(0); } }
@keyframes float1  { 0%,100%{ transform:translateY(0px); } 50% { transform:translateY(-10px); } }
@keyframes float2  { 0%,100%{ transform:translateY(0px); } 50% { transform:translateY(8px); } }
@keyframes orbitX  {
  0%  { transform: rotate(0deg)   translateX(52px) rotate(0deg); }
  100%{ transform: rotate(360deg) translateX(52px) rotate(-360deg); }
}
@keyframes orbitY  {
  0%  { transform: rotate(90deg)  translateX(52px) rotate(-90deg); }
  100%{ transform: rotate(450deg) translateX(52px) rotate(-450deg); }
}
@keyframes connPulse { 0%,100%{stroke-opacity:0.25;} 50%{stroke-opacity:0.8;} }
@keyframes chartBar { from{height:0} to{height:var(--bh);} }
@keyframes lineGrow  { from{stroke-dashoffset:200} to{stroke-dashoffset:0} }
@keyframes fadeInUp { from{opacity:0;transform:translateY(12px);} to{opacity:1;transform:translateY(0);} }
@keyframes nodeIn   { from{opacity:0;transform:scale(0.4);} to{opacity:1;transform:scale(1);} }
@keyframes markerSlide { from{left:0%} to{left:var(--ml);} }
@keyframes glow     { 0%,100%{box-shadow:0 0 8px rgba(201,168,76,0.3);} 50%{box-shadow:0 0 22px rgba(201,168,76,0.7);} }
`;

// ─── GOLD/NAVY TOKENS ─────────────────────────────────────────────────────────
const G  = "#C9A84C";
const G2 = "#9B7E36";
const N  = "#0A0F2C";
const W  = "rgba(248,248,248,0.85)";
const WD = "rgba(248,248,248,0.4)";

// ═══════════════════════════════════════════════════════════════════════════════
// PANEL 01 — DIAGNOSTIC: Scanning radar + leaking revenue nodes
// ═══════════════════════════════════════════════════════════════════════════════
function Panel01({ active }: { active: boolean }) {
  const nodes = [
    { label: "CRM",      x: "28%", y: "22%", leak: true,  delay: 0.1 },
    { label: "ADS",      x: "68%", y: "18%", leak: false, delay: 0.3 },
    { label: "LEADS",    x: "18%", y: "55%", leak: true,  delay: 0.5 },
    { label: "EMAIL",    x: "72%", y: "52%", leak: false, delay: 0.2 },
    { label: "WEBSITE",  x: "48%", y: "72%", leak: true,  delay: 0.4 },
    { label: "SALES",    x: "35%", y: "42%", leak: false, delay: 0.0 },
  ];

  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden" }}>
      {/* Subtle grid bg */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:`linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)`,
        backgroundSize:"40px 40px",
      }} />

      {/* Radar rings */}
      {[1,2,3].map(r => (
        <div key={r} style={{
          position:"absolute", top:"50%", left:"50%",
          width: r*140, height: r*140,
          borderRadius:"50%",
          border:`1px solid rgba(201,168,76,${0.25 - r*0.06})`,
          transform:"translate(-50%,-50%)",
          animation: active ? `pulse ${1.8 + r*0.4}s ease-in-out infinite` : "none",
          animationDelay:`${r*0.3}s`,
        }} />
      ))}

      {/* Rotating scan line */}
      {active && (
        <div style={{
          position:"absolute", top:"50%", left:"50%",
          width:"50%", height:1,
          background:`linear-gradient(to right, transparent, ${G})`,
          transformOrigin:"left center",
          animation:"spin 3s linear infinite",
        }} />
      )}

      {/* Centre dot */}
      <div style={{
        position:"absolute", top:"50%", left:"50%",
        width:10, height:10, borderRadius:"50%",
        background: G, transform:"translate(-50%,-50%)",
        animation: active ? "glow 2s ease-in-out infinite" : "none",
      }} />

      {/* Nodes */}
      {nodes.map((nd, i) => (
        <div key={i} style={{
          position:"absolute", left: nd.x, top: nd.y,
          transform:"translate(-50%,-50%)",
          opacity: active ? 1 : 0,
          animation: active ? `nodeIn 0.5s ease-out ${nd.delay + 0.4}s both` : "none",
        }}>
          {/* Leak ripple */}
          {nd.leak && active && (
            <div style={{
              position:"absolute", top:"50%", left:"50%",
              width:36, height:36, borderRadius:"50%",
              border:`1px solid rgba(220,50,50,0.7)`,
              transform:"translate(-50%,-50%)",
              animation:"ping 1.4s ease-out infinite",
              animationDelay:`${i*0.25}s`,
            }} />
          )}

          <div style={{
            width:36, height:36, borderRadius:"50%",
            background: nd.leak ? "rgba(220,50,50,0.15)" : "rgba(201,168,76,0.12)",
            border:`1.5px solid ${nd.leak ? "rgba(220,50,50,0.8)" : G}`,
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <span style={{ fontSize:7, fontFamily:"var(--font-body,DM Sans,sans-serif)",
              color: nd.leak ? "#EF4444" : G, letterSpacing:"0.05em", fontWeight:700 }}>
              {nd.label}
            </span>
          </div>
        </div>
      ))}

      {/* Scan-line horizontal sweep */}
      {active && (
        <div style={{
          position:"absolute", left:0, right:0, height:1,
          background:`linear-gradient(to right, transparent, ${G}, transparent)`,
          animation:"scanLine 2.5s ease-in-out infinite",
          opacity:0.5,
        }} />
      )}

      {/* Legend */}
      <div style={{
        position:"absolute", bottom:24, left:"50%", transform:"translateX(-50%)",
        display:"flex", gap:20, alignItems:"center",
        opacity: active ? 1 : 0, transition:"opacity 0.6s ease 0.8s",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <div style={{width:8,height:8,borderRadius:"50%",background:"#EF4444",opacity:0.8}} />
          <span style={{ fontSize:9, fontFamily:"var(--font-body,DM Sans,sans-serif)", color:WD, letterSpacing:"0.1em" }}>LEAKING</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <div style={{width:8,height:8,borderRadius:"50%",background:G}} />
          <span style={{ fontSize:9, fontFamily:"var(--font-body,DM Sans,sans-serif)", color:WD, letterSpacing:"0.1em" }}>HEALTHY</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PANEL 02 — STRUCTURE: 90-Day Timeline blueprint wireframe
// ═══════════════════════════════════════════════════════════════════════════════
function Panel02({ active }: { active: boolean }) {
  const milestones = [
    { day:"Day 01", label:"Audit Complete",  kpi:"Revenue Map",         delay:0.1 },
    { day:"Day 14", label:"Blueprint Ready", kpi:"KPI Framework",       delay:0.3 },
    { day:"Day 30", label:"Systems Live",    kpi:"Pipeline +40%",       delay:0.5 },
    { day:"Day 60", label:"Team Integrated", kpi:"Close Rate +28%",     delay:0.7 },
    { day:"Day 90", label:"At Full Velocity",kpi:"ROI Measurable",      delay:0.9 },
  ];

  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"40px 40px" }}>
      
      {/* Blueprint heading */}
      <div style={{
        opacity: active ? 1 : 0, transition:"opacity 0.5s ease",
        marginBottom:28, textAlign:"center",
      }}>
        <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
          letterSpacing:"0.35em", color:G, textTransform:"uppercase" }}>
          90-DAY EXECUTION BLUEPRINT
        </p>
      </div>

      {/* Timeline track */}
      <div style={{ position:"relative", width:"100%", maxWidth:320 }}>
        {/* Track line */}
        <div style={{
          position:"absolute", left:20, top:0, bottom:0, width:1,
          background:`linear-gradient(to bottom, ${G}, transparent)`,
          opacity:0.3,
        }} />

        {/* Moving progress marker */}
        {active && (
          <div style={{
            position:"absolute", left:14, top:0,
            width:12, height:12, borderRadius:"50%",
            background:G, zIndex:3,
            animation:"float1 3s ease-in-out infinite",
            boxShadow:`0 0 16px ${G}`,
          }} />
        )}

        {milestones.map((m, i) => (
          <div key={i} style={{
            display:"flex", alignItems:"flex-start", gap:20,
            marginBottom: i < milestones.length - 1 ? 28 : 0,
            opacity: active ? 1 : 0,
            animation: active ? `fadeInUp 0.5s ease-out ${m.delay + 0.2}s both` : "none",
          }}>
            {/* Node */}
            <div style={{ flexShrink:0, marginTop:2, position:"relative", zIndex:2 }}>
              <div style={{
                width:8, height:8, borderRadius:"50%",
                background: i < 2 ? G : "transparent",
                border:`1.5px solid ${G}`,
                marginLeft:17,
              }} />
            </div>

            <div style={{ flex:1 }}>
              <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
                letterSpacing:"0.2em", color:G, textTransform:"uppercase", margin:"0 0 2px" }}>
                {m.day}
              </p>
              <p style={{ fontFamily:"var(--font-display,Cormorant Garamond,serif)", fontSize:16,
                color:W, margin:"0 0 4px", fontWeight:600, lineHeight:1.2 }}>
                {m.label}
              </p>
              <div style={{
                display:"inline-block",
                background:"rgba(201,168,76,0.1)", border:`1px solid rgba(201,168,76,0.3)`,
                padding:"2px 8px",
              }}>
                <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
                  color:G, letterSpacing:"0.1em" }}>
                  {m.kpi}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PANEL 03 — DEPLOYMENT: Team integration orbit / node network
// ═══════════════════════════════════════════════════════════════════════════════
function Panel03({ active }: { active: boolean }) {
  const outerNodes = [
    { label:"OPS",    angle:0   },
    { label:"SALES",  angle:60  },
    { label:"TECH",   angle:120 },
    { label:"COPY",   angle:180 },
    { label:"DATA",   angle:240 },
    { label:"MEDIA",  angle:300 },
  ];

  return (
    <div style={{ width:"100%", height:"100%", position:"relative",
      display:"flex", alignItems:"center", justifyContent:"center" }}>

      {/* Rotating orbiting dots */}
      {active && (
        <div style={{ position:"absolute", width:"100%", height:"100%",
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          {["5s","7s","11s"].map((dur, i) => (
            <div key={i} style={{
              position:"absolute",
              width: 8 + i*2, height: 8 + i*2,
              borderRadius:"50%",
              background: `rgba(201,168,76,${0.7 - i*0.2})`,
              animation:`orbitX ${dur} linear infinite`,
              animationDelay:`${i * 1.5}s`,
              boxShadow:`0 0 ${6+i*2}px ${G}`,
            }} />
          ))}
        </div>
      )}

      {/* Spokes SVG */}
      <svg style={{ position:"absolute", width:"100%", height:"100%", top:0, left:0 }}
        viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
        {outerNodes.map((nd, i) => {
          const rad = (nd.angle * Math.PI) / 180;
          const r   = 120;
          const cx  = 200 + r * Math.cos(rad);
          const cy  = 200 + r * Math.sin(rad);
          return (
            <line key={i}
              x1={200} y1={200} x2={cx} y2={cy}
              stroke={G} strokeWidth={0.8}
              strokeOpacity={active ? 0.35 : 0}
              style={{ transition:`stroke-opacity 0.5s ease ${i*0.1}s` }}
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>

      {/* Outer ring nodes */}
      {outerNodes.map((nd, i) => {
        const rad = (nd.angle * Math.PI) / 180;
        const r   = 120;
        const cx  = 50 + (50 + r * Math.cos(rad) / 4);
        const cy  = 50 + (50 + r * Math.sin(rad) / 4);
        return (
          <div key={i} style={{
            position:"absolute",
            left:`${50 + (r / 400 * 100) * Math.cos(rad)}%`,
            top: `${50 + (r / 400 * 100) * Math.sin(rad)}%`,
            transform:"translate(-50%,-50%)",
            opacity: active ? 1 : 0,
            animation: active ? `nodeIn 0.4s ease-out ${i*0.15 + 0.3}s both` : "none",
          }}>
            <div style={{
              width:46, height:46, borderRadius:"50%",
              background:"rgba(201,168,76,0.08)",
              border:`1px solid rgba(201,168,76,0.5)`,
              display:"flex", alignItems:"center", justifyContent:"center",
              animation: active ? "pulse 2.5s ease-in-out infinite" : "none",
              animationDelay:`${i*0.3}s`,
            }}>
              <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
                color:G, letterSpacing:"0.1em", fontWeight:700 }}>
                {nd.label}
              </span>
            </div>
          </div>
        );
      })}

      {/* Centre "MICROAD" hub */}
      <div style={{
        position:"relative", zIndex:5,
        width:80, height:80, borderRadius:"50%",
        background:`linear-gradient(135deg, rgba(201,168,76,0.2), rgba(155,126,54,0.1))`,
        border:`2px solid ${G}`,
        display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
        animation: active ? `glow 2s ease-in-out infinite` : "none",
        opacity: active ? 1 : 0,
        transition:"opacity 0.5s ease",
      }}>
        <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
          color:G, letterSpacing:"0.1em", fontWeight:700 }}>MICRO</span>
        <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
          color:G, letterSpacing:"0.1em", fontWeight:700 }}>AD</span>
      </div>

      {/* Status label */}
      <div style={{
        position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)",
        opacity: active ? 1 : 0, transition:"opacity 0.8s ease 0.7s",
        textAlign:"center",
      }}>
        <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
          letterSpacing:"0.25em", color:G, textTransform:"uppercase" }}>
          ● EMBEDDED &amp; LIVE
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PANEL 04 — RESULTS: Live performance dashboard mockup
// ═══════════════════════════════════════════════════════════════════════════════
function Panel04({ active }: { active: boolean }) {
  const metrics = [
    { label:"Close Rate",  value:"+31%", bar:72 },
    { label:"Pipeline",    value:"+48%", bar:88 },
    { label:"CAC",         value:"-22%", bar:55 },
    { label:"LTV",         value:"+63%", bar:95 },
  ];

  const chartPoints = [
    [0,80], [20,65], [35,58], [50,70], [65,45], [80,30], [98,15],
  ];
  const pathD = chartPoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0] * 2.8} ${p[1] * 1.3}`)
    .join(" ");

  return (
    <div style={{ width:"100%", height:"100%", position:"relative",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"32px 36px" }}>

      {/* Dashboard card */}
      <div style={{
        width:"100%", maxWidth:320,
        background:"rgba(30,38,66,0.7)",
        border:`1px solid rgba(201,168,76,0.25)`,
        borderRadius:4,
        opacity: active ? 1 : 0,
        transition:"opacity 0.6s ease",
        overflow:"hidden",
      }}>
        {/* Header bar */}
        <div style={{
          background:"rgba(201,168,76,0.08)",
          borderBottom:`1px solid rgba(201,168,76,0.15)`,
          padding:"10px 16px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
            letterSpacing:"0.2em", color:G, textTransform:"uppercase" }}>
            Performance Dashboard
          </span>
          <div style={{ display:"flex", gap:5 }}>
            {[G, WD, "rgba(239,68,68,0.5)"].map((c,i) => (
              <div key={i} style={{width:6,height:6,borderRadius:"50%",background:c}} />
            ))}
          </div>
        </div>

        {/* Chart area */}
        <div style={{ padding:"16px 16px 8px", position:"relative" }}>
          <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
            letterSpacing:"0.15em", color:WD, textTransform:"uppercase", marginBottom:8 }}>
            Revenue Trend — 90 Days
          </p>
          <svg viewBox="0 0 280 110" style={{ width:"100%", height:80 }}>
            {/* Area fill */}
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={G} stopOpacity="0.25" />
                <stop offset="100%" stopColor={G} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={pathD + " L 274 130 L 0 130 Z"}
              fill="url(#chartGrad)"
              opacity={active ? 1 : 0}
              style={{ transition:"opacity 0.8s ease 0.4s" }}
            />
            <path
              d={pathD}
              fill="none" stroke={G} strokeWidth={1.5}
              strokeDasharray={300} strokeDashoffset={active ? 0 : 300}
              style={{ transition:"stroke-dashoffset 1.4s ease 0.3s" }}
            />
            {/* Dot at end */}
            {active && (
              <circle cx={274} cy={20} r={4} fill={G}
                style={{ animation:"pulse 1.5s ease-in-out infinite" }} />
            )}
          </svg>
        </div>

        {/* Metric bars */}
        <div style={{ padding:"0 16px 16px" }}>
          {metrics.map((m, i) => (
            <div key={i} style={{
              marginBottom: i < metrics.length - 1 ? 10 : 0,
              opacity: active ? 1 : 0,
              animation: active ? `fadeInUp 0.4s ease-out ${0.4 + i*0.15}s both` : "none",
            }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
                  color:WD, letterSpacing:"0.05em" }}>
                  {m.label}
                </span>
                <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:10,
                  color:G, fontWeight:700 }}>
                  {m.value}
                </span>
              </div>
              <div style={{ height:3, background:"rgba(201,168,76,0.12)", borderRadius:2 }}>
                <div style={{
                  height:"100%", borderRadius:2,
                  background:`linear-gradient(to right, ${G}, ${G2})`,
                  width: active ? `${m.bar}%` : "0%",
                  transition:`width 1.2s ease ${0.5 + i*0.15}s`,
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Live indicator */}
        <div style={{
          borderTop:`1px solid rgba(201,168,76,0.12)`,
          padding:"8px 16px",
          display:"flex", alignItems:"center", gap:8,
        }}>
          <div style={{
            width:6, height:6, borderRadius:"50%",
            background:"#22C55E",
            animation: active ? "pulse 1.2s ease-in-out infinite" : "none",
          }} />
          <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:8,
            color:WD, letterSpacing:"0.12em", textTransform:"uppercase" }}>
            LIVE — Last updated 2s ago
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Panel map ─────────────────────────────────────────────────────────────────
const PANELS = [Panel01, Panel02, Panel03, Panel04];

// ─── STEP DATA ─────────────────────────────────────────────────────────────────
const STEPS = [
  {
    id: 0,
    number: "01",
    tag: "DIAGNOSTIC AUDIT",
    headline: "Stop Guessing.",
    subheadline: "Start Measuring.",
    body: "Before a single strategy is drawn, we audit your infrastructure to find exactly where revenue is leaking. No assumptions. No generic templates.",
    deliverable: "Revenue Leakage Map",
  },
  {
    id: 1,
    number: "02",
    tag: "TACTICAL BLUEPRINT",
    headline: "The Roadmap.",
    subheadline: "Before We Touch Go.",
    body: "Strategy is worthless without a structured execution plan. We build your 90-Day Blueprint with hard KPIs assigned to every milestone and every stakeholder.",
    deliverable: "90-Day Execution Plan + KPI Framework",
  },
  {
    id: 2,
    number: "03",
    tag: "EMBEDDED IMPLEMENTATION",
    headline: "We Don't Leave",
    subheadline: "The Room.",
    body: "This is where MicroAD differs. Our team integrates directly with yours — building, training, and deploying until the system is live, stable, and performing.",
    deliverable: "Active Deployment + Team Integration",
    highlight: "Unlike traditional consultants, we measure success by your KPIs — not our billable hours.",
  },
  {
    id: 3,
    number: "04",
    tag: "MEASURABLE OPTIMIZATION",
    headline: "We Optimize.",
    subheadline: "You Scale.",
    body: "We don't stop at launch. Using your custom Performance Dashboard, we track every metric, refine every system, and hand over a team equipped to sustain and grow results.",
    deliverable: "Live Performance Dashboard + Handover Framework",
  },
];

const ANTI_FLUFF = [
  { bad: "Hand over a PDF and wish you luck.",     good: "Embed with your team to hit KPIs together." },
  { bad: "Bill hours regardless of results.",       good: "Tie our success to your measurable outcomes." },
  { bad: "Disappear after the strategy deck.",      good: "Stay until the system is live and stable." },
];

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function ExecutionSteps() {
  const [currentStep, setCurrentStep]   = useState(0);
  const [titleVisible, setTitleVisible] = useState(false);
  const [dividerAnim, setDividerAnim]   = useState(false);
  const [activeSteps, setActiveSteps]   = useState([false, false, false, false]);
  const [drawLines,   setDrawLines]     = useState([false, false, false, false]);
  const [antiVisible, setAntiVisible]   = useState(false);
  const [antiRows,    setAntiRows]      = useState([false, false, false]);

  const titleRef    = useRef<HTMLDivElement>(null);
  const stepRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const antiRef     = useRef<HTMLDivElement>(null);
  const isMobile    = useRef(false);
  const prevPanel   = useRef(0);

  useEffect(() => {
    const chk = () => { isMobile.current = window.innerWidth < 768; };
    chk();
    window.addEventListener("resize", chk);
    return () => window.removeEventListener("resize", chk);
  }, []);

  // Title observer
  useEffect(() => {
    if (!titleRef.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTitleVisible(true);
        setTimeout(() => setDividerAnim(true), 400);
      }
    }, { threshold: 0.1 });
    obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  // Step observers
  useEffect(() => {
    const obs: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const o = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setCurrentStep(idx);
          setActiveSteps(prev => { const n=[...prev]; n[idx]=true; return n; });
          setDrawLines(prev  => { const n=[...prev]; n[idx]=true; return n; });
        }
      }, { threshold: isMobile.current ? 0.2 : 0.4 });
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach(o => o.disconnect());
  }, []);

  // Anti-fluff observer
  useEffect(() => {
    if (!antiRef.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setAntiVisible(true);
        ANTI_FLUFF.forEach((_, i) => {
          setTimeout(() => setAntiRows(prev => { const n=[...prev]; n[i]=true; return n; }), i*120);
        });
      }
    }, { threshold: 0.2 });
    obs.observe(antiRef.current);
    return () => obs.disconnect();
  }, []);

  const ActivePanel = PANELS[currentStep];

  return (
    <>
      <style>{KEYFRAMES}</style>
      <section id="execution" style={{ background: N, minHeight:"400vh", position:"relative" }}>

        {/* ── TITLE ── */}
        <div ref={titleRef} style={{
          textAlign:"center", padding:"120px 24px 80px", position:"relative", zIndex:10,
        }}>
          <p style={{
            fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:10,
            letterSpacing:"0.3em", color:G, textTransform:"uppercase", marginBottom:16,
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(20px)",
            transition:"opacity 0.8s ease-out, transform 0.8s ease-out",
          }}>THE SYSTEM</p>
          <h2 style={{
            fontFamily:"var(--font-display,Cormorant Garamond,serif)",
            fontSize:"clamp(40px,7vw,72px)", fontWeight:700, color:"#F8F8F8", lineHeight:1.1,
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(28px)",
            transition:"opacity 0.8s ease-out 0.15s, transform 0.8s ease-out 0.15s",
          }}>Precision. By Design.</h2>
          <div style={{
            margin:"28px auto 0", height:1, width:80, background:G,
            transformOrigin:"left center",
            transform: dividerAnim ? "scaleX(1)" : "scaleX(0)",
            transition:"transform 0.8s ease-out",
          }} />
        </div>

        {/* ── STICKY LAYOUT ── */}
        <div style={{ display:"flex", alignItems:"flex-start" }}>

          {/* LEFT — STICKY PANEL */}
          <div className="execution-left" style={{
            position:"sticky", top:0, height:"100vh", width:"45%", flexShrink:0,
            display:"flex", flexDirection:"column", overflow:"hidden",
          }}>
            {/* Animated panel — swap by currentStep */}
            <div style={{ flex:1, position:"relative" }}>
              {PANELS.map((Panel, i) => (
                <div key={i} style={{
                  position:"absolute", inset:0,
                  opacity: currentStep === i ? 1 : 0,
                  transition:"opacity 0.4s ease",
                  pointerEvents: currentStep === i ? "auto" : "none",
                }}>
                  <Panel active={currentStep === i && activeSteps[i]} />
                </div>
              ))}
            </div>

            {/* Step dots */}
            <div style={{
              display:"flex", gap:12, justifyContent:"center",
              padding:"0 0 32px",
            }}>
              {STEPS.map((_, i) => (
                <div key={i} style={{
                  width: currentStep===i ? 10 : 6,
                  height: currentStep===i ? 10 : 6,
                  borderRadius:"50%",
                  background: currentStep===i ? G : "transparent",
                  border:`1px solid ${G}`,
                  transition:"all 0.35s ease",
                  transform: currentStep===i ? "scale(1.3)" : "scale(1)",
                }} />
              ))}
            </div>
          </div>

          {/* RIGHT — SCROLLING CARDS */}
          <div style={{ width:"55%", flexShrink:0 }}>

            {/* Steps 01 & 02 */}
            {[0,1].map(idx => (
              <StepCard key={idx} step={STEPS[idx]}
                active={activeSteps[idx]} drawLine={drawLines[idx]}
                ref={el => { stepRefs.current[idx] = el; }} />
            ))}

            {/* ANTI-FLUFF INTERLUDE */}
            <div ref={antiRef} style={{
              background:"#111827",
              borderTop:"1px solid rgba(201,168,76,0.2)",
              borderBottom:"1px solid rgba(201,168,76,0.2)",
              padding:"60px 60px 60px 0",
              opacity: antiVisible ? 1 : 0,
              transition:"opacity 0.6s ease",
            }}>
              <div style={{ display:"flex", gap:40 }}>
                {/* Others */}
                <div style={{ flex:1 }}>
                  <p style={{ fontFamily:"var(--font-display,Cormorant Garamond,serif)",
                    fontSize:28, fontStyle:"italic", color:"rgba(248,248,248,0.4)", marginBottom:28 }}>
                    What Others Do
                  </p>
                  {ANTI_FLUFF.map((r,i) => (
                    <div key={i} style={{
                      display:"flex", gap:10, alignItems:"flex-start", marginBottom:18,
                      opacity: antiRows[i] ? 1 : 0,
                      transform: antiRows[i] ? "translateY(0)" : "translateY(16px)",
                      transition:`opacity 0.5s ease ${i*100}ms, transform 0.5s ease ${i*100}ms`,
                    }}>
                      <span style={{ color:G, fontSize:16, flexShrink:0, marginTop:1 }}>✗</span>
                      <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:15,
                        color:"rgba(248,248,248,0.4)", textDecoration:"line-through",
                        textDecorationColor:"rgba(201,168,76,0.4)" }}>
                        {r.bad}
                      </span>
                    </div>
                  ))}
                </div>
                {/* Us */}
                <div style={{ flex:1 }}>
                  <p style={{ fontFamily:"var(--font-display,Cormorant Garamond,serif)",
                    fontSize:28, color:G, marginBottom:28 }}>
                    What We Do
                  </p>
                  {ANTI_FLUFF.map((r,i) => (
                    <div key={i} style={{
                      display:"flex", gap:10, alignItems:"flex-start", marginBottom:18,
                      opacity: antiRows[i] ? 1 : 0,
                      transform: antiRows[i] ? "translateY(0)" : "translateY(16px)",
                      transition:`opacity 0.5s ease ${i*100+60}ms, transform 0.5s ease ${i*100+60}ms`,
                    }}>
                      <span style={{ color:G, fontSize:16, flexShrink:0, marginTop:1 }}>✓</span>
                      <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)",
                        fontSize:15, color:"#F8F8F8" }}>
                        {r.good}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Steps 03 & 04 */}
            {[2,3].map(idx => (
              <StepCard key={idx} step={STEPS[idx]}
                active={activeSteps[idx]} drawLine={drawLines[idx]}
                ref={el => { stepRefs.current[idx] = el; }} />
            ))}

            {/* CTA bridge */}
            <div style={{
              minHeight:"40vh", display:"flex", flexDirection:"column",
              alignItems:"center", justifyContent:"center", paddingBottom:80, paddingRight:"60px",
            }}>
              <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:14,
                color:"rgba(248,248,248,0.6)", marginBottom:16 }}>
                Ready to start your Diagnostic?
              </p>
              <span style={{ fontSize:24, color:G, animation:"bounce 1.5s ease-in-out infinite",
                display:"inline-block" }}>↓</span>
            </div>
          </div>
        </div>

        {/* Exit fade */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0, height:120,
          background:`linear-gradient(to bottom, transparent, ${N})`,
          pointerEvents:"none",
        }} />
      </section>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 767px) {
          .execution-left { display: none !important; }
        }
        @media (min-width: 768px) and (max-width: 1024px) {
          .execution-left { width: 40% !important; }
        }
      `}</style>
    </>
  );
}

// ─── STEP CARD ─────────────────────────────────────────────────────────────────
interface StepCardProps {
  step: typeof STEPS[number];
  active: boolean;
  drawLine: boolean;
}

const StepCard = forwardRef<HTMLDivElement, StepCardProps>(function StepCard(
  { step, active, drawLine }, ref,
) {
  return (
    <div ref={ref} style={{
      minHeight:"100vh", display:"flex", alignItems:"center",
      padding:"80px 60px", position:"relative",
      opacity:  active ? 1 : 0,
      transform: active ? "translateX(0)" : "translateX(60px)",
      transition:"opacity 0.8s ease-out, transform 0.8s ease-out",
    }}>
      {/* Giant bg number */}
      <span style={{
        position:"absolute", top:"50%", left:40, transform:"translateY(-50%)",
        fontFamily:"var(--font-display,Cormorant Garamond,serif)",
        fontSize:"clamp(80px,12vw,120px)", fontWeight:700, lineHeight:1,
        background:`linear-gradient(135deg, ${G}, ${G2})`,
        WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
        opacity:0.15, userSelect:"none", pointerEvents:"none", zIndex:0,
      }}>{step.number}</span>

      <div style={{ position:"relative", zIndex:1, maxWidth:520 }}>
        {/* Tag */}
        <div style={{ display:"inline-block", border:`1px solid ${G}`,
          padding:"6px 16px", borderRadius:0, marginBottom:28 }}>
          <span style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
            letterSpacing:"0.25em", color:G, textTransform:"uppercase" }}>
            {step.tag}
          </span>
        </div>

        {/* Headlines */}
        <h3 style={{ fontFamily:"var(--font-display,Cormorant Garamond,serif)",
          fontSize:"clamp(36px,5vw,56px)", fontWeight:700, color:"#F8F8F8",
          lineHeight:1.1, margin:0 }}>
          {step.headline}
        </h3>
        <h3 style={{
          fontFamily:"var(--font-display,Cormorant Garamond,serif)",
          fontSize:"clamp(36px,5vw,56px)", fontWeight:700, lineHeight:1.1,
          margin:"0 0 24px",
          background:`linear-gradient(135deg, ${G}, ${G2})`,
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
        }}>{step.subheadline}</h3>

        {/* Body */}
        <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:16,
          color:"rgba(248,248,248,0.65)", lineHeight:1.7, maxWidth:420, marginBottom:32 }}>
          {step.body}
        </p>

        {/* Highlight (step 03 only) */}
        {"highlight" in step && step.highlight && (
          <div style={{
            background:"rgba(201,168,76,0.06)", border:"1px solid rgba(201,168,76,0.3)",
            borderRadius:0, padding:"20px 24px", marginBottom:32,
            display:"flex", gap:14, alignItems:"flex-start",
          }}>
            <span style={{ fontSize:20, color:G, flexShrink:0, marginTop:2 }}>≠</span>
            <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:14,
              color:"rgba(248,248,248,0.8)", lineHeight:1.6, margin:0 }}>
              {step.highlight}
            </p>
          </div>
        )}

        {/* Deliverable */}
        <div style={{
          background:"rgba(201,168,76,0.1)", borderLeft:`3px solid ${G}`,
          padding:"16px 20px", marginBottom:32,
        }}>
          <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:9,
            letterSpacing:"0.2em", color:G, textTransform:"uppercase", marginBottom:6 }}>
            DELIVERABLE
          </p>
          <p style={{ fontFamily:"var(--font-body,DM Sans,sans-serif)", fontSize:15,
            color:"#F8F8F8", margin:0 }}>
            {step.deliverable}
          </p>
        </div>

        {/* Progress line */}
        {step.id < 3 && (
          <div style={{
            width:1, height: drawLine ? 100 : 0,
            background:G,
            animation: drawLine ? "drawDown 1s ease-out forwards" : "none",
            marginLeft:2,
          }} />
        )}
      </div>
    </div>
  );
});
