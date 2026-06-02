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

const GET_LECTUREROOMS_URL = "/lecturerooms/all";
const FIND_LEC_SCHEDULE_BASE = "/schedule/findscheduledetailsbylecturer/";
window.$schArray = [];

function runTimetableLayout() {
  setTimeout(() => {
    if (window.initTimetableLayout) window.initTimetableLayout();
  }, 50);
}

class TimeTable extends Component {
  state = {
    timeTable: [[], [], [], [], []],
    newSchedules: [],
    startTime: "08:00",
    endTime: "08:00",
    dayOfWeek: "",
    lecturerId: null,
    roomId: "",
    courseId: "",
    labOrLecture: "",
    lectureRooms: [],
    courses: [],
    workDone: false,
    loading: false,
  };

  componentDidMount() {
    this.loadTimetableData();
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.loading && !prevState.loading) {
      runTimetableLayout();
    }
  }

  loadTimetableData = () => {
    const auth = "Bearer " + localStorage.getItem("token");
    const lid = localStorage.getItem("lid");

    axios.get(GET_LECTUREROOMS_URL, { headers: { Authorization: auth } })
      .then((r) => {
        const rooms = (r.data || []).map((x) => ({ ...x, roomId: x._id || x.roomId }));
        this.setState({ lectureRooms: rooms });
      })
      .catch(() => {});

    const setFromStorage = () => {
      const timeTable = parseStoredTimeTable("timeTable");
      try {
        const lc = JSON.parse(localStorage.getItem("lecCourses") || "{}");
        const courses = lc.courses || (Array.isArray(lc) ? lc : []);
        this.setState({ timeTable, courses, loading: true }, runTimetableLayout);
      } catch (e) {
        this.setState({ timeTable: [[], [], [], [], []], courses: [], loading: true }, runTimetableLayout);
      }
    };

    if (!lid) {
      setFromStorage();
      return;
    }

    // Explicit schedule fetch: GET /schedule/findscheduledetailsbylecturer/:lid
    axios.get(FIND_LEC_SCHEDULE_BASE + lid, { headers: { Authorization: auth } })
      .then((response) => {
        const raw = Array.isArray(response.data) ? response.data : [];
        const timeTableByDay = toTimeTableByDay(raw);
        const lc = JSON.parse(localStorage.getItem("lecCourses") || "{}");
        const courses = (lc.courses || []).map((c) => ({ ...c, courseId: c._id || c.courseId }));
        localStorage.setItem("timeTable", JSON.stringify({ result: timeTableByDay }));
        this.setState({ timeTable: timeTableByDay, courses, loading: true }, runTimetableLayout);
      })
      .catch(() => setFromStorage());
  }

  displayUpdates = () => {
    const auth = "Bearer " + localStorage.getItem("token");
    const lid = localStorage.getItem("lid");
    if (!lid) return;
    axios
      .get(FIND_LEC_SCHEDULE_BASE + lid, { headers: { Authorization: auth } })
      .then((response) => {
        const raw = Array.isArray(response.data) ? response.data : [];
        const timeTableByDay = toTimeTableByDay(raw);
        localStorage.setItem("timeTable", JSON.stringify({ result: timeTableByDay }));
        this.setState({ timeTable: timeTableByDay, workDone: true }, runTimetableLayout);
      })
      .catch(() => {});
  };

  deleteSingleEvent = (input) => {
    let tempTimeTable = this.state.timeTable;
    if (!Array.isArray(tempTimeTable) || tempTimeTable.length <= input.dayIndex) return;
    let dayItemsArray = tempTimeTable[input.dayIndex];
    if (!Array.isArray(dayItemsArray)) return;
    let tmpItem = dayItemsArray.filter((s, idx) => s[5] !== input.scheduleId);
    tempTimeTable[input.dayIndex] = tmpItem;
    localStorage.setItem(
      "timeTable",
      JSON.stringify({ result: tempTimeTable })
    );
    this.setState({ timeTable: tempTimeTable });
  };

  updateSingleEvent = (input) => {
    let tempTimeTable = this.state.timeTable;
    if (!Array.isArray(tempTimeTable) || tempTimeTable.length <= input.dayIndex) return;
    let dayItemsArray = tempTimeTable[input.dayIndex];
    if (!Array.isArray(dayItemsArray)) return;
    let tmpItem = dayItemsArray.filter((s, idx) => s[5] !== input.scheduleId);
    let target;
    for (let i in dayItemsArray) {
      if (dayItemsArray[i][5] === input.scheduleId) {
        target = dayItemsArray[i];
        ///////////////
        let courseNumber;
        let roomName;
        for (let i in this.state.courses) {
          if (this.state.courses[i].courseId === input.result.courseId) {
            courseNumber = this.state.courses[i].courseNumber;
          }
        }
        for (let i in this.state.lectureRooms) {
          if (this.state.lectureRooms[i].roomId === input.result.roomId) {
            roomName = this.state.lectureRooms[i].roomName;
          }
        }
        target[2] = "event-" + (input.result.labOrLecture + 1);
        target[3] =
          courseNumber + (input.result.labOrLecture === 1 ? " labs" : "");
        target[4] = roomName;
        tmpItem.push(target);
      }
    }
    tempTimeTable[input.dayIndex] = tmpItem;
    this.setState({ timeTable: tempTimeTable });
  };

  createSchedule = (dayIndex) => {
    const timeTable = this.state.timeTable;
    if (!Array.isArray(timeTable) || dayIndex < 0 || dayIndex >= timeTable.length) return null;
    const tmp = timeTable[dayIndex];
    if (!Array.isArray(tmp) || tmp.length === 0) return null;
    return tmp.map((schedule, index) => (
      <SingleStuEvent
        key={schedule[5] || index}
        start={schedule[0]}
        end={schedule[1]}
        eventType={schedule[2]}
        eventName={schedule[3]}
        roomNo={schedule[4]}
        dayIndex={dayIndex}
        index={index}
        scheduleId={schedule[5]}
        deleteSingleEvent={this.deleteSingleEvent}
        updateSingleEvent={this.updateSingleEvent}
        lectureRooms={this.state.lectureRooms}
        courses={this.state.courses}
      ></SingleStuEvent>
    ));
  };

  createNewSchedule = () => {
    let tmpArray = [...this.state.newSchedules];

    let tmp = {
      startTime: this.state.startTime,
      endTime: this.state.endTime,
      dayOfWeek: this.state.dayOfWeek,
      lecturerId: localStorage.getItem("lid"),
      courseId: this.state.courseId,
      roomId: this.state.roomId,
      labOrLecture: this.state.labOrLecture,
    };

    window.$schArray.push(tmp);

    tmpArray.push(tmp);
    this.setState({
      newSchedules: tmpArray,
      startTime: "08:00",
      endTime: "08:00",
      dayOfWeek: "",
      lecturerId: "",
      courseId: "",
      roomId: "",
      labOrLecture: "",
    });
  };

  updateField = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  render() {
    if (this.state.loading === false)
      return <LoadingComponent></LoadingComponent>;

    return (
      <React.Fragment>
        <NavBar pageName="Time table"></NavBar>
        <div>
          <img src={bgImage} className="homeloginImg"></img>
          <div>
            <br />

            <div className="tt-outer">
              <div className="cd-schedule loading ">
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

                <div className="cover-layer"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </React.Fragment>
    );
  }
}

export default TimeTable;
