import { useEffect, useState } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import api from "../../services/api";

const empty = { nombre: "", descripcion: "", precio: "", costoUnitario: "", categoria: "tortas", imagen: "", activo: true };

export default function Productos() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try { const { data } = await api.get("/productos"); setItems(data); setError(""); }
    catch { setError("No se pudieron consultar los productos. Revisa el backend."); }
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setShow(true); };
  const openEdit = item => {
    setEditing(item.id);
    setForm({ nombre: item.nombre || "", descripcion: item.descripcion || "", precio: item.precio ?? "", costoUnitario: item.costoUnitario ?? "", categoria: item.categoria || "tortas", imagen: item.imagen || "", activo: item.activo !== false });
    setShow(true);
  };
  const save = async e => {
    e.preventDefault(); setBusy(true); setError("");
    const payload = { ...form, precio: Number(form.precio), costoUnitario: Number(form.costoUnitario) };
    try {
      if (editing) await api.patch(`/productos/${editing}`, payload);
      else await api.post("/productos", payload);
      setShow(false); await load();
    } catch { setError("No se pudo guardar el producto."); }
    finally { setBusy(false); }
  };
  const remove = async id => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    try {
      const { data: pedidos } = await api.get("/pedidos");
      if (pedidos.some(p => String(p.productoId) === String(id)))
        return setError("Tiene pedidos: márcalo como inactivo en lugar de eliminarlo.");
      await api.delete(`/productos/${id}`); await load();
    }
    catch { setError("No se pudo eliminar el producto."); }
  };

  return <>
    <div className="d-flex justify-content-between align-items-center mb-3">
      <div><h1 className="h3 fw-bold mb-1">Productos</h1><p className="text-secondary mb-0">Administración del catálogo.</p></div>
      <Button variant="dark" onClick={openNew}>Nuevo producto</Button>
    </div>
    {error && <Alert variant="warning">{error}</Alert>}
    <div className="row g-3">{items.map(item => <div className="col-md-4" key={item.id}>
      <div className="card h-100">
        {item.imagen && <img src={item.imagen} alt={item.nombre} className="card-img-top foto" />}
        <div className="card-body">
          <h2 className="h5">{item.nombre}</h2>
          <p>{item.descripcion}</p>
          <p>Precio: ${Number(item.precio).toLocaleString("es-CO")}<br />
            Costo: ${Number(item.costoUnitario).toLocaleString("es-CO")}<br />
            {item.activo === false ? "Inactivo" : "Activo"}</p>
          <Button as={Link} to={`/admin/productos/${item.id}/receta`} size="sm" variant="dark">Receta</Button>{" "}
          <Button size="sm" variant="outline-secondary" onClick={() => openEdit(item)}>Editar</Button>{" "}
          <Button size="sm" variant="outline-danger" onClick={() => remove(item.id)}>Eliminar</Button>
        </div>
      </div>
    </div>)}</div>
    <Modal show={show} onHide={() => setShow(false)} centered>
      <Form onSubmit={save}><Modal.Header closeButton><Modal.Title>{editing ? "Editar producto" : "Nuevo producto"}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2"><Form.Label>Nombre</Form.Label><Form.Control required value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })}/></Form.Group>
          <Form.Group className="mb-2"><Form.Label>Descripción</Form.Label><Form.Control as="textarea" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })}/></Form.Group>
          <Form.Group className="mb-2"><Form.Label>Categoría</Form.Label><Form.Select value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })}><option value="tortas">Tortas</option><option value="reposteria">Repostería</option><option value="postres">Postres</option></Form.Select></Form.Group>
          <div className="row"><Form.Group className="col"><Form.Label>Precio de venta</Form.Label><Form.Control type="number" min="0" required value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })}/></Form.Group>
          <Form.Group className="col"><Form.Label>Costo unitario</Form.Label><Form.Control type="number" min="0" required value={form.costoUnitario} onChange={e => setForm({ ...form, costoUnitario: e.target.value })}/></Form.Group></div>
          <Form.Group className="mt-2"><Form.Label>Imagen</Form.Label><Form.Control type="file" accept="image/*" onChange={e => e.target.files[0] && setForm({ ...form, imagen: `/uploads/${e.target.files[0].name}` })}/></Form.Group>
          <Form.Check className="mt-3" label="Producto activo" checked={form.activo} onChange={e => setForm({ ...form, activo: e.target.checked })}/>
        </Modal.Body>
        <Modal.Footer><Button variant="secondary" onClick={() => setShow(false)}>Cancelar</Button><Button type="submit" variant="dark" disabled={busy}>{busy ? "Guardando..." : "Guardar"}</Button></Modal.Footer>
      </Form>
    </Modal>
  </>;
}
