import React from "react";
import { Container, Button } from "react-bootstrap";
import styles from "./HeroSection.module.css";
export default function HeroSection() {
  return (
    <div
      id="home"
      className={`${styles.heroSection} text-white text-center d-flex align-items-center justify-content-center`}
    >
      <div className={styles.overlay}></div>
      <Container className="position-relative z-2">
        <h1 className="display-3 fw-bold mb-3">Come Home Happy</h1>
        <p className="lead mb-4">We will clean for you!</p>
        <Button variant="info" size="lg" className="fw-semibold px-5">
          BOOK A CLEANING
        </Button>
      </Container>
    </div>
  );
}
