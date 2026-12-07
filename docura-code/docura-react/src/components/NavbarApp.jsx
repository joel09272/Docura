import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavbarApp() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate("/");
  };

  return (
    <Navbar variant="light" expand="lg" className="shadow-sm">
      <Container fluid>
        <Navbar.Brand as={Link} to="/"><img className="logo" src="/img/logo.png" alt="Doçura" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="docura-navbar" />
        <Navbar.Collapse id="docura-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/productos">Nuestro Menú</Nav.Link>
            <Nav.Link as={Link} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={Link} to="/contacto">Contacto</Nav.Link>
          </Nav>
          {user ? (
            <Nav>
              <NavDropdown align="end" title={user.avatar
                ? <img className="avatar" src={user.avatar} alt="Mi cuenta" />
                : <span>{user.nombre || user.email}</span>}>
                <NavDropdown.Header>{user.email} ({user.rol})</NavDropdown.Header>
                <NavDropdown.Item onClick={() => navigate("/perfil")}>Editar perfil</NavDropdown.Item>
                <NavDropdown.Item onClick={salir}>Cerrar sesión</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          ) : (
            <Nav className="gap-lg-2">
              <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
              <Nav.Link as={Link} to="/registro">Registrarme</Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
