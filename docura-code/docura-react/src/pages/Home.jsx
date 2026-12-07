import { Link } from "react-router-dom";
import NavbarApp from "../components/NavbarApp";
import Footer from "../components/Footer";

export default function Home() {
  return <>
    <NavbarApp />
    <section className="portada">
      <div>
        <p>Postres artesanales</p>
        <h1>Hechos con amor,<br /><span>para endulzar</span><br />tus momentos</h1>
        <p>Descubre nuestros postres artesanales, elaborados con ingredientes de calidad y mucho amor.</p>
        <Link className="btn btn-dark me-2" to="/productos">Ver menú</Link>
        <Link className="btn btn-outline-dark" to="/productos">Realizar pedido</Link>
        <div className="d-flex gap-4 mt-4">
          <p><strong>Entregas rápidas</strong><br />Pedidos frescos y a tiempo</p>
          <p><strong>Hecho con amor</strong><br />Cada postre con cariño</p>
        </div>
      </div>
      <img src="/img/portada.jpg" alt="Torta de limón decorada" />
    </section>
    <Footer />
  </>;
}
