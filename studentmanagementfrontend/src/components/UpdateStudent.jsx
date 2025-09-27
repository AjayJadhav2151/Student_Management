import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Card, Form, Button } from "react-bootstrap";

const apiBase = "http://localhost:8081";

function UpdateStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [studname, setStudname] = useState("");
  const [studemail, setStudemail] = useState("");
  const [highereducation, setHighereducation] = useState("");
  const [dob, setDob] = useState("");

  useEffect(() => {
    axios
      .get(`${apiBase}/student/findbyid/${id}`)
      .then((res) => {
        setStudname(res.data.studname);
        setStudemail(res.data.studemail);
        setHighereducation(res.data.highereducation);
        setDob(res.data.dob);
      })
      .catch((err) => console.error("Error fetching student:", err));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = { studname, studemail, highereducation, dob };

    try {
      await axios.put(`${apiBase}/student/update/${id}`, student);
      alert("Student updated successfully!");
      navigate("/students");
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  return (
    <Container style={{ minHeight: "80vh", padding: "2rem" }}>
      <Card className="p-4 shadow-sm border-0 bg-light" style={{ maxWidth: "480px", margin: "auto" }}>
        <h3 className="mb-4 text-primary fw-semibold text-center">Update Student</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="studentName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="John Dev"
              value={studname}
              onChange={(e) => setStudname(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="studentEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="name@example.com"
              value={studemail}
              onChange={(e) => setStudemail(e.target.value)}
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
            Update Student
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default UpdateStudent;
