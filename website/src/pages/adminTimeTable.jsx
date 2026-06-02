import React, { Component } from "react";
import NavBar from "../components/navbar";
import "../css/timetable.css";
import "../components/timetableSupport";
import SingleEvent from "../components/singleEvent";
import "../css/home.css";
import bgImage from "../images/bg4.jpg";
import AddSchedules from "../components/addSchedules";
import PopOver from "../components/popOver";
import SubmitSchedules from "../components/submitSchedules";
import axios from "axios";
import Footer from "../components/footer";
import LoadingComponent from "../components/loadingComponent";
import {
  WEEK_DAYS,
  DAY_ORDER,
  TIMETABLE_TIMES,
  toTimeTableByDay,
  parseStoredTimeTable,
} from "../utils/timetableUtils";

const GET_LECTUREROOMS_URL = "/lecturerooms/all";
const GET_ALL_COURSES_URL = "/courses/all";
const SUBMIT_ALL_SCHEDULES_URL = "/schedule/add/all";
const FIND_LEC_SCHEDULE_URL = "/schedule/findscheduledetailsbylecturer/";
const LECT_ALL_COURSES_URL = "/lec/findallcoursesbylectureid/";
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
    formCourses: [], // all courses for dropdown when creating timetable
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

    axios
      .get(GET_LECTUREROOMS_URL, { headers: { Authorization: auth } })
      .then((response) => {
        const rooms = (response.data || []).map((r) => ({ ...r, roomId: r._id || r.roomId }));
        this.setState({ lectureRooms: rooms });
      })
      .catch(() => {});

    if (!lid) {
      const timeTable = parseStoredTimeTable("timeTable");
      try {
        const lc = JSON.parse(localStorage.getItem("lecCourses") || "{}");
        const courses = lc.courses || (Array.isArray(lc) ? lc : []);
        this.setState(
          { timeTable, courses, formCourses: courses, loading: true },
          runTimetableLayout
        );
      } catch (e) {
        this.setState(
          { timeTable: [[], [], [], [], []], courses: [], formCourses: [], loading: true },
          runTimetableLayout
        );
      }
      return;
    }

    Promise.all([
      axios.get(FIND_LEC_SCHEDULE_URL + lid, { headers: { Authorization: auth } }),
      axios.get(LECT_ALL_COURSES_URL + lid, { headers: { Authorization: auth } }),
      axios.get(GET_ALL_COURSES_URL, { headers: { Authorization: auth } }),
    ])
      .then(([scheduleRes, coursesRes, allCoursesRes]) => {
        const rawSchedules = Array.isArray(scheduleRes.data) ? scheduleRes.data : [];
        const courses = coursesRes.data || [];
        const allCourses = Array.isArray(allCoursesRes.data) ? allCoursesRes.data : [];
        const timeTableByDay = toTimeTableByDay(rawSchedules);
        const coursesWithId = (courses || []).map((c) => ({ ...c, courseId: c._id || c.courseId }));
        const formCoursesWithId = (allCourses || []).map((c) => ({ ...c, courseId: c._id || c.courseId }));
        localStorage.setItem("timeTable", JSON.stringify({ result: timeTableByDay }));
        localStorage.setItem("lecCourses", JSON.stringify({ courses: coursesWithId }));
        this.setState(
          { timeTable: timeTableByDay, courses: coursesWithId, formCourses: formCoursesWithId, loading: true },
          runTimetableLayout
        );
      })
      .catch(() => {
        const timeTable = parseStoredTimeTable("timeTable");
        try {
          const lc = JSON.parse(localStorage.getItem("lecCourses") || "{}");
          this.setState(
            {
              timeTable,
              courses: lc.courses || [],
              formCourses: lc.courses || [],
              loading: true,
            },
            runTimetableLayout
          );
        } catch (e) {
          this.setState(
            { timeTable: [[], [], [], [], []], courses: [], formCourses: [], loading: true },
            runTimetableLayout
          );
        }
      });
  };

  displayUpdates = () => {
    const auth = "Bearer " + localStorage.getItem("token");
    const lid = localStorage.getItem("lid");
    const url = lid ? FIND_LEC_SCHEDULE_URL + lid : FIND_LEC_SCHEDULE_URL;

    axios
      .get(url, {
        headers: {
          Authorization: auth,
        },
      })
      .then((response) => {
        const raw = Array.isArray(response.data) ? response.data : [];
        const timeTableByDay = toTimeTableByDay(raw);
        localStorage.setItem("timeTable", JSON.stringify({ result: timeTableByDay }));
        this.setState({ timeTable: timeTableByDay, workDone: true }, runTimetableLayout);
      })
      .catch((error) => {
        console.log("error =", error);
      });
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
        console.log("new_target = ", target);
        tmpItem.push(target);
      }
    }
    tempTimeTable[input.dayIndex] = tmpItem;
    localStorage.setItem(
      ////////////////////////////////////////////////////////////////////////////
      "timeTable",
      JSON.stringify({ result: tempTimeTable })
    );
    this.setState({ timeTable: tempTimeTable });
    // console.log('tempTimeTable = ',tempTimeTable);
  };

  createSchedule = (dayIndex) => {
    const timeTable = this.state.timeTable;
    if (!Array.isArray(timeTable) || dayIndex < 0 || dayIndex >= timeTable.length) {
      return <div></div>;
    }
    const tmp = timeTable[dayIndex];
    if (!Array.isArray(tmp) || tmp.length === 0) {
      return null;
    }
    return tmp.map((schedule, index) => (
      <SingleEvent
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
      ></SingleEvent>
    ));
  };

  deleteSchedule = (index) => {
    let tmp = this.state.newSchedules.filter((s, idx) => idx !== index);
    window.$schArray = [...tmp];
    this.setState({ newSchedules: tmp });
  };

  editSchedule = (sch, index) => {
    console.log("update = ", sch);
    let tmp = this.state.newSchedules.filter((s, idx) => idx !== index);
    window.$schArray = [...tmp];
    this.setState({
      newSchedules: tmp,
      startTime: sch.startTime,
      endTime: sch.endTime,
      dayOfWeek: sch.dayOfWeek,
      courseId: sch.courseId,
      labOrLecture: sch.labOrLecture,
      lecturerId: sch.lecturerId,
      roomId: sch.roomId,
    });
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

  submitSchedules = () => {
    let tmpArray = [...this.state.newSchedules];
    // console.log(window.$schArray);
    //send req to the backend
    let data = window.$schArray;
    const auth = "Bearer " + localStorage.getItem("token");
    axios
      .post(SUBMIT_ALL_SCHEDULES_URL, data, {
        headers: {
          Authorization: auth,
        },
      })
      .then((response) => {
        console.log("submit response = ", response);
        this.displayUpdates();
      })
      .catch((e) => {
        console.log("error = ", e);
      });
    //update timetable in the page itself
    console.log("timetable... = ", this.state.timeTable);
    let tempTimeTable = [...this.state.timeTable];
    for (let i in window.$schArray) {
      let target = window.$schArray[i];
      console.log("Index = " + i + "   ,element = " + JSON.stringify(target));
      let courseNumber;
      let roomName;
      for (let i in this.state.courses) {
        if (this.state.courses[i].courseId === target.courseId) {
          courseNumber = this.state.courses[i].courseNumber;
        }
      }
      for (let i in this.state.lectureRooms) {
        if (this.state.lectureRooms[i].roomId === target.roomId) {
          roomName = this.state.lectureRooms[i].roomName;
        }
      }
      let myArr = [];
      myArr[0] = target.startTime;
      myArr[1] = target.endTime;
      myArr[2] = "event-" + (target.labOrLecture + 1);
      myArr[3] = courseNumber;
      myArr[4] = roomName;
      let index = DAY_ORDER.indexOf(target.dayOfWeek);
      console.log("myArr = ", myArr);
      console.log("index = ", index);
      console.log("tempTimeTable = ", tempTimeTable);
      tempTimeTable[index].push(myArr);
    }
    //this.setState({ timeTable: tempTimeTable });
    //clear schedules
    window.$schArray = [];
  };

  displayPopOver = () => {
    if (this.state.workDone === true) {
      return (
        <PopOver info="TimeTable sucsesfully updated — Refresh the page!"></PopOver>
      );
    }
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

          <div className="tt-align-outer">
            <div className="tt-addschedule">
              <AddSchedules
                lectureRooms={this.state.lectureRooms}
                courses={this.state.formCourses.length ? this.state.formCourses : this.state.courses}
                st={this.state.startTime}
                oc={this.updateField}
                cns={this.createNewSchedule}
                startTime={this.state.startTime}
                endTime={this.state.endTime}
                dayOfWeek={this.state.dayOfWeek}
                lecturerId={this.state.lecturerId}
                courseId={this.state.courseId}
                roomId={this.state.roomId}
                labOrLecture={this.state.labOrLecture}
              ></AddSchedules>
            </div>

            <div className="tt-submitschedules">
              <SubmitSchedules
                schedules={this.state.newSchedules}
                ds={this.deleteSchedule}
                es={this.editSchedule}
                subs={this.submitSchedules}
              ></SubmitSchedules>
              <div className="tt-popOver">{this.displayPopOver()}</div>
            </div>
          </div>
        </div>
        <Footer />
      </React.Fragment>
    );
  }
}

export default TimeTable;
