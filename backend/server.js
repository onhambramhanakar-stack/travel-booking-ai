const express=require("express");
const cors=require("cors");
const mysql=require("mysql2");
const axios=require("axios");
const Razorpay=require("razorpay");
const packages=require("../frontend/src/data/packages.json");
const { verifyGoogleIdToken } = require("./googleIdToken");

const app=express();
app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
 host:"localhost",
 user:"root",
 password:"",
 database:"travel_ai"
});

const razor=new Razorpay({
 key_id:"YOUR_KEY",
 key_secret:"YOUR_SECRET"
});

function createRecommendationSummary({ destination, days, budget, matches }) {
 if (!matches.length) {
  return {
   headline: `No direct matches for ${destination} yet`,
   summary:
    "Try increasing the budget, reducing the number of days, or expanding the destination search for better commercial-fit options.",
   bestFor: ["Flexible client briefs", "Budget adjustments", "Wider destination search"],
   travelStyle: "Adaptive planning"
  };
 }

 const top = matches[0];
 const savings = Math.max(0, budget - top.price);

 return {
  headline: `${top.hotel} is the strongest client recommendation`,
  summary: `${top.destination} fits the requested ${top.type.toLowerCase()} profile with a ${top.rating} star rating and keeps about Rs. ${savings} inside the target budget.`,
  bestFor: [
   `${top.type} trips`,
   `${days || top.days} day stays`,
   `Budgets up to Rs. ${budget || top.price}`
  ],
  travelStyle: top.type
 };
}

app.post("/register",(req,res)=>{
 const {name,email,password}=req.body;
 db.query("INSERT INTO users(name,email,password) VALUES(?,?,?)",
 [name,email,password],()=>res.send("Registered"));
});

app.post("/login",(req,res)=>{
 const {email,password}=req.body;
 db.query("SELECT * FROM users WHERE email=? AND password=?",
 [email,password],(err,result)=>{
  if(result.length>0) res.send("Success");
  else res.send("Invalid");
 });
});

app.post("/google-login", async (req, res) => {
 const { credential } = req.body || {};
 const googleClientId = process.env.GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID";

 if (!credential) {
  return res.status(400).json({ message: "Google credential is required." });
 }

 if (!googleClientId || googleClientId === "YOUR_GOOGLE_CLIENT_ID") {
  return res.status(500).json({
   message: "Set GOOGLE_CLIENT_ID before using Google sign-in."
  });
 }

 try {
  const payload = await verifyGoogleIdToken(credential, googleClientId);
  const user = {
   name: payload.name || "Google Traveler",
   email: payload.email,
   avatar: payload.picture || null,
   provider: "google"
  };

  db.query(
   "INSERT INTO users(name,email,password) VALUES(?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name)",
   [user.name, user.email, "GOOGLE_AUTH"],
   (err) => {
    if (err) {
     return res.status(500).json({ message: "Google login was verified, but user sync failed." });
    }

    return res.json({
     message: "Google sign-in verified successfully.",
     user
    });
   }
  );
 } catch (error) {
  const message =
   error.message === "Unable to reach Google's signing keys endpoint."
    ? "Google verification could not reach Google's key server. Check your network connection."
    : "Google sign-in verification failed.";

  return res.status(401).json({ message });
 }
});

app.post("/plan",async(req,res)=>{
 try {
  const response=await axios.post("http://localhost:8000/ai-plan",req.body);
  res.json(response.data);
 } catch {
  res.status(500).json({ message: "AI planner is unavailable right now." });
 }
});

app.post("/recommendations",(req,res)=>{
 const destination=(req.body.destination || "").toLowerCase();
 const days=Number(req.body.days || 0);
 const budget=Number(req.body.budget || 0);

 let matches=packages.filter((item)=>{
  const matchesDestination=!destination || item.destination.toLowerCase().includes(destination);
  const matchesDays=!days || item.days<=days;
  const matchesBudget=!budget || item.price<=budget;
  return matchesDestination && matchesDays && matchesBudget;
 });

 matches=matches
  .map((item)=>({
   ...item,
   score:Number((item.rating * 18 + Math.max(0, budget - item.price) / 120 + Math.max(0, days - item.days) * 4).toFixed(2))
  }))
  .sort((left,right)=>right.score-left.score)
  .slice(0,6);

 res.json({
  recommendations: matches,
  summary: createRecommendationSummary({
   destination: req.body.destination || "the selected destination",
   days,
   budget,
   matches
  })
 });
});

app.post("/create-order",async(req,res)=>{
 const order=await razor.orders.create({amount:50000,currency:"INR"});
 res.json(order);
});

app.get("/health",(_req,res)=>{
 res.json({ status:"ok", service:"travel-booking-ai-upgraded" });
});

app.listen(5001,()=>console.log("Server running"));
