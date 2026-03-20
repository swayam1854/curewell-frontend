import "./ViewDoctor.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  const fetchDoctors = () => {
    fetch("http://localhost:5000/api/getDoctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data || []));
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleEdit = (doc) => {
    navigate("/update-doctor", {
      state: {
        doctorId: doc.doctorId,
        doctorName: doc.doctorName
      }
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    const res = await fetch(
      `http://localhost:5000/api/deleteDoctor/${id}`,
      {
        method: "DELETE"
      }
    );

    const result = await res.json();

    if (result) {
      alert("Doctor deleted successfully");
      fetchDoctors();
    } else {
      alert("Doctor not deleted");
    }
  };

  return (
    <div className="view-container">
      <h2 className="view-title">View Doctors</h2>

      <table className="view-table">
        <thead>
          <tr>
            <th>Doctor Id</th>
            <th>Doctor Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.doctorId}>
              <td>{doc.doctorId}</td>
              <td>{doc.doctorName}</td>
              <td className="action-buttons">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(doc)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(doc.doctorId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewDoctor;