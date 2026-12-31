
const statuses = ["Open", "In Progress", "Resolved"];

export default function Dashboard({ tickets }) {
  return (
    <div className="cards">
      <div className="card">
        <p>Total</p>
        <strong>{tickets.length}</strong>
      </div>

      {statuses.map((status) => (
        <div className="card" key={status}>
          <p>{status}</p>
          <strong>{tickets.filter((t) => t.status === status).length}</strong>
        </div>
      ))}
    </div>
  );
}