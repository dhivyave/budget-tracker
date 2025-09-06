import "./home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <img
          src="https://img.icons8.com/ios/452/money-bag.png"
          alt="Expense Tracker"
          className="home-img"
        />
        <h1 className="home-heading">Welcome to Expense Tracker</h1>
        <p className="home-subtitle">
          Manage your expenses, track savings, and stay in control of your
          budget 🚀
        </p>

        {/* ✅ Both buttons inside the same div */}
        <div className="home-buttons">
           <Link to="/dashboard">
            <button className="get-started-btn dashboard-btn">Start</button>
          </Link><br></br>
          <Link to="/login">
            <button className="get-started-btn login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="get-started-btn signup-btn">Signup</button>
          </Link>
         
        </div>
      </div>
    </div>
  );
}

export default Home;
