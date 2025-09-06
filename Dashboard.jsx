import "./dashboard.css";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1 className="dashboard-heading">Expense Tracker Dashboard</h1>

      <div className="dashboard-cards">
        {/* Goals Card */}
        <div className="dashboard-card goals-card">
          <h2>Goals 🎯</h2>
          <p>Set your saving goals and track progress.</p>
          <Link to="/goals">
            <button className="card-btn">Set Goal</button>
          </Link>
        </div>

        {/* Budget Tracker Card */}
        <div className="dashboard-card budget-card">
          <h2>Budget Tracker 💰</h2>
          <p>Track your monthly budget and spending.</p>
          <Link to="/budget">
            <button className="card-btn">Track Budget</button>
          </Link>
        </div>

        {/* View Expenses Card */}
        <div className="dashboard-card expenses-card">
          <h2>View Expenses 📊</h2>
          <p>See all your expenses at a glance.</p>
          <Link to="/expenses">
            <button className="card-btn">View Expenses</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
