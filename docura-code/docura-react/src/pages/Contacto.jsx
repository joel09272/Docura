import { useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import NavbarApp from "../components/NavbarApp";
import Footer from "../components/Footer";
import api from "../services/api";

const vacio = { nombre: "", telefono: "", correo: "", asunto: "", mensaje: "" };

export default function Contacto() {
  const [form, setForm] = useState(vacio);
  const [msg, setMsg] = useState("");
  const enviar = async e => {
    e.preventDefault();
    try { await api.post("/mensajes", form); setForm(vacio); setMsg("Mensaje enviado."); }
    catch { setMsg("No se pudo enviar el mensaje."); }
  };
  return <>
    <NavbarApp />
    <Container className="py-4" style={{ maxWidth: 700 }}>
      <h1>Contáctanos</h1>
      <p>Escríbenos y con gusto te atenderemos.</p>
      {msg && <Alert variant="info">{msg}</Alert>}
      <Form onSubmit={enviar}>
        {[["nombre", "Nombre completo"], ["telefono", "Teléfono / WhatsApp"], ["correo", "Correo electrónico"], ["asunto", "Asunto"], ["mensaje", "Mensaje"]].map(([k, label]) =>
          <Form.Group className="mb-2" key={k} controlId={k}>
            <Form.Label>{label}</Form.Label>
            <Form.Control required type={k === "correo" ? "email" : "text"} as={k === "mensaje" ? "textarea" : "input"}
              value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
          </Form.Group>)}
        <Button type="submit" variant="dark">Enviar mensaje</Button>
      </Form>
    </Container>
    <Footer />
  </>;
}
