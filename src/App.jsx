import { useReducer } from "react";

const students = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Sneha" },
  { id: 3, name: "Vikram" },
  { id: 4, name: "Anita" }
];

const initialState = students.map((stu) => ({
  ...stu,
  status: "Not Marked"
}));

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function App() {
  const [attendance, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="container">
      <h2>Student Attendance Tracker</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.id}</td>
              <td>{stu.name}</td>
              <td>{stu.status}</td>
              <td>
                <button
                  className="present"
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", id: stu.id })
                  }
                >
                  Present
                </button>

                <button
                  className="absent"
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", id: stu.id })
                  }
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
        Reset All
      </button>
    </div>
  );
}
