import Tilt from "react-parallax-tilt";
import { FaBolt, FaChartLine, FaClock, FaMoneyBillWave, FaStar, FaSuitcaseRolling } from "react-icons/fa";
import AiMetricTile from "./AiMetricTile";
import AiShellPanel from "./AiShellPanel";

export default function AiRecommendationSpotlight({ selectedPackage, aiPlan, activeSummary }) {
  const highlightReasons = selectedPackage?.reasons?.slice(0, 3) || [];
  const summaryLabel =
    selectedPackage?.summary ||
    "Generate recommendations to spotlight the strongest package with AI reasoning, pricing context, and client-fit notes.";

  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.01} transitionSpeed={1400} className="h-full">
        <AiShellPanel className="h-full overflow-hidden p-0">
          <div className="relative h-full min-h-[24rem]">
            <img
              src={
                selectedPackage?.image ||
                "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80"
              }
              alt={selectedPackage?.hotel || "AI travel recommendation"}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/48 to-slate-900/10"></div>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-orange-500/85 px-3 py-2 text-xs font-semibold text-white">
                  AI spotlight
                </span>
                {selectedPackage?.confidence ? (
                  <span className="rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white">
                    {selectedPackage.confidence} confidence
                  </span>
                ) : null}
              </div>

              <h2 className="mt-4 max-w-2xl text-3xl font-black text-white sm:text-[2.4rem]">
                {selectedPackage?.hotel || "Awaiting the next client brief"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">
                {selectedPackage
                  ? `${selectedPackage.destination}, ${selectedPackage.country} • ${selectedPackage.type} profile`
                  : activeSummary.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-100">
                {selectedPackage ? (
                  <>
                    <span className="rounded-full bg-slate-950/65 px-3 py-2">
                      <FaStar className="mr-1 inline" />
                      {selectedPackage.rating} rating
                    </span>
                    <span className="rounded-full bg-slate-950/65 px-3 py-2">
                      <FaSuitcaseRolling className="mr-1 inline" />
                      {selectedPackage.days} day stay
                    </span>
                    <span className="rounded-full bg-slate-950/65 px-3 py-2">Rs. {selectedPackage.price}</span>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </AiShellPanel>
      </Tilt>

      <div className="grid gap-4">
        <AiMetricTile
          icon={FaChartLine}
          label="Commercial score"
          value={selectedPackage ? selectedPackage.score : "--"}
          helper="Weighted from rating, value fit, duration match, and client profile."
        />
        <AiMetricTile
          icon={FaMoneyBillWave}
          label="Budget left"
          value={
            selectedPackage?.budgetLeft !== null && selectedPackage?.budgetLeft !== undefined
              ? `Rs. ${selectedPackage.budgetLeft}`
              : "Open"
          }
          helper="Remaining budget room once this package is selected."
          tone="emerald"
        />
        <AiMetricTile
          icon={FaClock}
          label="AI planner brief"
          value={selectedPackage ? `${selectedPackage.days} days` : "Ready"}
          helper={aiPlan?.plan || "The connected planner summary appears here after generation."}
          tone="cyan"
        />
      </div>

      <AiShellPanel className="xl:col-span-2">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-orange-200">Selected package insight</p>
            <h3 className="mt-2 text-2xl font-black text-white">
              {selectedPackage ? selectedPackage.hotel : "Pick a package"}
            </h3>
          </div>
          {selectedPackage?.confidence ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100">
              <FaBolt className="text-orange-200" />
              {selectedPackage.confidence} AI confidence
            </span>
          ) : null}
        </div>

        <p className="mt-4 text-sm leading-6 text-slate-300">{summaryLabel}</p>

        <div className="mt-5 grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-3">
            {highlightReasons.length ? (
              highlightReasons.map((reason) => (
                <div
                  key={reason}
                  className="rounded-[1.35rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-200"
                >
                  {reason}
                </div>
              ))
            ) : (
              <div className="rounded-[1.35rem] border border-dashed border-white/15 bg-slate-950/45 px-4 py-6 text-sm text-slate-300">
                Select a package to reveal the AI reasons behind the recommendation.
              </div>
            )}
          </div>

          <div className="grid gap-3">
            <div className="rounded-[1.35rem] border border-orange-400/20 bg-orange-500/10 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-orange-200">Tradeoff</p>
              <p className="mt-2 text-sm leading-6 text-orange-50">
                {selectedPackage?.tradeoff || "Tradeoff notes appear here for the selected recommendation."}
              </p>
            </div>

            <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/55 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-slate-300">Recommendation signal</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                {selectedPackage?.valueLabel || "Live package value and positioning signals will appear here."}
              </p>
            </div>
          </div>
        </div>
      </AiShellPanel>
    </div>
  );
}
