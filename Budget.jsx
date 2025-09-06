// Budget.jsx
import React, { useState } from "react";
import "./budget.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./budget.css";

function Budget() {
  const [records, setRecords] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("cash-in");
  const [desc, setDesc] = useState("");

  // Handle new record add
  const addRecord = () => {
    if (!amount || isNaN(amount)) return alert("Please enter a valid number!");
    if (!desc.trim()) return alert("Please enter a description!");

    const newRecord = {
      type,
      amount: parseFloat(amount),
      desc,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    setRecords([...records, newRecord]);
    setAmount("");
    setDesc("");
  };

  // Transform data for chart
  const chartData = [
    {
      name: "Transactions",
      "Cash-In": records
        .filter((r) => r.type === "cash-in")
        .reduce((sum, r) => sum + r.amount, 0),
      "Cash-Out": records
        .filter((r) => r.type === "cash-out")
        .reduce((sum, r) => sum + r.amount, 0),
    },
  ];

  return (
    <div className="budget-page">
      <h1 className="budget-heading">💰 Budget Tracker</h1>

      {/* Input form */}
      <div className="budget-form">
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="cash-in">Cash In</option>
          <option value="cash-out">Cash Out</option>
        </select>

        <input
          type="text"
          placeholder={
            type === "cash-in"
              ? "Source (e.g., Salary, Gift)"
              : "Spent on (e.g., Milk, Dress)"
          }
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button onClick={addRecord}>Add Record</button>
      </div>

      {/* Chart */}
      <div className="budget-chart">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Cash-In" fill="#4caf50" />
            <Bar dataKey="Cash-Out" fill="#f44336" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Records Table */}
      <div className="budget-list">
        <h3>Records</h3>
        <table className="records-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Amount (₹)</th>
              <th>Description</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r.type === "cash-in" ? "➕ Cash-In" : "➖ Cash-Out"}</td>
                <td>{r.amount}</td>
                <td>{r.desc}</td>
                <td>{r.date}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Budget;
