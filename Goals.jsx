import React, { useState } from "react";
import "./goals.css";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [contribution, setContribution] = useState("");

  // Add a new goal
  const addGoal = () => {
    if (!goalName || !goalTarget) return;
    const newGoal = {
      id: Date.now(),
      name: goalName,
      target: parseInt(goalTarget),
      saved: 0,
    };
    setGoals([...goals, newGoal]);
    setGoalName("");
    setGoalTarget("");
  };

  // Update progress
  const updateGoal = (id) => {
    if (!contribution) return;
    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? { ...goal, saved: goal.saved + parseInt(contribution) }
          : goal
      )
    );
    setContribution("");
  };

  return (
    <div className="goals-page">
      <h1 className="goals-heading">My Goals 🎯</h1>

      {/* Add Goal Form */}
      <div className="add-goal-form">
        <input
          type="text"
          placeholder="Goal Name (e.g. Buy a Car)"
          value={goalName}
          onChange={(e) => setGoalName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Target Amount"
          value={goalTarget}
          onChange={(e) => setGoalTarget(e.target.value)}
        />
        <button onClick={addGoal}>Add Goal</button>
      </div>

      {/* Goals List */}
      <div className="goals-list">
        {goals.map((goal) => {
          const progress = Math.min((goal.saved / goal.target) * 100, 100);
          return (
            <div key={goal.id} className="goal-card">
              <h2>{goal.name}</h2>
              <p>
                Saved: ₹{goal.saved} / ₹{goal.target}
              </p>

              {/* Progress bar */}
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              {/* Add contribution */}
              <div className="contribution-box">
                <input
                  type="number"
                  placeholder="Add amount"
                  value={contribution}
                  onChange={(e) => setContribution(e.target.value)}
                />
                <button onClick={() => updateGoal(goal.id)}>Update</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Goals;
