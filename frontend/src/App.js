import React from "react";
import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PlanTrip from "./pages/PlanTrip";

const Router = process.env.REACT_APP_DEMO_MODE === "true" ? HashRouter : BrowserRouter;

export default function App(){
 return(
  <Router>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/plan" element={<PlanTrip/>}/>
   </Routes>
  </Router>
 )
}
