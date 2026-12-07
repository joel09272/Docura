import { Link } from "react-router-dom";
import NavbarApp from "../components/NavbarApp";
import Footer from "../components/Footer";

const bloques = [
  ["Misión", "Endulzar la vida de nuestros clientes con postres artesanales de la mejor calidad."],
  ["Visión", "Ser la marca de postres artesanales preferida por nuestros clientes."],
  ["Calidad", "Usamos ingredientes frescos y seleccionados cuidadosamente."],
  ["Cercanía", "Creamos experiencias dulces y cercanas en cada celebración."],
];

export default function Nosotros() {
  return <>
    <NavbarApp />
    <section className="portada">
      <div><h1>Sobre <span>Doçura</span></h1>
        <p>Creamos postres artesanales que combinan tradición, calidad e innovación.</p>
        <Link className="btn btn-dark" to="/productos">Conoce nuestro menú</Link></div>
      <img src="/img/nosotros.jpg" alt="Decoración de una torta" />
    </section>
    <div className="container row g-4 mx-auto py-4">
      {bloques.map(([t, x]) => <div className="col-md-3" key={t}><h2 className="h5">{t}</h2><p>{x}</p></div>)}
    </div>
    <Footer />
  </>;
}
