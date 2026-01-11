export default function Navbar({ role }) {
    return (
        <div style={{ marginBottom: 10 }}>
            <strong>Menu:</strong>{" "}
            <span>Dashboard</span>{" | "}
            <span>Inventory</span>{" | "}
            {role === "admin" && <span>Reports</span>}
        </div>
    );
}
