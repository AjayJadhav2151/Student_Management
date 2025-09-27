import { useState } from "react";
import axios from "axios";
import { Container, Card, Form, Button } from "react-bootstrap";

const apiBase = "http://localhost:8081";

function AddStudent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [highereducation, setHighereducation] = useState("");
  const [dob, setDob] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = { studname: name, studemail: email, highereducation, dob };

    try {
      await axios.post(`${apiBase}/student/save`, student);
      alert("Student saved successfully!");
      setName("");
      setEmail("");
      setHighereducation("");
      setDob("");
    } catch (error) {
      console.error("Error saving student:", error);
    }
  };

  return (
    <Container style={{ minHeight: "80vh", padding: "2rem" }}>
      <Card className="p-4 shadow-sm border-0 bg-light" style={{ maxWidth: "480px", margin: "auto" }}>
        <h3 className="mb-4 text-primary fw-semibold text-center">Add New Student</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="studentName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="John Dev"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="studentEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="studentEducation">
            <Form.Label>Higher Education</Form.Label>
            <Form.Control
              type="text"
              placeholder="B.Tech"
              value={highereducation}
              onChange={(e) => setHighereducation(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-4" controlId="studentDOB">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100">
            Save Student
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AddStudent;
