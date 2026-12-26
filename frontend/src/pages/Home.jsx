import { useNavigate } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import {
  FaArrowRight,
  FaChartLine,
  FaPlaneDeparture,
  FaRobot,
  FaShieldAlt,
  FaSuitcaseRolling
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import {
  enterpriseModules,
  experienceTracks,
  heroMetrics,
  workflowSteps
} from "../data/commercialContent";

export default function Home() {
  const navigate = useNavigate();

  const featuredDestinations = [
    { name: "Goa", caption: "Beach and leisure commerce" },
    { name: "Manali", caption: "Mountain and family escapes" },
    { name: "Dubai", caption: "Luxury and premium clients" },
    { name: "Paris", caption: "High-value romantic itineraries" }
  ];

  return (
    <div className="overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_28%),linear-gradient(180deg,#07111f_0%,#0b1526_42%,#eff4f8_42%,#f8fafc_100%)] font-sans text-slate-900">
      <Navbar />

      <section className="relative isolate min-h-screen px-6 pt-32 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-200">
              <FaRobot />
              Commercial-grade AI booking workspace
            </div>

            <div>
              <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
                Original travel booking design, rebuilt for client recommendations and summary-led decisions.
              </h1>

              <p className="mt-6 max-w-2xl text-lg text-slate-300">
                TravelAI Suite combines hotel discovery, package ranking, Google authentication, AI trip planning, and commercial client summaries in one modern React interface.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {heroMetrics.map((metric) => (
                <div key={metric.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.25em] text-orange-200">{metric.label}</p>
                  <p className="mt-3 text-lg font-semibold">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/plan")}
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-orange-600"
              >
                Build client brief
                <FaArrowRight />
              </button>
              <button
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Use Google access
                <FaShieldAlt />
              </button>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
                alt="Commercial travel planning"
                className="h-64 w-full object-cover"
              />
              <div className="grid gap-4 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-orange-200">AI client brief</p>
                    <h2 className="mt-2 text-2xl font-bold">Commercial travel recommendation module</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">
                    Live summary
                  </span>
                </div>
                <p className="text-sm text-slate-300">
                  Capture destination, budget, traveler type, and preferred outcome. TravelAI turns that into ranked options and a short sales-ready summary.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {experienceTracks.map((track) => (
                <div key={track.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-200">{track.name}</p>
                  <p className="mt-3 text-sm text-slate-300">{track.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-20 max-w-7xl px-6 pb-16">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Commercial modules</p>
              <h2 className="mt-3 text-3xl font-black text-slate-900">
                Everything needed for a serious AI travel booking workflow
              </h2>
            </div>
            <button
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Open dashboard
              <FaArrowRight />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {enterpriseModules.map((module) => (
              <Tilt key={module.title} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.01}>
                <div className="h-full rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-600">{module.stat}</p>
                  <h3 className="mt-3 text-xl font-bold text-slate-900">{module.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{module.description}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Original travel marketplace feel</p>
            <h2 className="mt-3 text-3xl font-black text-slate-900">Destinations merchandised for conversion</h2>
          </div>
          <button
            onClick={() => navigate("/plan")}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Explore all
            <FaArrowRight />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredDestinations.map((place) => (
            <button
              key={place.name}
              onClick={() => navigate("/plan")}
              className="group overflow-hidden rounded-[1.75rem] bg-white text-left shadow-[0_18px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1000&q=80&${place.name}`}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"></div>
                <div className="absolute bottom-5 left-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-200">{place.caption}</p>
                  <h3 className="mt-2 text-2xl font-bold text-white">{place.name}</h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)]">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-200">AI workflow</p>
            <h2 className="mt-3 text-3xl font-black">How the recommendation model works for clients</h2>
            <div className="mt-8 space-y-4">
              {workflowSteps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-orange-500 font-bold">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-slate-200">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <FaChartLine className="text-3xl text-orange-500" />
              <h3 className="mt-4 text-xl font-bold">Commercial analytics</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Turn every search into measurable recommendation logic, summary quality, and booking outcomes.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <FaSuitcaseRolling className="text-3xl text-orange-500" />
              <h3 className="mt-4 text-xl font-bold">Travel operations</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Support direct customers, premium consultants, and corporate planners from the same booking platform.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <FaPlaneDeparture className="text-3xl text-orange-500" />
              <h3 className="mt-4 text-xl font-bold">Itinerary readiness</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Pair recommendations with AI trip plans and fast payment actions to reduce handoff friction.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <FaShieldAlt className="text-3xl text-orange-500" />
              <h3 className="mt-4 text-xl font-bold">Identity and trust</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Use Google identity as the default access model for lower-friction commercial onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-6">
        <div className="rounded-[2rem] bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-600 px-8 py-10 text-white shadow-[0_28px_80px_rgba(249,115,22,0.28)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-100">Launch-ready interface</p>
              <h2 className="mt-3 text-3xl font-black">
                Change the interface, keep the booking core, and add AI that helps clients choose faster.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/plan")}
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-900"
              >
                Open planner
                <FaArrowRight />
              </button>
              <button
                onClick={() => navigate("/register")}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Create account
                <FaSuitcaseRolling />
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/90 py-6 text-center">
        <p className="text-sm text-slate-500">
          Copyright 2026 TravelAI Suite. Commercial travel booking with AI recommendation summaries.
        </p>
      </footer>
    </div>
  );
}
