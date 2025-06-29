import { Container, Nav, Navbar } from "react-bootstrap";

export default function NavBar() {
  return (
    <>
      <Navbar
        expand="lg"
        bg="light"
        variant="light"
        fixed="top"
        className="text-dark"
      >
        <Container>
          <Navbar.Brand href="#home">
            <span className="text-warning">Home</span>needs
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarNavDropdown" />
          <Navbar.Collapse id="navbarNavDropdown">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#products">products</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
