import React, { useEffect, useState } from "react";

import { Container, Row, Col, Card } from "react-bootstrap";
export default function ReviewSlider() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch("/data/reviews.json")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Error fetching reviews:", err));
  }, []);

  return (
    <Container className="py-5 bg-light" id="about">
      <h2 className="text-center mb-5">What Customers Say</h2>
      <Row className="g-4">
        {reviews.map((r) => (
          <Col md={4} key={r.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <h5 className="mb-0">{r.name}</h5>
                </div>
                <Card.Text>"{r.body}"</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
