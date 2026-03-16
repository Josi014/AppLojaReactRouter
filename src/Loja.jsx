import { useNavigate } from "react-router-dom";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import bolo1 from './images/bolo1.jpg';
import bolo2 from './images/bolo2.jpeg';

const Loja = () => {
    const adicionarProduto = (produto) => {
    
      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
      carrinho.push(produto);
      localStorage.setItem("carrinho", JSON.stringify(carrinho));
      navigate("/privado");
    };

    const navigate = useNavigate();

    return (
      <div className="d-flex justify-content-center gap-4">
        <Card style={{ width: '18rem', margin: '20px'}}>
          <Card.Img variant="top" src={bolo1} />
          <Card.Body>
            <Card.Title>Bolo Marta Rocha</Card.Title>
            <Card.Text>Bolo Marta Rocha decorado com flores</Card.Text>
            <div className="d-flex justify-content-center">
                <Button variant="primary"
                onClick={() => adicionarProduto({nome: "Bolo de Marta Rocha", preco: 54.9})}
                >Comprar</Button>
            </div>      
          </Card.Body>
        </Card>
        <Card style={{ width: '18rem', margin: '20px'}}>
          <Card.Img variant="top" src={bolo2} />
          <Card.Body>
            <Card.Title>Bolo de chocolate</Card.Title>
            <Card.Text>Bolo de chocolate com morango</Card.Text>
            <div className="d-flex justify-content-center">
                <Button
                variant="primary"
                onClick={() => adicionarProduto({nome: "Bolo de chocolate", preco: 55.9})}
                >Comprar</Button>           
            </div>        
          </Card.Body>
        </Card>
    </div>
    );
}

export default Loja;