import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import NavbarApp from "../../components/NavbarApp";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      await register(form);
      navigate("/login", { state: { registered: true } });
    } catch {
      setError("No fue posible crear la cuenta. Comprueba si el correo ya está registrado y que el backend esté activo.");
    } finally { setLoading(false); }
  };

  return <>
    <NavbarApp />
    <div className="acceso">
      <img src="/img/login.jpg" alt="" />
      <Container className="auth-container">
      <Card className="auth-card border-0 shadow-sm"><Card.Body className="p-4 p-md-5">
        <h1 className="h3 fw-bold">Crear cuenta</h1>
        <p className="text-secondary">Regístrate como cliente de Docura.</p>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={submit}>
          <Form.Group className="mb-3"><Form.Label>Nombre completo</Form.Label>
            <Form.Control name="nombre" required value={form.nombre} onChange={change} />
          </Form.Group>
          <Form.Group className="mb-3"><Form.Label>Correo electrónico</Form.Label>
            <Form.Control name="email" type="email" required value={form.email} onChange={change} />
          </Form.Group>
          <Form.Group className="mb-4"><Form.Label>Contraseña</Form.Label>
            <Form.Control name="password" type="password" minLength={6} required value={form.password} onChange={change} />
          </Form.Group>
          <Form.Group className="mb-3"><Form.Label>Foto de perfil (opcional)</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={e => {
              const file = e.target.files[0];
              setForm({ ...form, avatar: file ? `/uploads/${file.name}` : "" });
            }} />
          </Form.Group>
          <Button type="submit" variant="dark" className="w-100" disabled={loading}>{loading ? "Creando cuenta..." : "Registrarme"}</Button>
        </Form>
        <p className="mt-3 mb-0 text-center">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </Card.Body></Card>
    </Container>
    </div>
  </>;
}
