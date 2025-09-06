import React, { useState } from "react";
import "./viewexpenses.css";

function ViewExpenses() {
  const [budgets, setBudgets] = useState([]);
  const [newBudget, setNewBudget] = useState({ amount: "", period: "", category: "" });
  const [addAmountInput, setAddAmountInput] = useState({});

  const handleAddBudget = (e) => {
    e.preventDefault();
    const { amount, period, category } = newBudget;
    if (!amount || !period || !category) return;

    const existingIndex = budgets.findIndex(
      (b) => b.category.toLowerCase() === category.toLowerCase()
    );

    if (existingIndex >= 0) {
      const updatedBudgets = [...budgets];
      updatedBudgets[existingIndex].amount += Number(amount);
      setBudgets(updatedBudgets);
    } else {
      setBudgets([...budgets, { amount: Number(amount), period, category }]);
    }

    setNewBudget({ amount: "", period: "", category: "" });
  };

  const handleAddMore = (index) => {
    const addAmount = Number(addAmountInput[index]);
    if (!addAmount) return;

    const updatedBudgets = [...budgets];
    updatedBudgets[index].amount += addAmount;
    setBudgets(updatedBudgets);

    setAddAmountInput({ ...addAmountInput, [index]: "" });
  };

  return (
    <div className="view-expenses-page">
      <h1 className="view-heading">📊 Your Budgets</h1>

      <form className="budget-form" onSubmit={handleAddBudget}>
        <input
          type="number"
          name="amount"
          placeholder="Amount (₹)"
          value={newBudget.amount}
          onChange={(e) => setNewBudget({ ...newBudget, amount: e.target.value })}
        />
        <select name="period" value={newBudget.period} onChange={(e) => setNewBudget({ ...newBudget, period: e.target.value })}>
          <option value="">Select Period</option>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </select>
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={newBudget.category}
          onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
        />
        <button type="submit">💾 Add Budget</button>
      </form>

      <div className="budget-table-container">
        <table>
          <thead>
            <tr>
              <th>Amount (₹)</th>
              <th>Period</th>
              <th>Category</th>
              <th>Add More</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((b, index) => (
              <tr key={index}>
                <td>{b.amount}</td>
                <td>{b.period}</td>
                <td>{b.category}</td>
                <td className="add-more-cell">
                  <input
                    type="number"
                    placeholder="₹"
                    value={addAmountInput[index] || ""}
                    onChange={(e) => setAddAmountInput({ ...addAmountInput, [index]: e.target.value })}
                  />
                  <button onClick={() => handleAddMore(index)}>➕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewExpenses;
