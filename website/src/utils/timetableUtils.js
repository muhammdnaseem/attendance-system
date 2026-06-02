export const DAY_ORDER = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export const TIMETABLE_TIMES = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

/** Normalize API schedule rows into the 5-day grid used by timetable views. */
export function toTimeTableByDay(rawSchedules, includeScheduleId = true) {
  const timeTableByDay = [[], [], [], [], []];
  (Array.isArray(rawSchedules) ? rawSchedules : []).forEach((s) => {
    const dayIndex = DAY_ORDER.indexOf(s.dayOfWeek);
    if (dayIndex === -1) return;
    const eventType = "event-" + (Number(s.labOrLecture) + 1);
    const eventName =
      (s.courseNumber || s.courseName || "") +
      (Number(s.labOrLecture) === 1 ? " labs" : "");
    const roomName = s.roomName || "";
    const row = [
      s.startTime || "",
      s.endTime || "",
      eventType,
      eventName,
      roomName,
    ];
    if (includeScheduleId) {
      row.push(s._id || s.scheduleId);
    }
    timeTableByDay[dayIndex].push(row);
  });
  return timeTableByDay;
}

export function parseStoredTimeTable(storageKey) {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const raw = stored.result ?? (Array.isArray(stored) ? stored : []);
    if (Array.isArray(raw) && raw.length >= 5 && Array.isArray(raw[0])) {
      return raw;
    }
    if (Array.isArray(raw) && raw.length > 0 && raw[0].dayOfWeek) {
      return toTimeTableByDay(raw);
    }
  } catch (e) {
    /* ignore */
  }
  return [[], [], [], [], []];
}
