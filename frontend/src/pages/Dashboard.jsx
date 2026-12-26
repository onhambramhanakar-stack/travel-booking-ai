import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaChartLine, FaRegLightbulb, FaSuitcaseRolling, FaWallet } from "react-icons/fa";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();

  const recentTrips = [
    { place: "Goa", price: "Rs. 12,000", note: "Beach leisure profile" },
    { place: "Dubai", price: "Rs. 18,500", note: "Luxury client brief" },
    { place: "Manali", price: "Rs. 9,800", note: "Family mountain package" }
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-16 pt-32">
        <div className="rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 p-8 text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.28em] text-orange-200">Commercial dashboard</p>
          <h1 className="mt-3 text-4xl font-black">Welcome back to TravelAI Suite</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Review bookings, track recommendation performance, and open a new AI client brief from one workspace.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 text-orange-500">
              <FaSuitcaseRolling />
              <p className="text-sm uppercase tracking-[0.24em]">Trips planned</p>
            </div>
            <p className="mt-4 text-4xl font-black text-slate-900">12</p>
          </div>

          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 text-orange-500">
              <FaChartLine />
              <p className="text-sm uppercase tracking-[0.24em]">Bookings closed</p>
            </div>
            <p className="mt-4 text-4xl font-black text-slate-900">5</p>
          </div>

          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 text-orange-500">
              <FaWallet />
              <p className="text-sm uppercase tracking-[0.24em]">Budget influenced</p>
            </div>
            <p className="mt-4 text-4xl font-black text-slate-900">Rs. 45,000</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-orange-600">Recent bookings</p>
                <h2 className="mt-2 text-2xl font-black text-slate-900">Client-ready shortlists</h2>
              </div>
              <button
                onClick={() => navigate("/plan")}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                New planner
                <FaArrowRight />
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {recentTrips.map((trip) => (
                <div key={trip.place} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50">
                  <img
                    src={`https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80&${trip.place}`}
                    alt={trip.place}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-slate-900">{trip.place}</h3>
                    <p className="mt-1 text-sm text-slate-500">{trip.note}</p>
                    <p className="mt-3 font-semibold text-orange-600">{trip.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-slate-900 p-6 text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)]">
              <div className="flex items-center gap-3 text-orange-200">
                <FaRegLightbulb />
                <p className="text-sm uppercase tracking-[0.24em]">AI suggestion</p>
              </div>
              <h3 className="mt-4 text-2xl font-black">Recommend Paris for a premium summer campaign</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                The current recommendation engine sees strong rating quality, strong romantic travel intent, and commercial upsell room for Paris-based packages this season.
              </p>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.24em] text-orange-600">Workflow modules</p>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="rounded-2xl bg-slate-50 px-4 py-3">Client brief capture</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3">Recommendation scoring</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3">Summary generation</div>
                <div className="rounded-2xl bg-slate-50 px-4 py-3">Booking and payment conversion</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
