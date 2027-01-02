import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const statuses = ["Open", "In Progress", "Resolved"];

export default function StatusChart({ tickets }) {
  const data = statuses.map((status) => ({
    name: status,
    count: tickets.filter((t) => t.status === status).length,
  }));

  return (
    <div className="card">
      <h3>Tickets by status</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}