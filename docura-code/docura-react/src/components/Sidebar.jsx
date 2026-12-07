import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function Sidebar({ items = [] }) {
  return (
    <aside className="docura-sidebar">
      <div className="small text-uppercase fw-bold text-secondary mb-3">Menú de trabajo</div>
      <Nav className="flex-column gap-1">
        {items.map((item) => (
          <Nav.Link key={item.to} as={NavLink} to={item.to} end={item.end}>
            {item.label}
          </Nav.Link>
        ))}
      </Nav>
    </aside>
  );
}
