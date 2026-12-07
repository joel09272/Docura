import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import NavbarApp from "../../components/NavbarApp";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError(""); setLoading(true);
    try {
      const user = await login(email, password);
      const role = String(user.rol || "").toLowerCase();
      navigate(role === "admin" ? "/admin" : role === "repostero" ? "/repostero" : "/cliente");
    } catch {
      setError("No fue posible iniciar sesión. Verifica tus credenciales y que el backend esté activo.");
    } finally { setLoading(false); }
  };

  return <>
    <NavbarApp />
    <div className="acceso">
      <img src="/img/login.jpg" alt="" />
      <Container className="auth-container">
      <Card className="auth-card border-0 shadow-sm"><Card.Body className="p-4 p-md-5">
        <h1 className="h3 fw-bold">Bienvenido a Docura</h1>
        <p className="text-secondary">Ingresa con tu cuenta.</p>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={submit}>
          <Form.Group className="mb-3"><Form.Label>Correo electrónico</Form.Label>
            <Form.Control type="email" required value={email} onChange={e => setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-4"><Form.Label>Contraseña</Form.Label>
            <Form.Control type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </Form.Group>
          <Button type="submit" variant="dark" className="w-100" disabled={loading}>{loading ? "Ingresando..." : "Iniciar sesión"}</Button>
        </Form>
        <p className="mt-3 mb-0 text-center">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
      </Card.Body></Card>
    </Container>
    </div>
  </>;
}
