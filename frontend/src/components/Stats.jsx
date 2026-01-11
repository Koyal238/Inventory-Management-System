import { useEffect, useState } from "react";
import api from "../api";
import "./state.css";

export default function Stats() {
    const [total, setTotal] = useState(0);
    const [lowStock, setLowStock] = useState(0);

    useEffect(() => {
        api.get("/items").then(res => {
            setTotal(res.data.length);
            setLowStock(res.data.filter(i => i.quantity < i.minStock).length);
        });
    }, []);

    return (
        <>
            <div className="stat-card">
                <h4>Total Items</h4>
                <p>{total}</p>
            </div>

            <div className="stat-card warning">
                <h4>Low Stock</h4>
                <p>{lowStock}</p>
            </div>
        </>
    );
}
