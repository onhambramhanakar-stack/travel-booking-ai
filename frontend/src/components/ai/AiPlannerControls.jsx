import { FaArrowRight, FaLayerGroup, FaRobot, FaSlidersH } from "react-icons/fa";
import AiShellPanel from "./AiShellPanel";

export default function AiPlannerControls({
  form,
  destinationOptions,
  quickScenarios,
  onFieldChange,
  onScenarioApply,
  onGenerate,
  onShowAll,
  onReset,
  loading
}) {
  return (
    <AiShellPanel className="overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-900/88 to-orange-500/12">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-3xl bg-orange-500 text-xl text-white shadow-lg shadow-orange-500/30">
          <FaRobot />
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-orange-200">Responsive AI planner</p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-[2.2rem]">Create a smarter client brief</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
            Tune destination, budget, and trip style, then let the recommendation engine build a client-ready
            shortlist with live package summaries.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.28em] text-slate-300">Destination</label>
          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/75 px-4 py-3">
            <input
              value={form.destination}
              placeholder="Search destination or leave empty for all packages"
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
              onChange={(event) => onFieldChange("destination", event.target.value)}
            />
          </div>
          <div className="travel-scroll flex gap-2 overflow-x-auto pb-1">
            {destinationOptions.slice(0, 10).map((destination) => (
              <button
                key={destination}
                type="button"
                onClick={() => onFieldChange("destination", destination)}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold transition ${
                  form.destination === destination
                    ? "bg-orange-500 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/15"
                }`}
              >
                {destination}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Stay length</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-orange-100">
                {form.days} days
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="7"
              step="1"
              value={form.days}
              onChange={(event) => onFieldChange("days", Number(event.target.value))}
              className="mt-4 w-full accent-orange-500"
            />
          </div>

          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Budget</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-orange-100">
                Rs. {form.budget}
              </span>
            </div>
            <input
              type="range"
              min="5500"
              max="15000"
              step="500"
              value={form.budget}
              onChange={(event) => onFieldChange("budget", Number(event.target.value))}
              className="mt-4 w-full accent-orange-500"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs uppercase tracking-[0.24em] text-slate-300">Client profile</span>
            <select
              className="rounded-[1.4rem] border border-white/10 bg-slate-950/75 px-4 py-3 text-white outline-none transition focus:border-orange-400"
              value={form.clientType}
              onChange={(event) => onFieldChange("clientType", event.target.value)}
            >
              <option value="commercial">Commercial</option>
              <option value="family">Family</option>
              <option value="couple">Couple</option>
              <option value="luxury">Luxury</option>
              <option value="adventure">Adventure</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs uppercase tracking-[0.24em] text-slate-300">Priority</span>
            <select
              className="rounded-[1.4rem] border border-white/10 bg-slate-950/75 px-4 py-3 text-white outline-none transition focus:border-orange-400"
              value={form.priority}
              onChange={(event) => onFieldChange("priority", event.target.value)}
            >
              <option value="balanced">Balanced</option>
              <option value="rating">Top rating</option>
              <option value="price">Price sensitive</option>
              <option value="speed">Short trip fit</option>
            </select>
          </label>
        </div>

        <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/70 p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-300">Scenario launcher</p>
              <p className="mt-1 text-sm text-slate-400">Use a preset to speed up the AI package shortlist.</p>
            </div>
          </div>
          <div className="travel-scroll mt-4 flex gap-2 overflow-x-auto pb-1">
            {quickScenarios.map((scenario) => (
              <button
                key={scenario.label}
                type="button"
                onClick={() => onScenarioApply(scenario)}
                className="shrink-0 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-white/15"
              >
                {scenario.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            {loading ? "Generating..." : "Generate recommendations"}
            <FaArrowRight />
          </button>

          <button
            type="button"
            onClick={onShowAll}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            <FaLayerGroup />
            Explore all packages
          </button>

          <button
            type="button"
            onClick={onReset}
            className="sm:col-span-2 xl:col-span-1 2xl:col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-slate-950/75 px-5 py-3 font-semibold text-slate-200 transition hover:bg-white/10"
          >
            <FaSlidersH />
            Reset brief
          </button>
        </div>
      </div>
    </AiShellPanel>
  );
}
