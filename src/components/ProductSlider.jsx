import React, { useRef, useEffect, useState } from "react";
import { Carousel, Card, Button, Container, Row, Col } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ProductSlider() {
  const [products, setProducts] = useState([]);
  const carouselRef = useRef(null);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  const handlePrev = () => {
    carouselRef.current.prev();
  };

  const handleNext = () => {
    carouselRef.current.next();
  };

  return (
    <Container className="py-5 text-center" id="products">
      <h2 className="mb-4">Featured Products</h2>

      <div className="position-relative">
        <Button
          variant="outline-success"
          onClick={handlePrev}
          className="position-absolute top-50 start-0 translate-middle-y z-3"
          style={{ borderRadius: "50%", boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}
        >
          <FaChevronLeft />
        </Button>

        <Carousel
          controls={false}
          indicators={false}
          interval={3000}
          ref={carouselRef}
        >
          {products.map((product) => (
            <Carousel.Item key={product.id}>
              <Card
                className="text-center mx-auto"
                style={{ maxWidth: "18rem" }}
              >
                <Card.Img variant="top" src={product.image} />
                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text>{product.price}$</Card.Text>
                  <Button variant="outline-success">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Carousel.Item>
          ))}
        </Carousel>

        <Button
          variant="outline-success"
          onClick={handleNext}
          className="position-absolute top-50 end-0 translate-middle-y z-3"
          style={{ borderRadius: "50%", boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}
        >
          <FaChevronRight />
        </Button>
      </div>
    </Container>
  );
}
