import { useEffect, useState } from "react";
import { Alert, Button, Form, Table } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

// Relación productos - insumos (tabla producto_insumos del SQL)
export default function Receta() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [insumos, setInsumos] = useState([]);
  const [receta, setReceta] = useState([]);
  const [form, setForm] = useState({ inventarioId: "", cantidad: "" });
  const [msg, setMsg] = useState("");
  const run = async (action) => {
    try {
      if (action) await action();
      const [p, i, r] = await Promise.all([api.get(`/productos/${id}`), api.get("/inventario"), api.get("/recetas")]);
      setProducto(p.data); setInsumos(i.data);
      setReceta(r.data.filter(x => String(x.productoId) === id));
    } catch { setMsg("No se pudo completar la operación."); }
  };
  useEffect(() => { run(); }, [id]);
  const insumo = x => insumos.find(i => String(i.id) === String(x.inventarioId));
  const costo = receta.reduce((s, x) => s + x.cantidad * (insumo(x)?.costoUnitario || 0), 0);
  const agregar = e => {
    e.preventDefault();
    if (receta.some(x => String(x.inventarioId) === form.inventarioId)) return setMsg("Ese insumo ya está en la receta.");
    run(async () => {
      await api.post("/recetas", { productoId: id, inventarioId: form.inventarioId, cantidad: Number(form.cantidad) });
      setForm({ inventarioId: "", cantidad: "" }); setMsg("");
    });
  };
  return <>
    <Link to="/admin/productos">Volver a productos</Link>
    <h1 className="h3 my-3">Receta: {producto?.nombre}</h1>
    {msg && <Alert variant="info">{msg}</Alert>}
    <Form onSubmit={agregar} className="row g-2 mb-3">
      <div className="col-md-5"><Form.Select required value={form.inventarioId} onChange={e => setForm({ ...form, inventarioId: e.target.value })}>
        <option value="">Insumo...</option>
        {insumos.map(i => <option key={i.id} value={i.id}>{i.nombre} ({i.unidad})</option>)}
      </Form.Select></div>
      <div className="col-md-3"><Form.Control required type="number" min="0.001" step="0.001" placeholder="Cantidad" value={form.cantidad} onChange={e => setForm({ ...form, cantidad: e.target.value })} /></div>
      <div className="col-md-2"><Button type="submit" variant="dark">Agregar</Button></div>
    </Form>
    <Table responsive className="bg-white">
      <thead><tr><th>Insumo</th><th>Cantidad</th><th>Acción</th></tr></thead>
      <tbody>{receta.map(x => <tr key={x.id}>
        <td>{insumo(x)?.nombre}</td><td>{x.cantidad} {insumo(x)?.unidad}</td>
        <td><Button size="sm" variant="outline-danger" onClick={() => run(() => api.delete(`/recetas/${x.id}`))}>Quitar</Button></td>
      </tr>)}</tbody>
    </Table>
    <p className="fs-5">Costo de insumos: ${Math.round(costo).toLocaleString("es-CO")}</p>
    <Button variant="outline-dark" disabled={!receta.length} onClick={() => run(async () => {
      await api.patch(`/productos/${id}`, { costoUnitario: Math.round(costo) });
      setMsg("Costo del producto actualizado.");
    })}>Usar como costo del producto</Button>
  </>;
}
