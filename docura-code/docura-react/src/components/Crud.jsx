import { useEffect, useState } from "react";
import { Alert, Button, Form, Table } from "react-bootstrap";
import api from "../services/api";

// CRUD reutilizable. fields: [clave, etiqueta, tipo]
export default function Crud({ title, path, fields }) {
  const empty = Object.fromEntries(fields.map(([k]) => [k, ""]));
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [id, setId] = useState(null);
  const [error, setError] = useState("");
  const [texto, setTexto] = useState("");
  const run = async (action) => {
    try {
      if (action) await action();
      setItems((await api.get(`/${path}`)).data);
      setError("");
    } catch { setError("No se pudo completar la operación. Revisa el backend."); }
  };
  useEffect(() => { run(); }, []);
  const reset = () => { setId(null); setForm(empty); };
  const save = (e) => {
    e.preventDefault();
    const data = { ...form };
    fields.forEach(([k, , t]) => { if (t === "number") data[k] = Number(data[k]); });
    run(async () => {
      if (id) await api.patch(`/${path}/${id}`, data);
      else await api.post(`/${path}`, data);
      reset();
    });
  };
  return <>
    <h1 className="h3 fw-bold mb-3">{title}</h1>
    {error && <Alert variant="warning">{error}</Alert>}
    <Form onSubmit={save} className="row g-2 mb-3">
      {fields.map(([k, label, type = "text"]) => <div className="col-md-4" key={k}>
        <Form.Label>{label}</Form.Label>
        <Form.Control type={type} min="0" step="any" required value={form[k]}
          onChange={e => setForm({ ...form, [k]: e.target.value })} />
      </div>)}
      <div className="col-12">
        <Button type="submit" variant="dark">{id ? "Guardar cambios" : "Agregar"}</Button>{" "}
        {id && <Button variant="secondary" onClick={reset}>Cancelar</Button>}
      </div>
    </Form>
    <Form.Control className="mb-2" placeholder="Buscar..." value={texto} onChange={e => setTexto(e.target.value)} />
    <Table responsive hover className="bg-white">
      <thead><tr>{fields.map(([k, label]) => <th key={k}>{label}</th>)}<th>Acciones</th></tr></thead>
      <tbody>{items.filter(i => fields.some(([k]) => String(i[k] ?? "").toLowerCase().includes(texto.toLowerCase()))).map(item => <tr key={item.id}>
        {fields.map(([k]) => <td key={k}>{item[k]}</td>)}
        <td className="text-nowrap">
          <Button size="sm" variant="outline-secondary" onClick={() => {
            setId(item.id);
            setForm(Object.fromEntries(fields.map(([k]) => [k, item[k] ?? ""])));
          }}>Editar</Button>{" "}
          <Button size="sm" variant="outline-danger" onClick={() => {
            if (window.confirm(path === "clientes" ? "También se borrarán sus pedidos. ¿Continuar?" : "¿Eliminar este registro?")) run(() => api.delete(`/${path}/${item.id}`));
          }}>Eliminar</Button>
        </td>
      </tr>)}</tbody>
    </Table>
  </>;
}
