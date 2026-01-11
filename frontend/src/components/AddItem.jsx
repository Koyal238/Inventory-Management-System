import { useState } from "react";
import api from "../api";
import "./Form.css";

export default function AddItem() {
  const [item, setItem] = useState({});

  const addItem = async () => {
    await api.post("/items", item);
    alert("Item Added");
  };

  return (
    <div className="form-card">
      <h3>Add New Item</h3>

      <div className="form-grid">
        <input placeholder="Item Name" onChange={e => setItem({ ...item, itemName: e.target.value })} />
        <input placeholder="SKU" onChange={e => setItem({ ...item, sku: e.target.value })} />
        <input placeholder="Quantity" type="number" onChange={e => setItem({ ...item, quantity: +e.target.value })} />
        <input placeholder="Min Stock" type="number" onChange={e => setItem({ ...item, minStock: +e.target.value })} />
        <input placeholder="Unit" onChange={e => setItem({ ...item, unit: e.target.value })} />
        <input placeholder="Supplier" onChange={e => setItem({ ...item, supplier: e.target.value })} />
      </div>

      <button className="primary-btn" onClick={addItem}>
        ➕ Add Item
      </button>
    </div>
  );
}
