import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can send data to server or API
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Container id="contact" className="my-5 d-flex justify-content-center">
      <Card
        style={{ maxWidth: "600px", width: "100%" }}
        className="p-4 shadow-sm"
      >
        <h3 className="text-center mb-4">Contact Us</h3>

        {submitted && (
          <Alert
            variant="success"
            onClose={() => setSubmitted(false)}
            dismissible
          >
            Thank you! We’ll get back to you soon.
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formName" className="mb-3">
            <Form.Label>Your Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="formEmail" className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="formMessage" className="mb-4">
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Type your message..."
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
            />
          </Form.Group>

          <div className="d-grid">
            <Button variant="outline-info" type="submit">
              Send Message
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}
