import { useEffect, useState } from "react";
import api from "../api";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api.get("/items/low-stock").then(res => setAlerts(res.data));
  }, []);

  if (!alerts.length) return null;

  return (
    <div style={{ background: "#ffd6d6" }}>
      ⚠ Low Stock Alert
      {alerts.map(a => <div key={a._id}>{a.itemName}</div>)}
    </div>
  );
}
