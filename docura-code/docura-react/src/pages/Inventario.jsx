import { useEffect, useState } from "react";
import { Alert, Badge, Button, Form, Table } from "react-bootstrap";
import api from "../services/api";

export default function Inventario() {
  const [items, setItems] = useState([]);
  const [mov, setMov] = useState({ inventarioId: "", tipoMovimiento: "entrada", cantidad: "", motivo: "" });
  const [msg, setMsg] = useState("");
  const load = () => api.get("/inventario").then(r => setItems(r.data)).catch(() => setMsg("No se pudo cargar el inventario."));
  useEffect(() => { load(); }, []);
  const change = e => setMov({ ...mov, [e.target.name]: e.target.value });
  const save = async e => {
    e.preventDefault();
    try {
      const { data: item } = await api.get(`/inventario/${mov.inventarioId}`);
      const cantidad = Number(mov.cantidad);
      const stock = Number(item.stockActual) + (mov.tipoMovimiento === "entrada" ? cantidad : -cantidad);
      if (stock < 0) return setMsg("No hay existencias suficientes.");
      await api.patch(`/inventario/${item.id}`, { stockActual: stock });
      await api.post("/movimientosInventario", { ...mov, cantidad, fecha: new Date().toLocaleDateString("en-CA") });
      setMov({ ...mov, cantidad: "", motivo: "" });
      setMsg("Movimiento registrado.");
      load();
    } catch { setMsg("No se pudo registrar el movimiento."); }
  };
  return <>
    <h2 className="h4 fw-bold my-3">Existencias y movimientos</h2>
    {msg && <Alert variant="info">{msg}</Alert>}
    <Form onSubmit={save} className="row g-2 mb-3">
      <div className="col-md-3"><Form.Select required name="inventarioId" value={mov.inventarioId} onChange={change}>
        <option value="">Insumo...</option>
        {items.map(i => <option key={i.id} value={i.id}>{i.nombre}</option>)}
      </Form.Select></div>
      <div className="col-md-2"><Form.Select name="tipoMovimiento" value={mov.tipoMovimiento} onChange={change}>
        <option value="entrada">Entrada</option><option value="salida">Salida</option>
      </Form.Select></div>
      <div className="col-md-2"><Form.Control required type="number" min="0.01" step="0.01" name="cantidad" placeholder="Cantidad" value={mov.cantidad} onChange={change} /></div>
      <div className="col-md-3"><Form.Control required name="motivo" placeholder="Motivo" value={mov.motivo} onChange={change} /></div>
      <div className="col-md-2"><Button type="submit" variant="dark">Registrar</Button></div>
    </Form>
    <Button size="sm" variant="outline-dark" className="mb-2" onClick={load}>Actualizar lista</Button>
    <Table responsive className="bg-white">
      <thead><tr><th>Insumo</th><th>Stock</th><th>Mínimo</th><th>Alerta</th></tr></thead>
      <tbody>{items.map(i => <tr key={i.id}>
        <td>{i.nombre}</td><td>{i.stockActual} {i.unidad}</td><td>{i.stockMinimo}</td>
        <td>{Number(i.stockActual) <= Number(i.stockMinimo) && <Badge bg="danger">Stock bajo</Badge>}</td>
      </tr>)}</tbody>
    </Table>
  </>;
}
