import "./ViewSurgeries.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewSurgeries = () => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/todaySurgeries")
      .then(res => res.json())
      .then(data => setList(data || []))
      .catch(() => alert("Error fetching surgeries"));
  }, []);

  return (
    <div className="container">
      <h2>View Today's Surgeries</h2>

      <table>
        <thead>
          <tr>
            <th>Surgery Id</th>
            <th>Doctor Name</th>
            <th>Date</th>
            <th>Category</th>
            <th>Start</th>
            <th>End</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map(s => (
            <tr key={s.surgeryId}>
              <td>{s.surgeryId}</td>
              <td>{s.doctorName}</td>
              <td>
                {s.surgeryDate
                  ? new Date(s.surgeryDate).toLocaleDateString()
                  : "N/A"}
              </td>
              <td>{s.surgeryCategory}</td>
              <td>{s.startTime}</td>
              <td>{s.endTime}</td>

              <td>
                <button
                  onClick={() =>
                    navigate("/update-surgery", { state: s })
                  }
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewSurgeries;