export default function ExportCSV({ data }) {
    const exportCSV = () => {
        const csv = [
            ["Item", "Qty", "Min Stock"],
            ...data.map(i => [i.itemName, i.quantity, i.minStock])
        ].map(r => r.join(",")).join("\n");

        const blob = new Blob([csv]);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "low_stock.csv";
        a.click();
    };

    return <button onClick={exportCSV}>Export CSV</button>;
}
