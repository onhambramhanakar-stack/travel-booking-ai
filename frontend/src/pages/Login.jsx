import { useState } from "react";
import axios from "axios";
import Tilt from "react-parallax-tilt";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaFacebookF, FaInstagram, FaRobot, FaShieldAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";

const DEMO_MODE = process.env.REACT_APP_DEMO_MODE === "true";
const DEMO_USERS_KEY = "travelai-demo-users-v1";

function readDemoUsers() {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Login() {
  const [email, setEmail] = useState(DEMO_MODE ? "demo@travelai.com" : "");
  const [password, setPassword] = useState(DEMO_MODE ? "demo123" : "");
  const [status, setStatus] = useState(
    DEMO_MODE
      ? "Interactive Demo Mode — click Login or One-Click Demo Login (demo@travelai.com / demo123)."
      : "Use Google or email to access the commercial travel workspace."
  );
  const navigate = useNavigate();

  const login = async () => {
    if (DEMO_MODE) {
      const normalized = email.trim().toLowerCase();
      const users = readDemoUsers();
      const match = users.find((u) => u.email.toLowerCase() === normalized && u.password === password);
      if ((normalized === "demo@travelai.com" && password === "demo123") || match) {
        localStorage.setItem(
          "travelai_demo_user",
          JSON.stringify(match || { name: "Demo Traveler", email: "demo@travelai.com" })
        );
        setStatus("Demo login successful.");
        navigate("/dashboard");
      } else {
        setStatus("Invalid email or password. Use demo@travelai.com / demo123 or register first.");
      }
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/login", {
        email,
        password
      });

      if (res.data === "Success") {
        setStatus("Email login successful.");
        navigate("/dashboard");
      } else {
        setStatus("Invalid email or password.");
      }
    } catch {
      setStatus("Server error while logging in.");
    }
  };

  const enterDemoDashboard = () => {
    localStorage.setItem(
      "travelai_demo_user",
      JSON.stringify({ name: "Demo Traveler", email: "demo@travelai.com" })
    );
    navigate("/dashboard");
  };

  const handleGoogleSuccess = async (response) => {
    try {
      const res = await axios.post("http://localhost:5001/google-login", {
        credential: response.credential
      });

      setStatus(res.data.message);
      navigate("/dashboard");
    } catch (error) {
      setStatus(error.response?.data?.message || "Google sign-in failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#091223_0%,#111c31_45%,#1c3f5a_100%)] text-white">
      <Navbar />

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-12 pt-32 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-sm text-orange-200">
            <FaShieldAlt />
            Secure commercial access
          </div>

          <h1 className="text-5xl font-black leading-tight md:text-6xl">
            Sign in to the commercial travel booking workspace.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Use Google as the main identity system, or continue with email for direct account access. This login is designed for industrial and client-facing travel operations.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <FaRobot className="text-2xl text-orange-300" />
              <h3 className="mt-4 text-xl font-bold">AI planner access</h3>
              <p className="mt-2 text-sm text-slate-300">
                Open ranked recommendations, summary modules, and pricing decisions from the same account.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <FaArrowRight className="text-2xl text-orange-300" />
              <h3 className="mt-4 text-xl font-bold">Faster onboarding</h3>
              <p className="mt-2 text-sm text-slate-300">
                Google sign-in reduces friction for new clients and repeat commercial users.
              </p>
            </div>
          </div>
        </div>

        <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02}>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur-2xl">
            <h2 className="text-4xl font-black">Welcome back</h2>
            <p className="mt-3 text-sm text-slate-200">
              Login to continue planning, booking, and recommending the best trips for your clients.
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="email"
                value={email}
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-white outline-none transition focus:border-orange-400"
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                value={password}
                placeholder="Enter your password"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/70 p-3 text-white outline-none transition focus:border-orange-400"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                onClick={login}
                className="w-full rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 py-3 font-semibold text-white transition hover:from-orange-600 hover:to-pink-600"
              >
                Login with email
              </button>

              {DEMO_MODE ? (
                <button
                  onClick={enterDemoDashboard}
                  className="w-full rounded-2xl border border-orange-300/40 bg-white/10 py-3 font-semibold text-orange-100 transition hover:bg-white/20"
                >
                  One-Click Demo Dashboard
                </button>
              ) : null}
            </div>

            <div className="my-6 text-center text-sm text-slate-300">
              Use the official Google button for the fastest access
            </div>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setStatus("Google sign-in failed.")}
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button className="flex items-center justify-center gap-2 rounded-2xl bg-blue-700 py-3 text-white transition hover:bg-blue-800">
                <FaFacebookF />
                Facebook
              </button>
              <button className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 py-3 text-white transition hover:opacity-90">
                <FaInstagram />
                Instagram
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-orange-400/15 bg-orange-500/10 px-4 py-3 text-sm text-orange-100">
              {status}
            </div>
          </div>
        </Tilt>
      </div>
    </div>
  );
}
