import { useDeferredValue, useMemo, useState, useTransition } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import AiPackageExplorer from "../components/ai/AiPackageExplorer";
import AiPlannerControls from "../components/ai/AiPlannerControls";
import AiRecommendationSpotlight from "../components/ai/AiRecommendationSpotlight";
import AiSummaryStack from "../components/ai/AiSummaryStack";
import packages from "../data/packages.json";
import {
  buildClientSummary,
  buildPortfolioSummary,
  rankPackages
} from "../data/recommendationEngine";

const quickScenarios = [
  {
    label: "Luxury city client",
    updates: {
      destination: "Dubai",
      days: 5,
      budget: 15000,
      clientType: "luxury",
      priority: "rating"
    }
  },
  {
    label: "Budget family break",
    updates: {
      destination: "Goa",
      days: 4,
      budget: 9000,
      clientType: "family",
      priority: "price"
    }
  },
  {
    label: "Fast commercial trip",
    updates: {
      destination: "New York",
      days: 2,
      budget: 12000,
      clientType: "commercial",
      priority: "speed"
    }
  },
  {
    label: "Romantic premium plan",
    updates: {
      destination: "Paris",
      days: 6,
      budget: 14000,
      clientType: "couple",
      priority: "rating"
    }
  }
];

export default function PlanTrip() {
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({
    destination: "",
    days: 4,
    budget: 12000,
    clientType: "commercial",
    priority: "balanced"
  });
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState(null);
  const [aiPlan, setAiPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [displayMode, setDisplayMode] = useState("recommended");
  const [selectedId, setSelectedId] = useState(null);
  const [sortMode, setSortMode] = useState("ai");
  const [resultSearch, setResultSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [minRating, setMinRating] = useState("all");

  const deferredSearch = useDeferredValue(resultSearch);
  const destinationOptions = useMemo(
    () => [...new Set(packages.map((item) => item.destination))],
    []
  );
  const typeOptions = useMemo(() => [...new Set(packages.map((item) => item.type))], []);

  const allMatches = useMemo(() => rankPackages(packages, form), [form]);
  const shortlist = useMemo(
    () => (results.length ? results : allMatches.slice(0, 6)),
    [results, allMatches]
  );
  const activeSummary = summary || buildClientSummary(shortlist, form);
  const portfolioSummary = useMemo(() => buildPortfolioSummary(allMatches), [allMatches]);

  const displayedPackages = useMemo(() => {
    const source = displayMode === "recommended" ? shortlist : allMatches;
    const keyword = deferredSearch.trim().toLowerCase();
    const minimumRating = minRating === "all" ? 0 : Number(minRating);

    let filtered = source.filter((item) => {
      if (!keyword) {
        return (typeFilter === "all" || item.type === typeFilter) && item.rating >= minimumRating;
      }

      const matchesKeyword = [item.hotel, item.destination, item.country, item.type]
        .join(" ")
        .toLowerCase()
        .includes(keyword);

      return matchesKeyword && (typeFilter === "all" || item.type === typeFilter) && item.rating >= minimumRating;
    });

    filtered = [...filtered].sort((left, right) => {
      if (sortMode === "price-low") {
        return left.price - right.price;
      }

      if (sortMode === "price-high") {
        return right.price - left.price;
      }

      if (sortMode === "rating") {
        return right.rating - left.rating;
      }

      if (sortMode === "duration") {
        return left.days - right.days;
      }

      return right.score - left.score;
    });

    return filtered;
  }, [allMatches, deferredSearch, displayMode, minRating, shortlist, sortMode, typeFilter]);

  const selectedPackage = useMemo(() => {
    const preferred =
      displayedPackages.find((item) => item.id === selectedId) ||
      shortlist.find((item) => item.id === selectedId) ||
      allMatches.find((item) => item.id === selectedId);

    return preferred || displayedPackages[0] || shortlist[0] || allMatches[0] || null;
  }, [allMatches, displayedPackages, selectedId, shortlist]);

  const fallbackPlan = (rankedResults) => ({
    plan: `TravelAI prepared a ${form.clientType} booking summary for ${form.destination || "your destination"}.`,
    client_summary: buildClientSummary(rankedResults, form),
    modules: [
      "Commercial fit scoring",
      "Client summary generation",
      "Budget and duration matching"
    ]
  });

  const generate = async () => {
    const localRanked = rankPackages(packages, form);
    const localSummary = buildClientSummary(localRanked.slice(0, 6), form);
    const localMap = new Map(localRanked.map((item) => [item.id, item]));

    setLoading(true);

    if (process.env.REACT_APP_DEMO_MODE === "true") {
      startTransition(() => {
        setResults(localRanked.slice(0, 6));
        setSummary(localSummary);
        setAiPlan(fallbackPlan(localRanked.slice(0, 6)));
        setSelectedId(localRanked[0]?.id || null);
        setDisplayMode("recommended");
      });
      setLoading(false);
      return;
    }

    try {
      const [recommendationResponse, planResponse] = await Promise.allSettled([
        axios.post("http://localhost:5001/recommendations", form),
        axios.post("http://localhost:5001/plan", {
          destination: form.destination || "Custom client brief",
          days: Number(form.days || 0),
          budget: Number(form.budget || 0)
        })
      ]);

      const recommendationData =
        recommendationResponse.status === "fulfilled"
          ? recommendationResponse.value.data
          : { recommendations: localRanked.slice(0, 6), summary: localSummary };

      const mergedRecommendations = (recommendationData.recommendations || localRanked.slice(0, 6)).map((item) => ({
        ...(localMap.get(item.id) || item),
        ...item
      }));

      const planData =
        planResponse.status === "fulfilled"
          ? planResponse.value.data
          : fallbackPlan(localRanked.slice(0, 6));

      startTransition(() => {
        setResults(mergedRecommendations);
        setSummary(recommendationData.summary || localSummary);
        setAiPlan(planData);
        setSelectedId(mergedRecommendations[0]?.id || localRanked[0]?.id || null);
        setDisplayMode("recommended");
      });
    } catch {
      startTransition(() => {
        setResults(localRanked.slice(0, 6));
        setSummary(localSummary);
        setAiPlan(fallbackPlan(localRanked.slice(0, 6)));
        setSelectedId(localRanked[0]?.id || null);
        setDisplayMode("recommended");
      });
    } finally {
      setLoading(false);
    }
  };

  const updateFormField = (field, value) => {
    startTransition(() => {
      setForm((current) => ({
        ...current,
        [field]: value
      }));
    });
  };

  const applyScenario = (scenario) => {
    startTransition(() => {
      setForm(scenario.updates);
      setResults([]);
      setSummary(null);
      setAiPlan(null);
      setSelectedId(null);
      setTypeFilter("all");
      setMinRating("all");
    });
  };

  const resetBrief = () => {
    startTransition(() => {
      setForm({
        destination: "",
        days: 4,
        budget: 12000,
        clientType: "commercial",
        priority: "balanced"
      });
      setResults([]);
      setSummary(null);
      setAiPlan(null);
      setSelectedId(null);
      setResultSearch("");
      setDisplayMode("recommended");
      setSortMode("ai");
      setTypeFilter("all");
      setMinRating("all");
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <Navbar />

      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.22),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.18),_transparent_38%)]"></div>
        <div className="pointer-events-none absolute left-[-8rem] top-40 -z-10 h-72 w-72 rounded-full bg-orange-500/12 blur-3xl"></div>
        <div className="pointer-events-none absolute right-[-10rem] top-64 -z-10 h-80 w-80 rounded-full bg-cyan-500/12 blur-3xl"></div>

        <div className="mx-auto max-w-[92rem] px-4 pb-16 pt-28 sm:px-6 lg:px-8">
          <div className="grid gap-6 xl:grid-cols-[25rem_minmax(0,1fr)]">
            <div className="space-y-6 xl:sticky xl:top-28 xl:self-start">
              <AiPlannerControls
                form={form}
                destinationOptions={destinationOptions}
                quickScenarios={quickScenarios}
                onFieldChange={updateFormField}
                onScenarioApply={applyScenario}
                onGenerate={generate}
                onShowAll={() => setDisplayMode("all")}
                onReset={resetBrief}
                loading={loading}
              />

              <AiSummaryStack activeSummary={activeSummary} portfolioSummary={portfolioSummary} aiPlan={aiPlan} />
            </div>

            <div className="space-y-6">
              <AiRecommendationSpotlight
                selectedPackage={selectedPackage}
                aiPlan={aiPlan}
                activeSummary={activeSummary}
              />

              <AiPackageExplorer
                displayMode={displayMode}
                onDisplayModeChange={setDisplayMode}
                resultSearch={resultSearch}
                onSearchChange={setResultSearch}
                sortMode={sortMode}
                onSortChange={setSortMode}
                typeOptions={typeOptions}
                activeType={typeFilter}
                onTypeChange={setTypeFilter}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                displayedPackages={displayedPackages}
                selectedPackageId={selectedPackage?.id}
                onSelectPackage={setSelectedId}
                loading={loading}
                isPending={isPending}
                shortlistCount={shortlist.length}
                allCount={allMatches.length}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
