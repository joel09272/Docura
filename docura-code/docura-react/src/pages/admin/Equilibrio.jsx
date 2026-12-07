import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Equilibrio() {
  const [d, setD] = useState(null);
  const load = () => Promise.all([api.get("/costosFijos"), api.get("/productos")]).then(([c, p]) => {
    const activos = p.data.filter(x => x.activo !== false);
    const prom = k => activos.reduce((s, x) => s + Number(x[k]), 0) / (activos.length || 1);
    const fijos = c.data.reduce((s, x) => s + Number(x.montoMensual), 0);
    const precio = prom("precio"), margen = precio - prom("costoUnitario");
    const unidades = margen > 0 ? Math.ceil(fijos / margen) : null;
    setD({ fijos, precio, margen, unidades });
  }).catch(() => setD(null));
  useEffect(() => { load(); }, []);
  const $ = n => "$" + Math.round(n).toLocaleString("es-CO");
  if (!d) return <p>Sin datos todavía.</p>;
  return <>
    <h2 className="h4 fw-bold mt-4">Punto de equilibrio mensual</h2>
    <p>Costos fijos: {$(d.fijos)}. Precio promedio: {$(d.precio)}. Margen por unidad: {$(d.margen)}.</p>
    <p className="fs-5">{d.unidades === null
      ? "El margen no es positivo: revisa precios y costos."
      : `Debes vender ${d.unidades} unidades (${$(d.unidades * d.precio)}) para cubrir los costos.`}</p>
  </>;
}
