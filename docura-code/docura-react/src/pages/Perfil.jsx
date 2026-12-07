import { useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import NavbarApp from "../components/NavbarApp";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Perfil() {
  const { user, updateUser } = useAuth();
  const [avatar, setAvatar] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const save = async e => {
    e.preventDefault();
    try {
      const changes = {};
      if (password) changes.password = password;
      if (avatar) changes.avatar = avatar;
      await api.patch(`/users/${user.id}`, changes);
      if (avatar) updateUser({ avatar });
      setPassword(""); setMsg("Perfil actualizado.");
    } catch { setMsg("No se pudo actualizar. Vuelve a iniciar sesión."); }
  };
  return <>
    <NavbarApp />
    <Container className="py-4" style={{ maxWidth: 480 }}>
      <h1 className="h3">Mi perfil</h1>
      <p>{user.nombre}<br />{user.email}</p>
      {msg && <Alert variant="info">{msg}</Alert>}
      <Form onSubmit={save}>
        <Form.Label>Nueva contraseña</Form.Label>
        <Form.Control type="password" minLength={6} value={password} onChange={e => setPassword(e.target.value)} />
        <Form.Label className="mt-3">Nueva foto</Form.Label>
        <Form.Control type="file" accept="image/*" onChange={e => setAvatar(e.target.files[0] ? `/uploads/${e.target.files[0].name}` : "")} />
        <Button type="submit" variant="dark" className="mt-3">Guardar</Button>
      </Form>
    </Container>
  </>;
}
