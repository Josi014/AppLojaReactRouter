import ListGroup from 'react-bootstrap/ListGroup';

const Carrinho = () => {

  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  let total = 0;
  
  for (let i = 0; i < carrinho.length; i++) {
    total += carrinho[i].preco;
  }

  return (
    <>
      <h1>Carrinho:</h1>

      <ListGroup>
        {carrinho.map((item, index) => (
          <ListGroup.Item key={index}>
            {item.nome} - R$ {item.preco}
          </ListGroup.Item>
        ))}
      </ListGroup>

      <h2 class="text-end me-4 fw-bold">Total: R${total}</h2>

    </>
  );
}

export default Carrinho;