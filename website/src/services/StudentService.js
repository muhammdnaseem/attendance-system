// Department dropdown (student / lecturer registration, course list, etc.)
// id is sent to the API as department — use the display name so DB stores readable text.
export const getDepartmentCollection = () => [
  { id: 'Computer Science', title: 'Computer Science' },
  { id: 'Software Engineering', title: 'Software Engineering' },
  { id: 'Data Science', title: 'Data Science' },
  { id: 'Artificial Intelligence', title: 'Artificial Intelligence' },
  { id: 'Cyber Security', title: 'Cyber Security' },
];
