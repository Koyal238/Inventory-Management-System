import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [role, setRole] = useState(null);
  return role ? <Dashboard role={role} setRole={setRole} /> : <Login setRole={setRole} />;
}
