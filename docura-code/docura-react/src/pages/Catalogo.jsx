import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Container, Form, Row, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import NavbarApp from "../components/NavbarApp";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const hoy = () => new Date().toLocaleDateString("en-CA");

export default function Catalogo() {
  const { user } = useAuth();
  const esCliente = user?.rol === "cliente";
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [form, setForm] = useState({ productoId: "", cantidad: 1, fechaEntrega: "", direccion: "", telefono: "" });
  const [msg, setMsg] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [texto, setTexto] = useState("");

  const buscarCliente = async () =>
    (await api.get("/clientes")).data.find(c => c.correo === user.email);

  const load = async () => {
    try {
      setProductos((await api.get("/productos")).data.filter(p => p.activo !== false));
      if (!esCliente) return;
      const cliente = await buscarCliente();
      if (cliente) setPedidos((await api.get("/pedidos")).data.filter(p => String(p.clienteId) === String(cliente.id)));
    } catch { setMsg("No se pudo cargar la información."); }
  };
  useEffect(() => { load(); }, []);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const pedir = async e => {
    e.preventDefault();
    try {
      const producto = productos.find(p => String(p.id) === form.productoId);
      const cliente = await buscarCliente() || (await api.post("/clientes", {
        nombre: user.nombre, correo: user.email, telefono: form.telefono
      })).data;
      const cantidad = Number(form.cantidad);
      await api.post("/pedidos", {
        clienteId: cliente.id, productoId: producto.id, cantidad,
        precioUnitario: producto.precio, total: producto.precio * cantidad,
        direccion: form.direccion, canal: "web", estado: "pendiente",
        fechaPedido: hoy(), fechaEntrega: form.fechaEntrega
      });
      setMsg("Pedido registrado.");
      load();
    } catch { setMsg("No se pudo registrar el pedido."); }
  };

  return <>
    <NavbarApp />
    <Container className="py-4">
      <h1 className="h3 fw-bold">Nuestros postres</h1>
      <p>Elige tu favorito y endulza tu día.</p>
      <Form.Control className="mb-2" placeholder="Buscar" value={texto} onChange={e => setTexto(e.target.value)} />
      <div className="d-flex flex-wrap gap-2 mb-3">
        {["todas", ...new Set(productos.map(p => p.categoria))].map(c =>
          <Button key={c} size="sm" variant={c === categoria ? "dark" : "outline-dark"} onClick={() => setCategoria(c)}>{c}</Button>)}
      </div>
      <Row className="g-3 mb-4">{productos.filter(p => (categoria === "todas" || p.categoria === categoria) && p.nombre.toLowerCase().includes(texto.toLowerCase())).map(p => <Col md={4} key={p.id}><Card className="h-100">
        {p.imagen && <Card.Img variant="top" src={p.imagen} className="foto" />}<Card.Body>
        <Card.Title>{p.nombre}</Card.Title><Card.Text>{p.descripcion}</Card.Text>
        <strong>${Number(p.precio).toLocaleString("es-CO")}</strong>
        {esCliente && <Button as="a" href="#pedido" size="sm" variant="dark" className="ms-3" onClick={() => setForm({ ...form, productoId: String(p.id) })}>Pedir</Button>}
      </Card.Body></Card></Col>)}</Row>
      {msg && <Alert variant="info">{msg}</Alert>}
      {!esCliente ? <p><Link to="/login">Inicia sesión como cliente</Link> para hacer pedidos.</p> : <>
        <h2 className="h4" id="pedido">Mi pedido</h2>
        <Form onSubmit={pedir} className="row g-2 mb-4">
          <div className="col-md-4"><Form.Select required name="productoId" value={form.productoId} onChange={change}>
            <option value="">Producto...</option>
            {productos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </Form.Select></div>
          <div className="col-md-2"><Form.Control required type="number" min="1" name="cantidad" aria-label="Cantidad" value={form.cantidad} onChange={change} /></div>
          <div className="col-md-3"><Form.Control required type="date" min={hoy()} name="fechaEntrega" aria-label="Fecha de entrega" value={form.fechaEntrega} onChange={change} /></div>
          <div className="col-md-4"><Form.Control required name="direccion" placeholder="Dirección de entrega" value={form.direccion} onChange={change} /></div>
          <div className="col-md-3"><Form.Control required name="telefono" placeholder="Teléfono" value={form.telefono} onChange={change} /></div>
          <div className="col-md-2"><Button type="submit" variant="dark">Pedir</Button></div>
        </Form>
        <h2 className="h4">Mis pedidos</h2>
        <Table responsive>
          <thead><tr><th>Entrega</th><th>Total</th><th>Estado</th></tr></thead>
          <tbody>{pedidos.map(p => <tr key={p.id}><td>{p.fechaEntrega}</td><td>${Number(p.total).toLocaleString("es-CO")}</td><td>{p.estado}</td></tr>)}</tbody>
        </Table>
      </>}
    </Container>
    <Footer />
  </>;
}
