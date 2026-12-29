const statuses = ["Open", "In Progress", "Resolved"];

export default function Dashboard({ tickets }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {statuses.map((status) => {
        const count = tickets.filter((t) => t.status === status).length;

        return (
          <div key={status}
            style={{ border: "1px solid #8a94a6", borderRadius: 8, padding: 12, minWidth: 100 }}>
            <p>{status}</p>
            <strong>{count}</strong>
          </div>
        );
      })}
    </div>
  );
}