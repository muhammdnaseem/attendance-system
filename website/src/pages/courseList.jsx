import React, { Component } from "react";
import NavBar from "../components/navbar";
import bgImage from "../images/bg4.jpg";
import Footer from "../components/footer";
import "../css/home.css";
import axios from "axios";
import LoadingComponent from "../components/loadingComponent";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@material-ui/core";
import * as StudentService from "../services/StudentService";

const COURSES_ALL = "/courses/all";
const COURSES_ADD = "/courses/add";
const COURSES_UPDATE = "/courses/update";
const COURSES_DELETE = "/courses/delete";

class CourseList extends Component {
  state = {
    courses: [],
    loading: false,
    error: null,
    addOpen: false,
    editOpen: false,
    editId: null,
    form: {
      courseNumber: "",
      courseName: "",
      semester: 1,
      departmentName: "",
      days: 1,
    },
  };

  getAuth = () => "Bearer " + localStorage.getItem("token");

  loadCourses = () => {
    const auth = this.getAuth();
    axios
      .get(COURSES_ALL, { headers: { Authorization: auth } })
      .then((res) => {
        this.setState({ courses: Array.isArray(res.data) ? res.data : [], error: null });
      })
      .catch((err) => {
        this.setState({
          error: err.response?.data?.message || "Failed to load courses",
          courses: [],
        });
      });
  };

  componentDidMount() {
    this.loadCourses();
    this.setState({ loading: true });
  }

  handleOpenAdd = () => {
    this.setState({
      addOpen: true,
      form: { courseNumber: "", courseName: "", semester: 1, departmentName: "", days: 1 },
    });
  };

  handleCloseAdd = () => this.setState({ addOpen: false });

  handleOpenEdit = (course) => {
    this.setState({
      editOpen: true,
      editId: course._id,
      form: {
        courseNumber: course.courseNumber || "",
        courseName: course.courseName || "",
        semester: course.semester || 1,
        departmentName: course.departmentName || "",
        days: course.days || 1,
      },
    });
  };

  handleCloseEdit = () => this.setState({ editOpen: false, editId: null });

  handleFormChange = (field, value) => {
    this.setState((s) => ({ form: { ...s.form, [field]: value } }));
  };

  handleAddSubmit = () => {
    const { form } = this.state;
    if (!form.courseNumber.trim() || !form.courseName.trim() || !form.departmentName) {
      return;
    }
    const auth = this.getAuth();
    axios
      .post(COURSES_ADD, form, { headers: { Authorization: auth } })
      .then(() => {
        this.handleCloseAdd();
        this.loadCourses();
      })
      .catch((err) => {
        this.setState({ error: err.response?.data?.message || "Failed to add course" });
      });
  };

  handleEditSubmit = () => {
    const { form, editId } = this.state;
    if (!editId || !form.courseNumber.trim() || !form.courseName.trim() || !form.departmentName) {
      return;
    }
    const auth = this.getAuth();
    axios
      .put(COURSES_UPDATE + "/" + editId, form, { headers: { Authorization: auth } })
      .then(() => {
        this.handleCloseEdit();
        this.loadCourses();
      })
      .catch((err) => {
        this.setState({ error: err.response?.data?.message || "Failed to update course" });
      });
  };

  handleDelete = (id) => {
    if (!window.confirm("Delete this course?")) return;
    const auth = this.getAuth();
    axios
      .delete(COURSES_DELETE + "/" + id, { headers: { Authorization: auth } })
      .then(() => this.loadCourses())
      .catch((err) => {
        this.setState({ error: err.response?.data?.message || "Failed to delete course" });
      });
  };

  render() {
    const departments = StudentService.getDepartmentCollection();
    const { courses, loading, error, addOpen, editOpen, form } = this.state;

    if (!loading) return <LoadingComponent />;

    return (
      <React.Fragment>
        <img src={bgImage} className="homeloginImg" alt="background" />
        <NavBar pageName="Course List" />
        <div className="admin-outer" style={{ padding: "2rem" }}>
          <h2 style={{ marginBottom: "1rem" }}>Manage Courses</h2>
          <p style={{ marginBottom: "1rem" }}>
            Create and edit courses here. Courses are used when building timetables (Modify Timetables).
          </p>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <Button variant="contained" color="primary" onClick={this.handleOpenAdd} style={{ marginBottom: "1rem" }}>
            Add course
          </Button>
          {courses.length === 0 && !error && <p>No courses yet. Add one above.</p>}
          {courses.length > 0 && (
            <TableContainer component={Paper} style={{ maxWidth: 900 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Course code</TableCell>
                    <TableCell>Course name</TableCell>
                    <TableCell>Semester</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Days</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courses.map((c) => (
                    <TableRow key={c._id}>
                      <TableCell>{c.courseNumber}</TableCell>
                      <TableCell>{c.courseName}</TableCell>
                      <TableCell>{c.semester}</TableCell>
                      <TableCell>{c.departmentName}</TableCell>
                      <TableCell>{c.days}</TableCell>
                      <TableCell>
                        <Button size="small" onClick={() => this.handleOpenEdit(c)}>Edit</Button>
                        <Button size="small" color="secondary" onClick={() => this.handleDelete(c._id)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>

        <Dialog open={addOpen} onClose={this.handleCloseAdd}>
          <DialogTitle>Add course</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Course code"
              value={form.courseNumber}
              onChange={(e) => this.handleFormChange("courseNumber", e.target.value)}
              placeholder="e.g. CO321"
              style={{ marginTop: 8 }}
            />
            <TextField
              fullWidth
              label="Course name"
              value={form.courseName}
              onChange={(e) => this.handleFormChange("courseName", e.target.value)}
              placeholder="e.g. Software Engineering"
              style={{ marginTop: 8 }}
            />
            <FormControl fullWidth style={{ marginTop: 8 }}>
              <InputLabel>Department</InputLabel>
              <Select
                value={form.departmentName}
                onChange={(e) => this.handleFormChange("departmentName", e.target.value)}
                label="Department"
              >
                {departments.map((d) => (
                  <MenuItem key={d.id} value={d.title}>{d.title}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              type="number"
              fullWidth
              label="Semester"
              value={form.semester}
              onChange={(e) => this.handleFormChange("semester", parseInt(e.target.value, 10) || 1)}
              inputProps={{ min: 1, max: 8 }}
              style={{ marginTop: 8 }}
            />
            <TextField
              type="number"
              fullWidth
              label="Days per week"
              value={form.days}
              onChange={(e) => this.handleFormChange("days", parseInt(e.target.value, 10) || 1)}
              inputProps={{ min: 1 }}
              style={{ marginTop: 8 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleCloseAdd}>Cancel</Button>
            <Button onClick={this.handleAddSubmit} color="primary">Add</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={editOpen} onClose={this.handleCloseEdit}>
          <DialogTitle>Edit course</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Course code"
              value={form.courseNumber}
              onChange={(e) => this.handleFormChange("courseNumber", e.target.value)}
              style={{ marginTop: 8 }}
            />
            <TextField
              fullWidth
              label="Course name"
              value={form.courseName}
              onChange={(e) => this.handleFormChange("courseName", e.target.value)}
              style={{ marginTop: 8 }}
            />
            <FormControl fullWidth style={{ marginTop: 8 }}>
              <InputLabel>Department</InputLabel>
              <Select
                value={form.departmentName}
                onChange={(e) => this.handleFormChange("departmentName", e.target.value)}
                label="Department"
              >
                {departments.map((d) => (
                  <MenuItem key={d.id} value={d.title}>{d.title}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              type="number"
              fullWidth
              label="Semester"
              value={form.semester}
              onChange={(e) => this.handleFormChange("semester", parseInt(e.target.value, 10) || 1)}
              inputProps={{ min: 1, max: 8 }}
              style={{ marginTop: 8 }}
            />
            <TextField
              type="number"
              fullWidth
              label="Days per week"
              value={form.days}
              onChange={(e) => this.handleFormChange("days", parseInt(e.target.value, 10) || 1)}
              inputProps={{ min: 1 }}
              style={{ marginTop: 8 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleCloseEdit}>Cancel</Button>
            <Button onClick={this.handleEditSubmit} color="primary">Save</Button>
          </DialogActions>
        </Dialog>

        <Footer />
      </React.Fragment>
    );
  }
}

export default CourseList;
