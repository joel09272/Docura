import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="pie">
    <strong className="marca">Doçura<small>Postres artesanales</small></strong>
    <nav><Link to="/">Inicio</Link><Link to="/productos">Nuestro Menú</Link><Link to="/nosotros">Nosotros</Link><Link to="/contacto">Contacto</Link></nav>
    <span>Dulces que enamoran</span>
  </footer>;
}
