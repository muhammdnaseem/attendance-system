import React, { Component } from "react";
import NavBar from "../components/navbar";
import "../css/timetable.css";
import "../components/timetableSupport";
import SingleStuEvent from "../components/singleStuEvent";
import "../css/home.css";
import bgImage from "../images/bg4.jpg";
import axios from "axios";
import Footer from "../components/footer";
import LoadingComponent from "../components/loadingComponent";
import {
  WEEK_DAYS,
  TIMETABLE_TIMES,
  toTimeTableByDay,
  parseStoredTimeTable,
} from "../utils/timetableUtils";

const FIND_STU_SCHEDULE_BASE = "/schedule/findscheduledetailsbystudent/";

function runTimetableLayout() {
  setTimeout(() => {
    if (window.initTimetableLayout) window.initTimetableLayout();
  }, 50);
}

class StudentTimeTable extends Component {
  state = {
    timeTable: [[], [], [], [], []],
    loading: false,
  };

  componentDidMount() {
    this.loadTimetable();
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.loading && !prevState.loading) {
      runTimetableLayout();
    }
  }

  loadTimetable = () => {
    const sid = localStorage.getItem("sid");
    if (!sid) {
      const timeTable = parseStoredTimeTable("studentTimeTable");
      this.setState({ timeTable, loading: true }, runTimetableLayout);
      return;
    }

    axios
      .get(FIND_STU_SCHEDULE_BASE + sid)
      .then((response) => {
        const raw = Array.isArray(response.data) ? response.data : [];
        const timeTableByDay = toTimeTableByDay(raw, false);
        localStorage.setItem(
          "studentTimeTable",
          JSON.stringify({ result: timeTableByDay })
        );
        this.setState({ timeTable: timeTableByDay, loading: true }, runTimetableLayout);
      })
      .catch(() => {
        const timeTable = parseStoredTimeTable("studentTimeTable");
        this.setState({ timeTable, loading: true }, runTimetableLayout);
      });
  };

  createSchedule = (dayIndex) => {
    const timeTable = this.state.timeTable;
    if (!Array.isArray(timeTable) || dayIndex < 0 || dayIndex >= timeTable.length)
      return null;
    const tmp = timeTable[dayIndex];
    if (!Array.isArray(tmp) || tmp.length === 0) return null;
    return tmp.map((schedule, index) => (
      <SingleStuEvent
        key={schedule[5] || `${dayIndex}-${index}`}
        start={schedule[0]}
        end={schedule[1]}
        eventType={schedule[2]}
        eventName={schedule[3]}
        roomNo={schedule[4]}
      />
    ));
  };

  render() {
    if (!this.state.loading) {
      return <LoadingComponent />;
    }

    return (
      <React.Fragment>
        <NavBar pageName="Time table" />
        <div style={{ marginBottom: "10%" }}>
          <img src={bgImage} className="homeloginImg" alt="" />
          <div>
            <br />
            <div className="tt-outer">
              <div className="cd-schedule loading">
                <div className="timeline">
                  <ul>
                    {TIMETABLE_TIMES.map((time, index) => (
                      <li key={index}>
                        <span>{time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="events">
                  <ul className="wrap">
                    {WEEK_DAYS.map((day, index) => (
                      <li key={index} className="events-group">
                        <div className="top-info">
                          <span>{day}</span>
                        </div>
                        <ul>{this.createSchedule(index)}</ul>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="cover-layer" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </React.Fragment>
    );
  }
}

export default StudentTimeTable;
