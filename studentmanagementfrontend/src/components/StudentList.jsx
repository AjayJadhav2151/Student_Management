import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Container, Card, Table, Button } from "react-bootstrap";

const apiBase = "http://localhost:8081";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get(`${apiBase}/student/allstudents`)
      .then((response) => setStudents(response.data))
      .catch((error) => console.error(error));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`${apiBase}/student/delete/${id}`);
      alert("Student deleted successfully!");
      setStudents(students.filter((student) => student.studid !== id));
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  return (
    <Container style={{ minHeight: "80vh", padding: "2rem" }}>
      <Card className="p-4 shadow-sm border-0 bg-light" style={{ maxWidth: "900px", margin: "auto" }}>
        <h3 className="mb-4 text-primary fw-semibold text-center">All Students</h3>
        <Table striped bordered hover responsive className="bg-white">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Education</th>
              <th>DOB</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-3 text-muted">
                  No students available.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.studid}>
                  <td>{student.studid}</td>
                  <td>{student.studname}</td>
                  <td>{student.studemail}</td>
                  <td>{student.highereducation}</td>
                  <td>{student.dob}</td>
                  <td className="text-center">
                    <Link to={`/students/update/${student.studid}`}>
                      <Button variant="outline-primary" size="sm" className="me-2">
                        Edit
                      </Button>
                    </Link>
                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(student.studid)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}

export default StudentList;
