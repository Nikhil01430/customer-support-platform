import { useState } from "react";
import "./TicketForm.css";

const emptyForm = { title: "", description: "", priority: "Medium" };

export default function TicketForm({ onAddTicket }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const found = {};
    if (!form.title.trim()) found.title = "Enter a title.";
    if (form.description.trim().length < 10)
      found.description = "Write at least 10 characters.";

    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    onAddTicket({ ...form, id: Date.now(), status: "Open" });
    setForm(emptyForm);
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="description">Description</label>
      <textarea id="description" name="description" rows="4"
        value={form.description} onChange={handleChange} />
      {errors.description && <p className="error">{errors.description}</p>}

      <label htmlFor="priority">Priority</label>
      <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit">Create ticket</button>
    </form>
  );
}

