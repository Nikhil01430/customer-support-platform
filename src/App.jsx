import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router";
import TicketForm from "./components/TicketForm";
import Dashboard from "./components/Dashboard";
import TicketDetails from "./components/TicketDetails";
import Customers from "./components/customers";


export default function App() {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("tickets");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [loading, setLoading] = useState(() => !localStorage.getItem("tickets"));
  const [error, setError] = useState("");
const [activity, setActivity] = useState(() => {
  // read "activity"; return the parsed array, or []
  const saved = localStorage.getItem("activity");
  return saved ? JSON.parse(saved) : [];
});

  useEffect(() => {
    if (!loading) localStorage.setItem("tickets", JSON.stringify(tickets));
    localStorage.setItem("activity", JSON.stringify(activity));
  }, [tickets, activity, loading]);

  useEffect(() => {
    if (!loading) return;
    let ignore = false;

    async function load() {
      try {
        const res = await fetch("/tickets.json");
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        if (ignore) return;
        setTickets((current) => [...current, ...data]);
      } catch {
        if (!ignore) setError("Could not load sample tickets.");
      }
      if (!ignore) setLoading(false);
    }

    load();
    return () => { ignore = true; };
  }, [loading]);

  function changeStatus(id, status) {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function deleteTicket(id) {
  if (!window.confirm("Delete this ticket?")) return;

  const ticket = tickets.find((t) => t.id === id);  // new line 1
  logActivity(`Deleted: ${ticket.title}`);            // new line 2

  setTickets(tickets.filter((t) => t.id !== id));     // already there
}
  function addComment(id, text) {
  setTickets(tickets.map((t) =>
    t.id === id ? { ...t, comments: [...(t.comments || []), text] } : t
  ));
}
function editTicket(id, title, description) {
  setTickets(tickets.map((t) =>
    t.id === id ? { ...t, title, description } : t
  ));
}
const rank = { High: 1, Medium: 2, Low: 3 };

  const visible = tickets.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
<span className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</span>
    )
    .sort((a, b) => rank[a.priority] - rank[b.priority]);


  const home = (
    <>
      <Dashboard tickets={tickets} />
      onAddTicket={(ticket) => {
  setTickets([ticket, ...tickets]);
  logActivity(`New ticket: ${ticket.title}`);
}}
<h3>Recent activity</h3>
<ul>
  {activity.map((a) => (
    <li key={a.id}>{a.message}</li>
  ))}
</ul>
    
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
            <Link to={`/tickets/${t.id}`}>{t.title}</Link> ({t.priority})
            <select value={t.status}
              onChange={(e) => changeStatus(t.id, e.target.value)}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
            <button onClick={() => deleteTicket(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <main style={{ padding: 16 }}>
      <h1>Support desk</h1>
      {loading && <p>Loading tickets...</p>}
      {error && <p className="error">{error}</p>}

      <Routes>
        <Route path="/" element={home} />
       <Route path="/tickets/:id" element={<TicketDetails tickets={tickets} onAddComment={addComment} />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/tickets/:id" element={<TicketDetails tickets={tickets} onAddComment={addComment} onEdit={editTicket} />} />
      </Routes>
    </main>
  );
}