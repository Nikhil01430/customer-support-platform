import { useState } from "react";
import { useParams, Link } from "react-router";

export default function TicketDetails({ tickets, onAddComment, onEdit }) {
  const { id } = useParams();
  const [text, setText] = useState("");
  const ticket = tickets.find((t) => t.id === Number(id));

  if (!ticket) return <p>Ticket not found. <Link to="/">Go back</Link></p>;

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(ticket.id, text.trim());
    setText("");
  }

  return (
    <div>
      <Link to="/">← Back</Link>
      <h2>{ticket.title}</h2>
      <p>{ticket.description}</p>
      <p>Priority: {ticket.priority} | Status: {ticket.status}</p>

      <h3>Comments</h3>
      <ul>
        {(ticket.comments || []).map((c, i) => <li key={i}>{c}</li>)}
      </ul>

      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment" />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}