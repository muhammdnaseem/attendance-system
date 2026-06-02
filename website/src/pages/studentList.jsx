import React, { Component } from "react";
import NavBar from "../components/navbar";
import bgImage from "../images/bg4.jpg";
import Footer from "../components/footer";
import "../css/home.css";
import axios from "axios";
import LoadingComponent from "../components/loadingComponent";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@material-ui/core";

const GET_ALL_STUDENTS_URI = "/admin/all/students";

class StudentList extends Component {
  state = {
    students: [],
    loading: false,
    error: null,
  };

  componentDidMount() {
    const auth = "Bearer " + localStorage.getItem("token");
    axios
      .get(GET_ALL_STUDENTS_URI, {
        headers: { Authorization: auth },
      })
      .then((res) => {
        this.setState({ students: Array.isArray(res.data) ? res.data : [], loading: true });
      })
      .catch((err) => {
        this.setState({
          error: err.response?.data?.message || "Failed to load students",
          loading: true,
        });
      });
  }

  render() {
    if (!this.state.loading) {
      return <LoadingComponent />;
    }

    return (
      <React.Fragment>
        <img src={bgImage} className="homeloginImg" alt="background" />
        <NavBar pageName="Student List" />
        <div className="admin-outer" style={{ padding: "2rem" }}>
          <h2 style={{ marginBottom: "1rem" }}>All Students</h2>
          {this.state.error && (
            <p style={{ color: "red" }}>{this.state.error}</p>
          )}
          {!this.state.error && this.state.students.length === 0 && (
            <p>No students registered yet.</p>
          )}
          {!this.state.error && this.state.students.length > 0 && (
            <TableContainer component={Paper} style={{ maxWidth: 900 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Registration No.</TableCell>
                    <TableCell>First Name</TableCell>
                    <TableCell>Last Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Semester</TableCell>
                    <TableCell>Year</TableCell>
                    <TableCell title="Stored encrypted; set when creating student">Password</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {this.state.students.map((s) => (
                    <TableRow key={s._id || s.studentID}>
                      <TableCell>{s.regNumber || s.userName}</TableCell>
                      <TableCell>{s.firstName}</TableCell>
                      <TableCell>{s.lastName}</TableCell>
                      <TableCell>{s.email}</TableCell>
                      <TableCell>{s.department}</TableCell>
                      <TableCell>{s.semester}</TableCell>
                      <TableCell>{s.year}</TableCell>
                      <TableCell title="Stored encrypted; set when creating student">—</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>
        <Footer />
      </React.Fragment>
    );
  }
}

export default StudentList;
