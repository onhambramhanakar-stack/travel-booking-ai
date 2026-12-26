import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaCompass, FaRobot } from "react-icons/fa";

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 z-50 flex w-[92%] max-w-7xl -translate-x-1/2 items-center justify-between rounded-2xl border px-5 py-3 shadow-lg transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/95 text-slate-900"
          : "border-white/10 bg-slate-950/45 text-white backdrop-blur-xl"
      }`}
    >
      <button className="flex items-center gap-3 text-left" onClick={() => navigate("/")}>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg">
          <FaCompass />
        </span>
        <span>
          <span className="block text-sm uppercase tracking-[0.25em] text-orange-300">
            Commercial Travel
          </span>
          <span className="text-lg font-bold tracking-wide">TravelAI Suite</span>
        </span>
      </button>

      <div className="hidden items-center gap-6 font-medium md:flex">
        <button onClick={() => navigate("/")} className="transition hover:text-orange-400">
          Home
        </button>
        <button onClick={() => navigate("/plan")} className="transition hover:text-orange-400">
          Planner
        </button>
        <button onClick={() => navigate("/dashboard")} className="transition hover:text-orange-400">
          Dashboard
        </button>
        <button onClick={() => navigate("/login")} className="transition hover:text-orange-400">
          Login
        </button>
        <button onClick={() => navigate("/register")} className="transition hover:text-orange-400">
          Register
        </button>
      </div>

      <button
        onClick={() => navigate("/plan")}
        className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
      >
        <FaRobot />
        Start AI Planner
        <FaArrowRight className="text-xs" />
      </button>
    </nav>
  );
}
