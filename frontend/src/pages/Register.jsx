import { useState } from "react";
import axios from "axios";
import Tilt from "react-parallax-tilt";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaBuilding, FaSuitcaseRolling } from "react-icons/fa";
import Navbar from "../components/Navbar";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [status, setStatus] = useState("Create an account to save client briefs, recommendations, and bookings.");

  const navigate = useNavigate();

  const register = async () => {
    if (process.env.REACT_APP_DEMO_MODE === "true") {
      if (!data.name.trim() || !data.email.trim() || !data.password) {
        setStatus("Please fill in name, email, and password.");
        return;
      }
      const key = "travelai-demo-users-v1";
      let users = [];
      try {
        users = JSON.parse(localStorage.getItem(key) || "[]");
      } catch {
        users = [];
      }
      users.push({ name: data.name.trim(), email: data.email.trim().toLowerCase(), password: data.password });
      localStorage.setItem(key, JSON.stringify(users));
      setStatus("Registered in Demo Mode.");
      navigate("/login");
      return;
    }

    try {
      await axios.post("http://localhost:5001/register", data);
      setStatus("Registered successfully.");
      navigate("/login");
    } catch {
      setStatus("Registration failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#0b1324_0%,#18263f_42%,#3b0764_100%)] text-white">
      <Navbar />

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-12 pt-32 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-200">
            <FaBuilding />
            Commercial onboarding
          </div>
          <h1 className="text-5xl font-black leading-tight md:text-6xl">
            Create a workspace for AI travel planning and commercial bookings.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Save recommendation history, open client summaries, and convert top-ranked options into bookings from one account.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <FaSuitcaseRolling className="text-2xl text-fuchsia-300" />
              <h3 className="mt-4 text-xl font-bold">Save package history</h3>
              <p className="mt-2 text-sm text-slate-300">Keep destination briefs, budgets, and final picks organized by client.</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <FaArrowRight className="text-2xl text-fuchsia-300" />
              <h3 className="mt-4 text-xl font-bold">Move to booking faster</h3>
              <p className="mt-2 text-sm text-slate-300">Take AI-ranked travel options straight into payment and follow-up actions.</p>
            </div>
          </div>
        </div>

        <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02}>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur-2xl">
            <h2 className="text-4xl font-black">Create account</h2>
            <p className="mt-3 text-sm text-slate-200">
              Start your commercial booking workflow with a direct TravelAI account.
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-white outline-none transition focus:border-fuchsia-400"
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-white outline-none transition focus:border-fuchsia-400"
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />

              <input
                type="password"
                placeholder="Create password"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-white outline-none transition focus:border-fuchsia-400"
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
            </div>

            <button
              onClick={register}
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-500 py-3 font-semibold text-white transition hover:opacity-95"
            >
              Register account
            </button>

            <div className="mt-6 rounded-2xl border border-fuchsia-300/15 bg-fuchsia-500/10 px-4 py-3 text-sm text-fuchsia-100">
              {status}
            </div>

            <p className="mt-5 text-sm text-slate-200">
              Already have an account?{" "}
              <button
                className="font-semibold text-fuchsia-200 hover:underline"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </p>
          </div>
        </Tilt>
      </div>
    </div>
  );
}
