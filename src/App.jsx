import React, { useState } from "react";
import List from "./List";

function App() {
  // Student list
  const [students, setStudents] = useState([
    { id: 1, name: "Ashiqur Saron", grade: 85, passed: true },
    { id: 2, name: "Tanim Noor", grade: 58, passed: false },
  ]);

  // Form state
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  // Handle adding student (on button click)
  const handleAddStudent = () => {
    if (name.trim() === "" || grade === "") {
      alert("Please enter both name and grade.");
      return;
    }

    const numericGrade = Number(grade);
    const newStudent = {
      id: students.length + 1,
      name,
      grade: numericGrade,
      passed: numericGrade >= 60,
    };

    setStudents([...students, newStudent]);
    setName("");
    setGrade("");
  };

  // Clear inputs only
  const handleClearInputs = () => {
    setName("");
    setGrade("");
  };

  // Preview the currently typed student (without adding)
  const previewStudent =
    name || grade
      ? [
          ...students,
          {
            id: "preview", // not a real student id
            name: name || "(No Name)",
            grade: grade ? Number(grade) : 0,
            passed: grade !== "" ? Number(grade) >= 60 : false,
          },
        ]
      : students;

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Student List</h1>

      {/* Input fields and buttons */}
      <div style={{ marginBottom: "20px" }}>
         <button
          onClick={handleClearInputs}
          // style={{ backgroundColor: "#e53e3e", color: "white" }}
        >
          -
        </button>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)} //  event handling
          style={{ marginRight: "5px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Enter grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)} // event handling
          style={{ marginRight: "10px", padding: "5px", width: "120px" }}
        />
        <button onClick={handleAddStudent} style={{ marginRight: "10px" }}>
          +
        </button>
       
      </div>

      {/* Table (shows preview while typing) */}
      <List students={previewStudent} />
    </div>
  );
}

export default App;
