
import "./Layout.css";
import { NavLink } from "react-router";
export default function Layout({ children }) {
  return (
    <div className="shell">
     <aside className="sidebar">
  <h2>HelpDesk</h2>
  <NavLink to="/">Dashboard</NavLink>
</aside>
      <div className="content">{children}</div>
    </div>
  );
}