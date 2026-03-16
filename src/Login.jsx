import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Login = () => {
    const [usuario, setUsuario] = useState("");
    const navigate = useNavigate();
    const isAuth = !!localStorage.getItem("usuario");

    return (
        <>
            {!isAuth ? (
                <div className="d-flex justify-content-center mt-5">
                    <Form style={{ width: "350px" }}>
                        <Form.Group className="mb-3" controlId="formUsuario">
                            <Form.Label>Usuário</Form.Label>
                            <Form.Control type="text" placeholder="Digite seu usuário" value={usuario}
                                onChange={(e) => setUsuario(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Senha</Form.Label>
                            <Form.Control type="password" placeholder="Password" />
                        </Form.Group>

                        <div className="d-flex justify-content-center">
                            <Button variant="danger" onClick={() => { localStorage.setItem("usuario", usuario); navigate('/privado'); }}>Login</Button>
                        </div>
                    </Form>
                </div>
            ) : (
                <div className="d-flex justify-content-center mt-4">
                    <Button
                        variant="danger"
                        onClick={() => {
                            localStorage.removeItem("usuario");
                            navigate('/');
                        }}
                    >
                        Logout
                    </Button>
                </div>
            )}
        </>
    )
}

export default Login;