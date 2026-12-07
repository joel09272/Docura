import { useEffect, useState } from "react";
import { Alert, Card, Col, Row } from "react-bootstrap";
import api from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ productos: 0, clientes: 0, pedidos: 0, inventario: 0 });
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all(["productos", "clientes", "pedidos", "inventario"].map(key => api.get(`/${key}`)))
      .then(results => setStats({
        productos: results[0].data.length, clientes: results[1].data.length,
        pedidos: results[2].data.length, inventario: results[3].data.length
      }))
      .catch(() => setError("No se pudieron cargar los indicadores. Verifica que JSON Server esté activo."));
  }, []);
  return <>
    <h1 className="h3 fw-bold mb-1">Panel administrativo</h1>
    <p className="text-secondary mb-4">Resumen general de Docura.</p>
    {error && <Alert variant="warning">{error}</Alert>}
    <Row className="g-3">
      {Object.entries({ "Productos": stats.productos, "Clientes": stats.clientes, "Pedidos": stats.pedidos, "Registros de inventario": stats.inventario }).map(([label, value]) =>
        <Col sm={6} xl={3} key={label}><Card className="border-0 shadow-sm h-100"><Card.Body>
          <div className="text-secondary">{label}</div><div className="display-6 fw-bold">{value}</div>
        </Card.Body></Card></Col>
      )}
    </Row>
  </>;
}
