import { NavLink, Outlet } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const MenuPrivado = () => {
    return (
        <>
            <Navbar expand="lg" className="bg-danger navbar-dark">
                <Container>
                    <NavLink className="navbar-brand" to="/privado">Home</NavLink>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <NavLink className="nav-link" to="usuario">Perfil</NavLink>
                            <NavLink className="nav-link" to="carrinho">Carrinho</NavLink>
                            <NavDropdown title="Ações" id="basic-nav-dropdown">
                                <NavLink className="dropdown-item" to="sobre">Sobre</NavLink>
                                <NavLink className="dropdown-item" to="login">Logout</NavLink>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
            
        </>
    );
}

export default MenuPrivado;

