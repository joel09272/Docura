import { useEffect, useState } from "react";
import { Alert, Badge, Button, Table } from "react-bootstrap";
import api from "../../services/api";

const next = { pendiente: "en_preparacion", en_preparacion: "listo", listo: "entregado" };
export default function Pedidos() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [productos, setProductos] = useState([]);
  const load = async () => {
    try { const { data } = await api.get("/pedidos"); setItems(data); setError(""); }
    catch { setError("No se pudieron cargar los pedidos."); }
  };
  useEffect(() => { load(); api.get("/productos").then(r => setProductos(r.data)).catch(() => {}); }, []);
  const advance = async item => {
    const estado = String(item.estado || "").toLowerCase();
    if (!next[estado]) return;
    try { await api.patch(`/pedidos/${item.id}`, { estado: next[estado] }); await load(); }
    catch { setError("No se pudo actualizar el estado del pedido."); }
  };
  return <>
    <h1 className="h3 fw-bold mb-1">Pedidos</h1>
    <p className="text-secondary mb-4">Consulta y actualiza el avance de los pedidos.</p>
    {error && <Alert variant="warning">{error}</Alert>}
    <div className="table-responsive bg-white rounded shadow-sm p-2"><Table hover className="mb-0 align-middle">
      <thead><tr><th>Pedido</th><th>Producto</th><th>Entrega</th><th>Estado</th><th>Acción</th></tr></thead>
      <tbody>{items.map(item => <tr key={item.id}>
        <td>#{item.id}</td><td>{productos.find(p => String(p.id) === String(item.productoId))?.nombre || `Producto #${item.productoId}`} x{item.cantidad}</td><td>{item.fechaEntrega || "Sin fecha"}</td>
        <td><Badge bg="secondary">{item.estado}</Badge></td>
        <td><Button size="sm" variant="outline-dark" disabled={!next[String(item.estado).toLowerCase()]} onClick={() => advance(item)}>Avanzar estado</Button></td>
      </tr>)}
      {!items.length && <tr><td colSpan="5" className="text-center text-secondary py-4">No hay pedidos registrados.</td></tr>}</tbody>
    </Table></div>
  </>;
}
