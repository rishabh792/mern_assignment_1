import { useState } from "react";

function StudentCard({ name, rollNo, course }) {
  const [status, setStatus] = useState("Absent");
  const [marks, setMarks] = useState(0);

  const toggleAttendance = () => {
    setStatus((prev) => (prev === "Absent" ? "Present" : "Absent"));
  };

  const incrementMarks = () => {
    setMarks((prev) => prev + 1);
  };

  const decrementMarks = () => {
    setMarks((prev) => Math.max(0, prev - 1));
  };

  const isPresent = status === "Present";

  return (
    <article className="student-card">
      <div className="student-header">
        <h2>{name}</h2>
        <span className="roll-badge">Roll No: {rollNo}</span>
      </div>

      <p className="student-course">
        <strong>Course:</strong> {course}
      </p>

      <div className="status-row">
        <span>
          <strong>Status:</strong>{" "}
          <span className={isPresent ? "status-text present" : "status-text absent"}>
            {status}
          </span>
        </span>
        <button
          type="button"
          className="toggle-btn"
          onClick={toggleAttendance}
        >
          Mark {isPresent ? "Absent" : "Present"}
        </button>
      </div>

      <div className="marks-row">
        <span>
          <strong>Marks:</strong> <span className="marks-value">{marks}</span>
        </span>
        <div className="marks-actions">
          <button
            type="button"
            className="marks-btn"
            onClick={decrementMarks}
            disabled={marks === 0}
          >
            -1
          </button>
          <button
            type="button"
            className="marks-btn"
            onClick={incrementMarks}
          >
            +1
          </button>
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
