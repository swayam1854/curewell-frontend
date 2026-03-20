import "./AddDoctor.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddDoctor = () => {
  const [doctorName, setDoctorName] = useState("");
  const [touched, setTouched] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleAdd = async () => {
    if (doctorName.trim() === "") {
      setTouched(true);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/addDoctor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          doctorId: Math.floor(Math.random() * 10000),
          doctorName
        })
      });

      const data = await response.json();

      if (data === true) {
        setMessage("Doctor successfully added");
        setDoctorName("");
      } else {
        setMessage("Some error occurred");
      }
    } catch (error) {
      setMessage("Some error occurred");
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="add-container">
      <h2 className="add-title">Add a new Doctor</h2>

      <div className="add-form">
        <div className="form-group">
          <label>Doctor Name</label>
          <input
            type="text"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            onBlur={() => setTouched(true)}
          />
        </div>

        {touched && doctorName.trim() === "" && (
          <p className="error">Name is required</p>
        )}

        <div className="button-group">
          <button onClick={handleAdd}>Add Doctor</button>
          <button className="cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>

        {message && <p className="success">{message}</p>}
      </div>
    </div>
  );
};

export default AddDoctor;