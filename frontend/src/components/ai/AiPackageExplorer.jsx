import { FaFilter, FaSearch } from "react-icons/fa";
import AiPackageCard from "./AiPackageCard";
import AiShellPanel from "./AiShellPanel";

export default function AiPackageExplorer({
  displayMode,
  onDisplayModeChange,
  resultSearch,
  onSearchChange,
  sortMode,
  onSortChange,
  typeOptions,
  activeType,
  onTypeChange,
  minRating,
  onMinRatingChange,
  displayedPackages,
  selectedPackageId,
  onSelectPackage,
  loading,
  isPending,
  shortlistCount,
  allCount
}) {
  return (
    <AiShellPanel>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-orange-200">Package explorer</p>
          <h2 className="mt-2 text-2xl font-black text-white">
            {displayMode === "recommended" ? `${shortlistCount} AI shortlist packages` : `${allCount} packages in view`}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Browse, filter, and open a package summary from the responsive recommendation grid.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onDisplayModeChange("recommended")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              displayMode === "recommended"
                ? "bg-orange-500 text-white"
                : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            Recommended
          </button>
          <button
            type="button"
            onClick={() => onDisplayModeChange("all")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              displayMode === "all" ? "bg-orange-500 text-white" : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            All packages
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 xl:grid-cols-[1.2fr_0.8fr_0.65fr]">
        <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/5 px-4 py-3">
          <FaSearch className="text-slate-400" />
          <input
            value={resultSearch}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search hotel, destination, type, or country"
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/5 px-4 py-3">
          <FaFilter className="text-slate-400" />
          <select
            value={sortMode}
            onChange={(event) => onSortChange(event.target.value)}
            className="w-full bg-transparent text-sm text-white outline-none"
          >
            <option value="ai">AI score</option>
            <option value="rating">Top rating</option>
            <option value="price-low">Price low-high</option>
            <option value="price-high">Price high-low</option>
            <option value="duration">Shortest duration</option>
          </select>
        </div>

        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 px-4 py-3">
          <select
            value={minRating}
            onChange={(event) => onMinRatingChange(event.target.value)}
            className="w-full bg-transparent text-sm text-white outline-none"
          >
            <option value="all">All ratings</option>
            <option value="4">4.0 and above</option>
            <option value="4.3">4.3 and above</option>
            <option value="4.5">4.5 and above</option>
          </select>
        </div>
      </div>

      <div className="travel-scroll mt-4 flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onTypeChange("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
            activeType === "all" ? "bg-white text-slate-950" : "bg-white/10 text-slate-200 hover:bg-white/15"
          }`}
        >
          All types
        </button>
        {typeOptions.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onTypeChange(type)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeType === type ? "bg-white text-slate-950" : "bg-white/10 text-slate-200 hover:bg-white/15"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {(loading || isPending) && (
        <div className="mt-4 rounded-full bg-orange-500/15 px-4 py-2 text-sm text-orange-200">
          Updating the recommendation workspace...
        </div>
      )}

      <div className="travel-scroll mt-5 grid gap-5 overflow-auto pr-1 sm:grid-cols-2 2xl:grid-cols-3">
        {displayedPackages.map((hotel, index) => (
          <AiPackageCard
            key={hotel.id}
            hotel={hotel}
            selected={selectedPackageId === hotel.id}
            onSelect={onSelectPackage}
            featured={displayMode === "recommended" && index === 0}
          />
        ))}
      </div>

      {!displayedPackages.length ? (
        <div className="mt-5 rounded-[1.6rem] border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center text-slate-300">
          No packages match the current filters. Try widening destination, rating, or type preferences.
        </div>
      ) : null}
    </AiShellPanel>
  );
}
