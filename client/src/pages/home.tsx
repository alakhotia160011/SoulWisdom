import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Filter,
  Gauge,
  Globe2,
  Microscope,
  Network,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const labs = [
  {
    name: "OpenAI",
    focus: "Frontier alignment, reasoning, safety systems",
    location: "San Francisco, USA",
    signals: "New interpretability release this week",
    activity: 92,
  },
  {
    name: "Anthropic",
    focus: "Constitutional AI, red teaming, long-context models",
    location: "San Francisco, USA",
    signals: "Model context window expansion announced",
    activity: 88,
  },
  {
    name: "DeepMind",
    focus: "Agentic planning, science-first benchmarks, math",
    location: "London, UK",
    signals: "GFlowNet follow-up preprint expected",
    activity: 84,
  },
  {
    name: "Meta FAIR",
    focus: "Open-source LLMs, speech, evaluation science",
    location: "Menlo Park, USA",
    signals: "New Llama inference optimizations in review",
    activity: 79,
  },
  {
    name: "Mistral",
    focus: "Efficient LLMs, sparse mixtures, distillation",
    location: "Paris, France",
    signals: "Mixture-of-experts cookbook updated",
    activity: 76,
  },
];

const researchCatalog = [
  {
    title: "Mechanistic interpretability with sparse autoencoders",
    lab: "OpenAI",
    type: "Paper",
    date: "2025-02-11",
    area: "Interpretability",
    stage: "Preprint",
    summary:
      "Reconstructs latent circuits in GPT-style models using sparse autoencoders and causal ablations.",
    tags: ["interpretability", "circuits", "safety"],
  },
  {
    title: "Long-context retrieval without quadratic cost",
    lab: "Anthropic",
    type: "Blog",
    date: "2025-02-09",
    area: "Scaling",
    stage: "Production",
    summary: "Presents a chunk routing system for 500k-token contexts with live evaluations on safety prompts.",
    tags: ["long-context", "routing", "safety"],
  },
  {
    title: "Agentic planning benchmarks for embodied reasoning",
    lab: "DeepMind",
    type: "Dataset",
    date: "2025-02-05",
    area: "Agents",
    stage: "Beta",
    summary: "Releases a suite of multi-step embodied tasks with interpretability probes and evaluator harnesses.",
    tags: ["agents", "evaluation", "benchmarks"],
  },
  {
    title: "Llama Guard 3: policy-driven content filters",
    lab: "Meta FAIR",
    type: "Paper",
    date: "2025-02-01",
    area: "Safety",
    stage: "Production",
    summary: "Introduces a modular enforcement layer that separates policy writing, enforcement, and audit trails.",
    tags: ["safety", "policy", "moderation"],
  },
  {
    title: "Sparse mixture distillation for small devices",
    lab: "Mistral",
    type: "Technical Report",
    date: "2025-01-30",
    area: "Efficiency",
    stage: "Preprint",
    summary: "Shows how experts can be pruned and distilled while preserving routing patterns for edge deployment.",
    tags: ["moe", "distillation", "edge"],
  },
  {
    title: "Safety evals with human-in-the-loop appeals",
    lab: "Anthropic",
    type: "Benchmark",
    date: "2025-01-28",
    area: "Evaluation",
    stage: "Beta",
    summary: "Adds appeal workflows to red-teaming benchmarks with clear separation of system, model, and policy errors.",
    tags: ["evaluation", "red-teaming", "governance"],
  },
];

const releaseTimeline = [
  {
    date: "Feb 14",
    title: "Model spec 2.0 alignment addendum",
    lab: "OpenAI",
    type: "Policy",
    detail: "Updated spec for public inference APIs and third-party safety adapters.",
  },
  {
    date: "Feb 18",
    title: "Safety-scaled dataset cards",
    lab: "Anthropic",
    type: "Docs",
    detail: "Transparent documentation for crowd-sourced safety datasets with governance metadata.",
  },
  {
    date: "Feb 24",
    title: "Mixture-of-experts cookbook v2",
    lab: "Mistral",
    type: "Guide",
    detail: "Production recipes for routing, distillation, and guardrails in MoE systems.",
  },
  {
    date: "Feb 27",
    title: "New agentic science benchmark",
    lab: "DeepMind",
    type: "Benchmark",
    detail: "Structured lab protocols for multi-step reasoning and replanning under uncertainty.",
  },
];

const liveSignals = [
  {
    title: "Paper drop expected",
    detail: "Internal seminar on automated interpretability methods leaked to public calendar.",
    lab: "OpenAI",
    status: "Likely",
  },
  {
    title: "Benchmark updates",
    detail: "Anthropic preparing expanded red-team slices for healthcare and elections.",
    lab: "Anthropic",
    status: "Confirmed",
  },
  {
    title: "Toolkit refresh",
    detail: "DeepMind engineers teasing a new decision-transformer toolkit with composable evaluators.",
    lab: "DeepMind",
    status: "Watching",
  },
];

const areas = ["All", "Safety", "Interpretability", "Scaling", "Agents", "Evaluation", "Efficiency"];
const stages = ["All", "Preprint", "Beta", "Production"];

export default function Home() {
  const [selectedArea, setSelectedArea] = useState("All");
  const [selectedStage, setSelectedStage] = useState("All");
  const [selectedLab, setSelectedLab] = useState("All");
  const [query, setQuery] = useState("");

  const filteredResearch = useMemo(() => {
    return researchCatalog.filter((item) => {
      const matchesArea = selectedArea === "All" || item.area === selectedArea;
      const matchesStage = selectedStage === "All" || item.stage === selectedStage;
      const matchesLab = selectedLab === "All" || item.lab === selectedLab;
      const matchesQuery =
        query.trim().length === 0 ||
        `${item.title} ${item.summary} ${item.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase());

      return matchesArea && matchesStage && matchesLab && matchesQuery;
    });
  }, [query, selectedArea, selectedLab, selectedStage]);

  const totalPapers = researchCatalog.length;
  const activeLabs = labs.length;
  const upcomingReleases = releaseTimeline.length;

  return (
    <div className="min-h-screen bg-earth-50 text-earth-900">
      <header className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-earth-50 to-emerald-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(56,189,248,0.15),transparent_25%),radial-gradient(circle_at_90%_10%,rgba(16,185,129,0.18),transparent_25%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-16 pt-12 md:px-10">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <div className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 shadow-sm ring-1 ring-slate-200">
              <Sparkles className="h-4 w-4 text-sky-600" />
              <span className="font-medium">AI Research Monitor</span>
            </div>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">Live</span>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3 md:max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-100">
                <Bell className="h-4 w-4" />
                Daily frontier lab intelligence
              </div>
              <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
                Track the fastest-moving AI research in one control center
              </h1>
              <p className="text-lg text-slate-700">
                Compare releases, safety work, interpretability drops, and benchmarks across leading labs without
                hunting through scattered blogs and preprints.
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-slate-700">
                <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Curated by domain experts
                </span>
                <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">
                  <Rocket className="h-4 w-4 text-sky-600" />
                  Updated continuously
                </span>
                <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">
                  <Gauge className="h-4 w-4 text-amber-600" />
                  Safety + capability coverage
                </span>
              </div>
            </div>

            <div className="w-full max-w-md rounded-2xl bg-white/90 p-5 shadow-lg ring-1 ring-slate-200">
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">Monitored labs</p>
                  <p className="text-2xl font-semibold text-slate-900">{activeLabs}</p>
                </div>
                <div className="rounded-full bg-sky-100 p-2 text-sky-600">
                  <Globe2 className="h-5 w-5" />
                </div>
              </div>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="font-medium">Tracked outputs</span>
                  <span className="text-slate-900">{totalPapers} releases</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="font-medium">Upcoming events</span>
                  <span className="text-slate-900">{upcomingReleases}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="font-medium">Alert streams</span>
                  <span className="flex items-center gap-1 text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" /> Active
                  </span>
                </div>
              </div>
              <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-white shadow-sm transition hover:bg-sky-700">
                <Bell className="h-4 w-4" />
                Subscribe to daily digest
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:px-10">
        <section className="grid gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:grid-cols-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Search research
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-10 w-full bg-transparent text-sm text-slate-800 outline-none"
                placeholder="Find model specs, evals, or interpretability work"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Focus area</label>
            <div className="flex flex-wrap gap-2">
              {areas.map((area) => (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`rounded-full px-3 py-1 text-sm transition ring-1 ring-slate-200 ${
                    selectedArea === area
                      ? "bg-sky-600 text-white ring-sky-600"
                      : "bg-slate-50 text-slate-700 hover:bg-white"
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Lab + Stage</label>
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedLab}
                onChange={(e) => setSelectedLab(e.target.value)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
              >
                <option value="All">All labs</option>
                {labs.map((lab) => (
                  <option key={lab.name} value={lab.name}>
                    {lab.name}
                  </option>
                ))}
              </select>
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
              >
                {stages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
              <button className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200">
                <Filter className="h-4 w-4" />
                Clear noise
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Latest releases</p>
                <h2 className="text-xl font-semibold text-slate-900">Cross-lab research stream</h2>
              </div>
              <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-100">
                {filteredResearch.length} items
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {filteredResearch.map((item) => (
                <article
                  key={`${item.title}-${item.lab}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      {item.lab}
                    </span>
                    <span className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-100">
                      {item.area}
                    </span>
                  </div>
                  <div className="py-3">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-sky-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-700">{item.summary}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span className="rounded-full bg-white px-2 py-1 ring-1 ring-slate-200">{item.type}</span>
                    <span className="rounded-full bg-white px-2 py-1 ring-1 ring-slate-200">{item.stage}</span>
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 ring-1 ring-slate-200">
                      <CalendarClock className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-900/90 px-2 py-1 text-white">
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto inline-flex items-center gap-1 text-sky-700">
                      View note <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Upcoming</p>
                  <h3 className="text-lg font-semibold text-slate-900">Release calendar</h3>
                </div>
                <CalendarClock className="h-5 w-5 text-sky-600" />
              </div>
              <div className="mt-3 space-y-3">
                {releaseTimeline.map((release) => (
                  <div
                    key={`${release.date}-${release.title}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span className="font-semibold text-slate-900">{release.date}</span>
                      <span className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-100">
                        {release.lab}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{release.title}</p>
                    <p className="text-sm text-slate-700">{release.detail}</p>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-100">
                      <Rocket className="h-3.5 w-3.5" />
                      {release.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white shadow-md">
              <div className="flex items-center gap-2 text-amber-200">
                <TrendingUp className="h-4 w-4" />
                Signal desk
              </div>
              <h3 className="mt-2 text-xl font-semibold">Live intelligence</h3>
              <p className="text-sm text-slate-200">Quick takes on what may drop soon.</p>
              <div className="mt-4 space-y-3">
                {liveSignals.map((signal) => (
                  <div key={`${signal.lab}-${signal.title}`} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="flex items-center justify-between text-sm text-slate-200">
                      <span className="font-semibold text-white">{signal.lab}</span>
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                        {signal.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white">{signal.title}</p>
                    <p className="text-sm text-slate-200">{signal.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Lab coverage</p>
                <h3 className="text-xl font-semibold text-slate-900">Who we monitor</h3>
              </div>
              <Network className="h-5 w-5 text-sky-600" />
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {labs.map((lab) => (
                <div
                  key={lab.name}
                  className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{lab.name}</p>
                      <p className="text-xs text-slate-600">{lab.location}</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      Activity {lab.activity}%
                    </span>
                  </div>
                  <p className="text-sm text-slate-700">{lab.focus}</p>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                    <Microscope className="h-4 w-4" /> {lab.signals}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <ExternalLink className="h-4 w-4" /> View policy tracker
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Governance-ready</p>
                  <h3 className="text-xl font-semibold text-slate-900">Risk & readiness</h3>
                </div>
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="mt-4 space-y-3">
                {["Safety", "Interpretability", "Evaluations", "Open releases"].map((stream) => (
                  <div key={stream} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
                    <div className="h-10 w-10 rounded-full bg-sky-100 text-sky-600">
                      <div className="flex h-full items-center justify-center font-semibold">{stream[0]}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{stream}</p>
                      <p className="text-xs text-slate-600">Latest audited artifacts and mitigation notes.</p>
                    </div>
                    <div className="text-xs font-semibold text-emerald-600">Updated</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-md">
              <div className="flex items-center gap-2 text-amber-200">
                <Globe2 className="h-4 w-4" />
                Distribution
              </div>
              <h3 className="mt-2 text-xl font-semibold">Get the weekly brief</h3>
              <p className="text-sm text-slate-200">
                Concise updates with links to papers, benchmarks, specs, and internal notes.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <input
                  placeholder="you@organization.com"
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-300 focus:border-white/40 focus:outline-none"
                />
                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  <Bell className="h-4 w-4" />
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Operational views</p>
              <h3 className="text-xl font-semibold text-slate-900">Control center</h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Built for policy, security, and research teams
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {["Spec tracker", "Model releases", "Eval runs", "Safety playbooks"].map((tile) => (
              <div
                key={tile}
                className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{tile}</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-600" />
                </div>
                <p className="text-xs text-slate-600">
                  Compact view of artifacts, red-team notes, and change history grouped by lab.
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-sm text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-2 text-slate-800">
            <Network className="h-5 w-5 text-sky-600" />
            <span className="font-semibold">AI Research Monitor</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <span className="flex items-center gap-2 text-slate-700">
              <CalendarClock className="h-4 w-4 text-emerald-600" /> Updated daily
            </span>
            <span className="flex items-center gap-2 text-slate-700">
              <ExternalLink className="h-4 w-4 text-sky-600" />
              Aggregating safety, capability, and governance artifacts
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
