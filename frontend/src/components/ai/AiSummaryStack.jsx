import { FaChartLine, FaGlobeAsia, FaLayerGroup, FaRobot } from "react-icons/fa";
import AiMetricTile from "./AiMetricTile";
import AiShellPanel from "./AiShellPanel";

function getSummaryHighlights(summary) {
  return summary?.bestFor || summary?.best_for || summary?.bullets || [];
}

export default function AiSummaryStack({ activeSummary, portfolioSummary, aiPlan }) {
  const activeHighlights = getSummaryHighlights(activeSummary);
  const plannerHighlights = getSummaryHighlights(aiPlan?.client_summary);

  return (
    <div className="grid gap-5">
      <AiShellPanel className="bg-gradient-to-br from-white/8 to-white/4">
        <p className="text-xs uppercase tracking-[0.32em] text-orange-200">Live recommendation summary</p>
        <h2 className="mt-3 text-2xl font-black text-white">{activeSummary.headline}</h2>
        <p className="mt-4 text-sm leading-6 text-slate-300">{activeSummary.summary}</p>
        <div className="mt-5 grid gap-3">
          {activeHighlights.map((item) => (
            <div
              key={item}
              className="rounded-[1.35rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
      </AiShellPanel>

      <div className="grid gap-4 sm:grid-cols-2">
        <AiMetricTile
          icon={FaLayerGroup}
          label="Total matches"
          value={portfolioSummary.totalMatches}
          helper="Packages currently aligned with the active filters."
        />
        <AiMetricTile
          icon={FaChartLine}
          label="Average rating"
          value={portfolioSummary.averageRating}
          helper="Travel quality level across the matching portfolio."
          tone="emerald"
        />
        <AiMetricTile
          icon={FaRobot}
          label="Average price"
          value={`Rs. ${portfolioSummary.averagePrice}`}
          helper="Mean spend across the visible recommendation pool."
          tone="cyan"
        />
        <AiMetricTile
          icon={FaGlobeAsia}
          label="Countries"
          value={portfolioSummary.countries}
          helper="Destination spread available for this client brief."
          tone="slate"
        />
      </div>

      <AiShellPanel>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-orange-200">AI delivery modules</p>
            <h3 className="mt-2 text-xl font-black text-white">Connected recommendation services</h3>
          </div>
          <span className="rounded-full bg-orange-500/15 px-3 py-2 text-xs font-semibold text-orange-100">
            {aiPlan?.modules?.length || 3} modules active
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(aiPlan?.modules || [
            "Recommendation scoring",
            "Client summary generation",
            "Budget matching"
          ]).map((module) => (
            <span key={module} className="rounded-full bg-slate-950/70 px-3 py-2 text-xs font-semibold text-slate-200">
              {module}
            </span>
          ))}
        </div>

        {aiPlan?.client_summary ? (
          <div className="mt-5 rounded-[1.4rem] border border-emerald-400/20 bg-emerald-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-200">Planner narrative</p>
            <h4 className="mt-2 text-lg font-bold text-white">{aiPlan.client_summary.headline}</h4>
            <p className="mt-3 text-sm leading-6 text-emerald-50">{aiPlan.client_summary.summary}</p>
            {plannerHighlights.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {plannerHighlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-950/35 px-3 py-2 text-xs font-semibold text-emerald-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </AiShellPanel>
    </div>
  );
}
