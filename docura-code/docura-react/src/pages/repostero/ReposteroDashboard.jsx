import { useEffect, useState } from "react";
import { Alert, Card, Col, Row } from "react-bootstrap";
import api from "../../services/api";

export default function ReposteroDashboard() {
  const [pedidos, setPedidos] = useState([]);
  const [insumos, setInsumos] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api.get("/pedidos"), api.get("/inventario")])
      .then(([p, i]) => { setPedidos(p.data); setInsumos(i.data); })
      .catch(() => setError("No se pudo cargar la información del taller."));
  }, []);
  const pendientes = pedidos.filter(p => ["pendiente", "en_preparacion"].includes(String(p.estado).toLowerCase())).length;
  const bajos = insumos.filter(i => Number(i.stockActual) <= Number(i.stockMinimo)).length;
  return <>
    <h1 className="h3 fw-bold mb-1">Panel de repostería</h1>
    <p className="text-secondary mb-4">Control de pedidos e insumos para producción.</p>
    {error && <Alert variant="warning">{error}</Alert>}
    <Row className="g-3">
      <Col md={6}><Card className="border-0 shadow-sm"><Card.Body><div className="text-secondary">Pedidos pendientes o en preparación</div><div className="display-5 fw-bold">{pendientes}</div></Card.Body></Card></Col>
      <Col md={6}><Card className="border-0 shadow-sm"><Card.Body><div className="text-secondary">Insumos en stock mínimo</div><div className="display-5 fw-bold">{bajos}</div></Card.Body></Card></Col>
    </Row>
  </>;
}
