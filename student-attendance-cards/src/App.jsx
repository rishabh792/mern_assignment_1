import StudentCard from "./components/StudentCard.jsx";

function App() {
  const students = [
    { name: "Aarav Sharma", rollNo: "CS101", course: "MERN Stack Development" },
    { name: "Priya Nair", rollNo: "CS102", course: "Database Management" },
    { name: "Rohan Verma", rollNo: "CS103", course: "Cloud Computing" },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Attendance &amp; Marks</h1>
        <p>Track attendance status and class participation marks</p>
      </header>

      <main className="cards-grid">
        {students.map((student) => (
          <StudentCard
            key={student.rollNo}
            name={student.name}
            rollNo={student.rollNo}
            course={student.course}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
