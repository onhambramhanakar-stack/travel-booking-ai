import Tilt from "react-parallax-tilt";
import { FaArrowRight, FaMoneyBillWave, FaStar, FaSuitcaseRolling } from "react-icons/fa";

export default function AiPackageCard({ hotel, selected, onSelect, featured }) {
  return (
    <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={1200} className="h-full">
      <button
        type="button"
        onClick={() => onSelect(hotel.id)}
        className={`h-full w-full overflow-hidden rounded-[1.6rem] border text-left transition hover:-translate-y-1 hover:shadow-2xl ${
          selected ? "border-orange-400 bg-white/10" : "border-white/10 bg-white/5"
        }`}
      >
        <div className="relative h-52">
          <img src={hotel.image} className="h-full w-full object-cover" alt={hotel.hotel} />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            {featured ? (
              <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                Best recommendation
              </span>
            ) : (
              <span className="rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-slate-100">
                {hotel.type}
              </span>
            )}
            <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-orange-200">
              Score {hotel.score}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-300">{hotel.confidence} confidence</p>
            <h3 className="mt-2 text-xl font-bold text-white">{hotel.hotel}</h3>
            <p className="mt-1 text-sm text-slate-200">
              {hotel.destination}, {hotel.country}
            </p>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2 text-xs text-slate-200">
            <span className="rounded-full bg-white/10 px-3 py-1">
              <FaStar className="mr-1 inline" />
              {hotel.rating}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1">
              <FaSuitcaseRolling className="mr-1 inline" />
              {hotel.days} days
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1">
              <FaMoneyBillWave className="mr-1 inline" />
              Rs. {hotel.price}
            </span>
          </div>

          <p className="h-[4.5rem] overflow-hidden text-sm leading-6 text-slate-300">{hotel.summary}</p>

          <div className="grid gap-2 text-sm text-slate-300">
            {hotel.reasons.slice(0, 2).map((reason) => (
              <p key={reason} className="rounded-[1.15rem] border border-white/10 bg-slate-950/50 px-3 py-2">
                {reason}
              </p>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">
              View summary
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-orange-200">
              Open
              <FaArrowRight />
            </span>
          </div>
        </div>
      </button>
    </Tilt>
  );
}
