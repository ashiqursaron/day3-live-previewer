import React from "react";
import PropTypes from "prop-types";
import greenTick from "./assets/green-tick.png";
import redTick from "./assets/red-tick.png";

function List({ students }) {
  return (
    <table
      border="1"
      cellPadding="10"
      style={{ margin: "0 auto", borderCollapse: "collapse", minWidth: "400px" }}
    >
      <thead>
        <tr>
          <th>Name</th>
          <th>Grade</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="3" style={{ textAlign: "center" }}>
              No students available
            </td>
          </tr>
        ) : (
          students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.grade}</td>
              <td>
                <img
                  src={student.passed ? greenTick : redTick}
                  alt={student.passed ? "Pass" : "Fail"}
                  width="20"
                  height="20"
                />
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

List.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      grade: PropTypes.number.isRequired,
      passed: PropTypes.bool.isRequired,
    })
  ),
};

List.defaultProps = {
  students: [],
};

export default List;
