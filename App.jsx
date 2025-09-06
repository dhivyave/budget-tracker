import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Goals from "./Goals";
import BudgetView from "./BudgetView"; // Combined page
import ViewExpenses from "./ViewExpenses";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/goals" element={<Goals />} />
        {/* Combined Budget + Expenses Page */}
        <Route path="/budget" element={<BudgetView />} />
        <Route path="/expenses" element={<ViewExpenses/>} />
      </Routes>
    </Router>
  );
}

export default App;
