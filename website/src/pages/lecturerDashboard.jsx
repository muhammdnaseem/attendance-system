import React, { Component } from "react";
import NavBar from "../components/navbar";
import CourseList from "../components/courseList";
import LecturerCard from "../components/lecturerCard";
import bgImage from "../images/bg4.jpg";
import axios from "axios";
import "../css/home.css";
import "../css/lecturerDashboard.css";
import LoadingComponent from "../components/loadingComponent";
import Footer from "../components/footer";
import { toTimeTableByDay } from "../utils/timetableUtils";

const LECT_ALL_COURSES_URL = "/lec/find/allcourses";
const FIND_LEC_SCHEDULE_URL = "/schedule/findscheduledetailsbylecturer/";

class LecturerDashboard extends Component {
  state = {
    courses: [],
    details: [],
    searchWord: null,
    page: "attendance",
    timeTable: [],
    loading1: false,
    loading2: false,
  };

  componentDidMount() {
    const auth = "Bearer " + localStorage.getItem("token");

    const lid = localStorage.getItem("lid");
    axios
      .get(LECT_ALL_COURSES_URL, {
        headers: { Authorization: auth },
      })
      .then((response) => {
        const data = Array.isArray(response.data) ? response.data : [];
        localStorage.setItem("lecCourses", JSON.stringify({ courses: data }));
        this.setState({ courses: data, loading1: true });
      })
      .catch((error) => {
        console.log("error =", error);
        this.setState({ courses: [], loading1: true });
      });

    this.setState({ searchWord: "" });

    const lec_tt_url = FIND_LEC_SCHEDULE_URL + (lid || "");
    axios
      .get(lec_tt_url, { headers: { Authorization: auth } })
      .then((response) => {
        const raw = Array.isArray(response.data) ? response.data : [];
        const timeTableByDay = toTimeTableByDay(raw);
        localStorage.setItem("timeTable", JSON.stringify({ result: timeTableByDay }));
        this.setState({ timeTable: timeTableByDay, loading2: true });
      })
      .catch((error) => {
        console.log("error =", error);
        this.setState({ timeTable: [], loading2: true });
      });
  }

  onSerchValueChanged = (e) => {
    this.setState({ searchWord: e.target.value });
  };
  render() {
    if (this.state.loading1 && this.state.loading2) {
      return (
        <div>
          <NavBar pageName="Lecturer Dashboard" />
          <img src={bgImage} className="homeloginImg"></img>
          <h2 className="hm-title lc-title">Student Attendance</h2>
          <CourseList
            page={this.state.page}
            courses={this.state.courses}
            sw={this.state.searchWord}
          />
          <LecturerCard
            data={
              localStorage.getItem("lfn") + " " + localStorage.getItem("lln")
            }
            courses={this.state.courses}
            oc={this.onSerchValueChanged}
          />

          <Footer />
        </div>
      );
    }
    return <LoadingComponent></LoadingComponent>;
  }
}

export default LecturerDashboard;
