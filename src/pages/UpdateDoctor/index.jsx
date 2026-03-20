import "./UpdateDoctor.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const UpdateDoctor = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { doctorId, doctorName } = location.state || {};

  const [name, setName] = useState(doctorName || "");
  const [touched, setTouched] = useState(false);

  const handleUpdate = async () => {
    if (name.trim() === "") {
      setTouched(true);
      return;
    }

    await fetch("http://localhost:5000/api/updateDoctor", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctorId: doctorId,
        doctorName: name
      })
    });

    alert("Doctor name updated successfully");
    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="upd-container">
      <h2 className="upd-title">Update Doctor</h2>

      <div className="upd-form">
        <div className="upd-group">
          <label>Doctor Id</label>
          <input value={doctorId} readOnly />
        </div>

        <div className="upd-group">
          <label>Doctor Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setTouched(true)}
          />
          {touched && name.trim() === "" && (
            <p className="upd-error">Name is required</p>
          )}
        </div>

        <div className="upd-buttons">
          <button onClick={handleUpdate}>Update</button>
          <button className="upd-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateDoctor;