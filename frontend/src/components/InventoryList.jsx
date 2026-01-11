import { useEffect, useState } from "react";
import api from "../api";
import "./Inventory.css";

export default function InventoryList({ role }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/items").then(res => setItems(res.data));
  }, []);

  return (
    <div className="table-card">
      <h3>Inventory</h3>

      <table className="inventory-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>SKU</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Actions</th> {/* ✅ Explicit column */}
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item._id}>
              <td>{item.itemName}</td>
              <td>{item.sku}</td>
              <td>{item.quantity}</td>

              <td>
                {item.quantity < item.minStock ? (
                  <span className="badge danger">Low</span>
                ) : (
                  <span className="badge success">OK</span>
                )}
              </td>

              {/* ✅ ACTION BUTTONS */}
              <td className="action-cell">
                <button
                  className="action-btn update"
                  onClick={() =>
                    api.put(`/items/${item._id}`, {
                      quantity: item.quantity + 1
                    })
                  }
                >
                  Update
                </button>

                {role === "admin" && (
                  <button
                    className="action-btn delete"
                    onClick={() =>
                      api.delete(`/items/${item._id}`)
                    }
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
