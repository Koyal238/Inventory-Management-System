import { useEffect, useState } from "react";
import api from "../api";
import ExportCSV from "./ExportCSV";
import "./Report.css";

export default function LowStockReport() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        api.get("/items/low-stock").then(res => setItems(res.data));
    }, []);

    return (
        <div className="report-card">
            <h3>Low Stock Report</h3>

            {items.map(i => (
                <div key={i._id} className="report-row">
                    {i.itemName} – Qty: {i.quantity}
                </div>
            ))}

            <ExportCSV data={items} />
        </div>
    );
}
