import Carousel from 'react-bootstrap/Carousel';
import logo1 from './images/logo1.png';
import logo2 from './images/logo2.png';

function Home() {
  return (
    <Carousel  data-bs-theme="light" style={{ backgroundColor: "#b8895c" }}>
      <Carousel.Item>
        <img
        className="d-block w-100"
        src={logo1}
        alt="logo1"
        style={{ height: "500px", objectFit: "cover" }}
        />
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={logo2}
          alt="logo2"
          style={{ height: "450px", objectFit: " contain" }}
        />
      </Carousel.Item>
    </Carousel>
  );
}

export default Home;