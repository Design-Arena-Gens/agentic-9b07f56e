"use client";

import { useMemo, useState } from "react";

const scorecards = [
  {
    label: "North Star",
    value: "ARR $2.4M",
    change: "+18% MoM",
    tone: "text-emerald-400",
  },
  {
    label: "Activation",
    value: "68% Trial → Value",
    change: "+9 pts",
    tone: "text-sky-400",
  },
  {
    label: "Acquisition Cost",
    value: "$74 CAC",
    change: "-12% QoQ",
    tone: "text-amber-400",
  },
  {
    label: "LTV:CAC",
    value: "5.7×",
    change: "+0.8 uplift",
    tone: "text-rose-400",
  },
];

const funnel = [
  { stage: "Top of Funnel", metric: "Intent Leads", value: 4200, uplift: 16 },
  { stage: "Product Qualified", metric: "PQAs", value: 1320, uplift: 11 },
  { stage: "Sales Qualified", metric: "SQAs", value: 420, uplift: 7 },
  { stage: "Customers", metric: "Won Logos", value: 210, uplift: 5 },
];

const missionDeck = [
  {
    title: "Neural Launch Ramp",
    description:
      "Deploy AI-generated playbooks that personalize onboarding journeys by ICP segment.",
    lever: "Automation Depth",
    difficulty: "Medium",
    outcome: "+14% activation velocity",
  },
  {
    title: "Signal Surge",
    description:
      "Blend product telemetry with audience intent to auto-prioritize outbound strike teams.",
    lever: "Revenue Ops",
    difficulty: "Hard",
    outcome: "-18% sales cycle length",
  },
  {
    title: "Momentum Loop",
    description:
      "Gamify referrals with dynamic rewards as customers unlock feature mastery tiers.",
    lever: "Lifecycle",
    difficulty: "Easy",
    outcome: "+22% multi-seat expansion",
  },
];

const leagueTable = [
  {
    squad: "Growth Architects",
    score: 945,
    icon: "🚀",
    streak: "+6",
    focus: "Acquisition + Activation",
  },
  {
    squad: "Retention Guild",
    score: 902,
    icon: "🛡️",
    streak: "+3",
    focus: "Onboarding + Adoption",
  },
  {
    squad: "Monetization Lab",
    score: 876,
    icon: "🧪",
    streak: "+4",
    focus: "Expansion + Pricing",
  },
  {
    squad: "Narrative Ops",
    score: 854,
    icon: "🎯",
    streak: "+2",
    focus: "Brand + Demand",
  },
];

const channelBenchmarks = [
  {
    channel: "AI Outbound Pods",
    cta: "Spin Strategy",
    cpl: "$41",
    velocity: "8.2 days",
    confidence: 86,
  },
  {
    channel: "Narrative Engine Webinars",
    cta: "Clone Flow",
    cpl: "$58",
    velocity: "11.5 days",
    confidence: 74,
  },
  {
    channel: "Partner Ecosystem Nodes",
    cta: "Activate",
    cpl: "$63",
    velocity: "15.2 days",
    confidence: 71,
  },
  {
    channel: "Product-Led Trials",
    cta: "Optimize",
    cpl: "$32",
    velocity: "6.8 days",
    confidence: 90,
  },
];

const radarAxes = [
  { label: "Acquisition", value: 0.76 },
  { label: "Activation", value: 0.68 },
  { label: "Retention", value: 0.82 },
  { label: "Revenue", value: 0.71 },
  { label: "Advocacy", value: 0.64 },
  { label: "Product Fit", value: 0.88 },
];

export default function Home() {
  const [monthlySpend, setMonthlySpend] = useState(18000);
  const [automationDepth, setAutomationDepth] = useState(65);
  const [retentionBoost, setRetentionBoost] = useState(20);

  const projection = useMemo(() => {
    const baseLeads = 3500;
    const efficiency = 1 + automationDepth / 150;
    const retentionLift = 1 + retentionBoost / 200;
    const spendLift = monthlySpend / 15000;
    const upr = baseLeads * efficiency * spendLift * retentionLift;
    const predictedArr = Math.round(upr * 2.4);
    const payback = Math.max(2.4 - automationDepth / 75 - retentionBoost / 120, 0.8);

    return {
      leads: Math.round(upr),
      mrr: Math.round(predictedArr / 12),
      arr: predictedArr,
      payback: payback.toFixed(1),
      composite: Math.round(
        (automationDepth * 0.4 + retentionBoost * 0.35 + (monthlySpend / 30000) * 100 * 0.25) /
          1.1,
      ),
    };
  }, [automationDepth, monthlySpend, retentionBoost]);

  const radarPolygon = radarAxes
    .map(({ value }, index) => {
      const angle = (Math.PI * 2 * index) / radarAxes.length - Math.PI / 2;
      const radius = value * 90;
      const x = 100 + Math.cos(angle) * radius;
      const y = 100 + Math.sin(angle) * radius;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 pb-16 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="from-primary/20 to-transparent absolute inset-0 bg-gradient-to-br blur-3xl" />
        <div className="from-cyan-500/10 via-transparent to-transparent absolute inset-y-0 -left-32 w-96 rounded-full bg-gradient-radial blur-3xl" />
        <div className="from-emerald-400/10 via-transparent to-transparent absolute inset-y-0 -right-32 w-96 rounded-full bg-gradient-radial blur-3xl" />
      </div>

      <header className="relative mx-auto max-w-6xl px-6 pt-16 sm:px-10">
        <div className="flex max-w-4xl flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
            Pulseboard
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            AI SaaS Marketing Game Dashboard
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            Command a living go-to-market sim where squads experiment, win resource multipliers,
            and push your neural SaaS flywheel forward. Track momentum, spin up new plays, and
            monitor the impact in real time.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full bg-white/5 px-4 py-1">AI Growth League · Season 04</span>
            <span className="rounded-full bg-white/5 px-4 py-1">Real-time telemetry</span>
            <span className="rounded-full bg-white/5 px-4 py-1">Scenario sandbox</span>
          </div>
        </div>
      </header>

      <main className="relative mx-auto mt-12 grid max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-[1.6fr_1fr]">
        <section className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {scorecards.map((card) => (
              <article
                key={card.label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-white/30"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{card.label}</p>
                <div className="mt-3 flex items-baseline justify-between">
                  <p className="text-2xl font-semibold text-white">{card.value}</p>
                  <span className={`text-sm font-semibold ${card.tone}`}>{card.change}</span>
                </div>
              </article>
            ))}
          </div>

          <section className="grid gap-6 rounded-2xl border border-white/10 bg-[#050b17]/80 p-6 shadow-2xl shadow-cyan-500/5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">Growth Simulator</h2>
                <p className="text-sm text-slate-400">
                  Tune your game sliders to predict lead flow, ARR, and cash efficiency.
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                Composite score · {projection.composite}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <label className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                  Monthly Spend
                  <span className="text-emerald-300">${monthlySpend.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={45000}
                  step={1000}
                  value={monthlySpend}
                  onChange={(event) => setMonthlySpend(Number(event.target.value))}
                  className="accent-emerald-400"
                />
                <p className="text-xs text-slate-400">Budget fueling acquisition squads.</p>
              </label>

              <label className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                  Automation Depth
                  <span className="text-sky-300">{automationDepth}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={automationDepth}
                  onChange={(event) => setAutomationDepth(Number(event.target.value))}
                  className="accent-sky-400"
                />
                <p className="text-xs text-slate-400">Coverage of AI playbooks across lifecycle.</p>
              </label>

              <label className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                  Retention Boost
                  <span className="text-rose-300">{retentionBoost}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={retentionBoost}
                  onChange={(event) => setRetentionBoost(Number(event.target.value))}
                  className="accent-rose-400"
                />
                <p className="text-xs text-slate-400">Projected impact of loyalty mechanics.</p>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <dl className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                <dt className="text-xs uppercase text-emerald-300">Forecast Leads</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">
                  {projection.leads.toLocaleString()}
                </dd>
                <p className="mt-1 text-xs text-emerald-200/80">AI-qualified marketing intake</p>
              </dl>
              <dl className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-4">
                <dt className="text-xs uppercase text-sky-300">Projected MRR</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">
                  ${projection.mrr.toLocaleString()}
                </dd>
                <p className="mt-1 text-xs text-sky-200/80">After pipeline efficiency</p>
              </dl>
              <dl className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <dt className="text-xs uppercase text-amber-300">ARR</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">
                  ${projection.arr.toLocaleString()}
                </dd>
                <p className="mt-1 text-xs text-amber-200/80">Hyperscale growth target</p>
              </dl>
              <dl className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
                <dt className="text-xs uppercase text-rose-300">Payback Window</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">
                  {projection.payback} months
                </dd>
                <p className="mt-1 text-xs text-rose-200/80">Cash efficiency checkpoint</p>
              </dl>
            </div>
          </section>

          <section className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">Funnel Diagnostics</h2>
                <p className="text-sm text-slate-400">
                  Where squads are stacking multipliers across the go-to-market flywheel.
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                AI anomaly detection active
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {funnel.map((step) => (
                <article
                  key={step.stage}
                  className="rounded-xl border border-white/10 bg-slate-900/40 p-4"
                >
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <p>{step.stage}</p>
                    <span className="text-emerald-300">+{step.uplift}%</span>
                  </div>
                  <div className="mt-3 text-3xl font-semibold text-white">
                    {step.value.toLocaleString()}
                  </div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    {step.metric}
                  </p>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-emerald-500"
                      style={{ width: `${Math.min(step.value / 45, 100)}%` }}
                      aria-label={`${step.value} ${step.metric}`}
                    />
                  </div>
                </article>
              ))}

              <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-900/60 p-5">
                <header>
                  <h3 className="text-lg font-semibold text-white">Flywheel Radar</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Weighted average growth pulse across core levers.
                  </p>
                </header>
                <div className="mt-6 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 200 200" className="h-44 w-44 text-white/30">
                    {[0.4, 0.6, 0.8, 1].map((ring) => (
                      <polygon
                        key={ring}
                        points={radarAxes
                          .map((_, index) => {
                            const angle = (Math.PI * 2 * index) / radarAxes.length - Math.PI / 2;
                            const radius = ring * 90;
                            const x = 100 + Math.cos(angle) * radius;
                            const y = 100 + Math.sin(angle) * radius;
                            return `${x},${y}`;
                          })
                          .join(" ")}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        opacity={0.3}
                      />
                    ))}
                    <polygon
                      points={radarPolygon}
                      className="fill-emerald-400/30 stroke-emerald-300/70"
                      strokeWidth={1.5}
                    />
                  </svg>
                  <ul className="mt-4 grid w-full gap-2 text-xs text-slate-300 sm:grid-cols-3">
                    {radarAxes.map((axis) => (
                      <li key={axis.label} className="flex items-center justify-between rounded bg-white/5 px-2 py-1">
                        <span>{axis.label}</span>
                        <span className="font-medium text-emerald-200">
                          {(axis.value * 100).toFixed(0)}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </section>
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-white">Squad League Standings</h2>
            <p className="mt-1 text-xs text-slate-400">
              Crew momentum scores are recalculated every 6 hours using AI adjudicators.
            </p>
            <ul className="mt-4 space-y-3">
              {leagueTable.map((row) => (
                <li
                  key={row.squad}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-slate-900/60 px-3 py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{row.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{row.squad}</p>
                      <p className="text-xs text-slate-400">{row.focus}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-white">{row.score}</p>
                    <p className="text-xs font-semibold text-emerald-300">{row.streak}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/20 to-slate-900/80 p-6">
            <h2 className="text-lg font-semibold text-white">Mission Deck</h2>
            <p className="mt-1 text-xs text-slate-400">
              Activate a play to unlock compounding boosts and bonus energy for your crew.
            </p>
            <div className="mt-4 space-y-4">
              {missionDeck.map((mission) => (
                <article
                  key={mission.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-emerald-400/50"
                >
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    <span>{mission.lever}</span>
                    <span className="text-emerald-300">{mission.difficulty}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white">{mission.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{mission.description}</p>
                  <p className="mt-3 text-xs font-semibold text-emerald-300">{mission.outcome}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Channel Benchmarks</h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                Live Feed
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {channelBenchmarks.map((channel) => (
                <article
                  key={channel.channel}
                  className="rounded-xl border border-white/5 bg-slate-900/60 px-4 py-3"
                >
                  <div className="flex items-center justify-between text-sm text-white">
                    <p className="font-semibold">{channel.channel}</p>
                    <button className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/40">
                      {channel.cta}
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
                    <p>
                      CPL <span className="font-semibold text-white">{channel.cpl}</span>
                    </p>
                    <p>
                      Velocity{" "}
                      <span className="font-semibold text-white">{channel.velocity}</span>
                    </p>
                    <p>
                      Confidence{" "}
                      <span className="font-semibold text-emerald-300">
                        {channel.confidence}%
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </main>

      <section className="relative mx-auto mt-10 max-w-6xl px-6 sm:px-10">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-white">Action Log · Last Sync</h2>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
              AI Agents · 2m ago
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "Dynamic Pricing Mesh",
                detail: "Monetization Lab deployed AI bundling experiment targeting enterprise.",
                badge: "Impact +9%",
              },
              {
                title: "Predictive Intent Surge",
                detail: "Narrative Ops launched content drop after anomaly detection ping.",
                badge: "Momentum +12",
              },
              {
                title: "Companion Playbooks",
                detail: "Retention Guild shipped onboarding nudges to keep new seats engaged.",
                badge: "Churn -4.1 pts",
              },
            ].map((event) => (
              <article
                key={event.title}
                className="rounded-xl border border-white/10 bg-slate-900/60 p-4"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{event.title}</span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                    {event.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-200">{event.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
