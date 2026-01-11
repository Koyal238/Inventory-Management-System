import Navbar from "./Navbar";
import Stats from "./Stats";
import Alerts from "./Alerts";
import AddItem from "./AddItem";
import InventoryList from "./InventoryList";
import LowStockReport from "./LowStockReport";
import "./Dashboard.css";

export default function Dashboard({ role, setRole }) {
  return (
    <div className="dashboard-container">
      <Navbar role={role} />

      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            setRole(null);
          }}
        >
          Logout
        </button>
      </div>

      {/* Quick stats */}
      <div className="stats-grid">
        <Stats />
      </div>

      {/* Alerts */}
      <Alerts />

      {/* Admin form */}
      {role === "admin" && (
        <div className="card">
          <AddItem />
        </div>
      )}

      {/* Inventory */}
      <div className="card">
        <InventoryList role={role} />
      </div>

      {/* Reports */}
      {role === "admin" && (
        <div className="card">
          <LowStockReport />
        </div>
      )}
    </div>
  );
}
