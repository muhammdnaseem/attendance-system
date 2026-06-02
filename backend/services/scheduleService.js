const Schedule = require('../models/Schedule');
const Course = require('../models/Course');
const Student = require('../models/Student');
const Lecturer = require('../models/Lecturer');
const LectureRoom = require('../models/LectureRoom');

const findAll = async () => {
  return await Schedule.find();
};

const findById = async (scheduleId) => {
  const schedule = await Schedule.findById(scheduleId);
  if (!schedule) {
    throw new Error('Schedule not found');
  }
  return schedule;
};

// Convert "HH:mm" to minutes since midnight for comparison
const timeToMinutes = (t) => {
  if (!t || typeof t !== 'string') return 0;
  const parts = t.trim().split(':');
  const h = parseInt(parts[0], 10) || 0;
  const m = parseInt(parts[1], 10) || 0;
  return h * 60 + m;
};

// Check if two time ranges overlap (start1 < end2 && start2 < end1)
const timeRangesOverlap = (start1, end1, start2, end2) => {
  const s1 = timeToMinutes(start1);
  const e1 = timeToMinutes(end1);
  const s2 = timeToMinutes(start2);
  const e2 = timeToMinutes(end2);
  return s1 < e2 && s2 < e1;
};

const addSchedule = async (scheduleData) => {
  const { lecturerId, dayOfWeek, startTime, endTime } = scheduleData;
  if (lecturerId && dayOfWeek && startTime && endTime) {
    const existing = await Schedule.find({ lecturerId, dayOfWeek });
    for (const s of existing) {
      if (timeRangesOverlap(startTime, endTime, s.startTime, s.endTime)) {
        throw new Error(
          `Lecturer already has a class on ${dayOfWeek} at ${s.startTime}-${s.endTime}. Choose a different time or day.`
        );
      }
    }
  }

  const room = scheduleData.roomId ? await LectureRoom.findById(scheduleData.roomId) : null;
  const course = scheduleData.courseId ? await Course.findById(scheduleData.courseId) : null;
  const schedule = new Schedule({
    ...scheduleData,
    roomName: room ? room.roomName : (scheduleData.roomName || ''),
    courseNumber: course ? course.courseNumber : (scheduleData.courseNumber || '')
  });
  await schedule.save();

  if (course) {
    course.scheduleIds = course.scheduleIds || [];
    if (!course.scheduleIds.includes(schedule._id.toString())) {
      course.scheduleIds.push(schedule._id.toString());
      await course.save();
    }
  }

  return schedule;
};

const addAllSchedules = async (schedulesData) => {
  const schedules = [];
  for (const scheduleData of schedulesData) {
    const schedule = await addSchedule(scheduleData);
    schedules.push(schedule);
  }
  return schedules;
};

const findByCourse = async (courseId) => {
  return await Schedule.find({ courseId });
};

const findByLecturer = async (lecturerId) => {
  return await Schedule.find({ lecturerId: idStr(lecturerId) });
};

const idStr = (id) => (id == null ? '' : String(id));

const findByStudent = async (studentId) => {
  const student = await Student.findById(studentId);
  if (!student) {
    throw new Error('Student not found');
  }

  const courseIds = (student.courseSet || []).map(idStr).filter(Boolean);
  if (courseIds.length === 0) {
    return [];
  }

  return await Schedule.find({
    courseId: { $in: courseIds }
  });
};

const findScheduleDetailsByStudent = async (studentId) => {
  const schedules = await findByStudent(studentId);
  const courses = await Course.find({
    _id: { $in: schedules.map(s => s.courseId) }
  });
  const roomIds = [...new Set(schedules.map(s => s.roomId).filter(Boolean))];
  const rooms = roomIds.length ? await LectureRoom.find({ _id: { $in: roomIds } }) : [];

  return schedules.map(schedule => {
    const course = courses.find((c) => idStr(c._id) === idStr(schedule.courseId));
    const room = rooms.find((r) => idStr(r._id) === idStr(schedule.roomId));
    return {
      ...schedule.toObject(),
      courseName: course ? course.courseName : '',
      courseNumber: course ? course.courseNumber : (schedule.courseNumber || ''),
      roomName: room ? room.roomName : (schedule.roomName || '')
    };
  });
};

const findScheduleDetailsByLecturer = async (lecturerId) => {
  const schedules = await findByLecturer(lecturerId);
  const courseIds = [...new Set(schedules.map((s) => s.courseId).filter(Boolean))];
  const courses = courseIds.length
    ? await Course.find({ _id: { $in: courseIds } })
    : [];
  const roomIds = [...new Set(schedules.map(s => s.roomId).filter(Boolean))];
  const rooms = roomIds.length ? await LectureRoom.find({ _id: { $in: roomIds } }) : [];

  return schedules.map(schedule => {
    const course = courses.find((c) => idStr(c._id) === idStr(schedule.courseId));
    const room = rooms.find((r) => idStr(r._id) === idStr(schedule.roomId));
    return {
      ...schedule.toObject(),
      courseName: course ? course.courseName : '',
      courseNumber: course ? course.courseNumber : (schedule.courseNumber || ''),
      roomName: room ? room.roomName : (schedule.roomName || '')
    };
  });
};

const updateSchedule = async (scheduleId, updateData) => {
  const schedule = await Schedule.findByIdAndUpdate(
    scheduleId,
    updateData,
    { new: true, runValidators: true }
  );
  if (!schedule) {
    throw new Error('Schedule not found');
  }
  return schedule;
};

const deleteSchedule = async (scheduleId) => {
  const schedule = await Schedule.findByIdAndDelete(scheduleId);
  if (!schedule) {
    throw new Error('Schedule not found');
  }
  
  // Remove schedule from course
  if (schedule.courseId) {
    const course = await Course.findById(schedule.courseId);
    if (course) {
      course.scheduleIds = course.scheduleIds.filter(id => id !== scheduleId);
      await course.save();
    }
  }
  
  return schedule;
};

module.exports = {
  findAll,
  findById,
  addSchedule,
  addAllSchedules,
  findByCourse,
  findByLecturer,
  findByStudent,
  findScheduleDetailsByStudent,
  findScheduleDetailsByLecturer,
  updateSchedule,
  deleteSchedule
};
