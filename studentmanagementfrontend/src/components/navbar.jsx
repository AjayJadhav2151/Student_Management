import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";

function BasicExample() {
  return (
    <Navbar expand="lg" variant="dark" style={{ background: "#16213e" }}>
      <Container className="d-flex justify-content-between align-items-center">
        {/* Brand on left */}
        <Navbar.Brand
          as={Link}
          to="/students"
          className="fw-bold"
          style={{ fontSize: "2rem", letterSpacing: "2px" }}
        >
          <span style={{ color: "#ffa726" }}>STUDENT</span>{" "}
          <span style={{ color: "white" }}>MANAGEMENT</span>
        </Navbar.Brand>

        {/* Nav links on right */}
        <Nav className="align-items-center" style={{ gap: "2.5rem" }}>
          <Nav.Link as={Link} to="/students" className="text-white fw-bold">
            All Students
          </Nav.Link>
          <Nav.Link as={Link} to="/students/add" className="text-white fw-bold">
            Add Student
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default BasicExample;
