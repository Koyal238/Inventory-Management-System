import api from "../api";
import "./login.css";

export default function Login({ setRole }) {
  const login = async (role) => {
    const res = await api.post("/auth/login", { role });
    localStorage.setItem("token", res.data.token);
    setRole(role);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Inventory Management System</h2>
        <p className="subtitle">Login to continue</p>

        <button
          className="login-btn admin"
          onClick={() => login("admin")}
        >
          Login as Admin
        </button>

        <button
          className="login-btn staff"
          onClick={() => login("staff")}
        >
          Login as Warehouse Staff
        </button>

        <p className="hint">
          * Role-based access enabled
        </p>
      </div>
    </div>
  );
}
