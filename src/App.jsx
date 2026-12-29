import { useState, useEffect } from "react";
import TicketForm from "./components/TicketForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("tickets");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");

  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  function changeStatus(id, status) {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  const visible = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (priority === "All" || t.priority === priority)
  );

  return (
    <main style={{ padding: 16 }}>
      <h1>Support desk</h1>
      <Dashboard tickets={tickets} />
      <TicketForm onAddTicket={(ticket) => setTickets([ticket, ...tickets])} />

      <h2>Tickets ({visible.length} of {tickets.length})</h2>

      <input placeholder="Search by title" value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <ul>
        {visible.map((t) => (
          <li key={t.id}>
            {t.title} ({t.priority})
            <select value={t.status}
              onChange={(e) => changeStatus(t.id, e.target.value)}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
          </li>
        ))}
      </ul>
    </main>
  );
}