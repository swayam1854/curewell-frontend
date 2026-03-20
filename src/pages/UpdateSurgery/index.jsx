import "./UpdateSurgery.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const UpdateSurgery = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state;

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [startError, setStartError] = useState("");
  const [endError, setEndError] = useState("");
  const [commonError, setCommonError] = useState("");

  if (!state) return <h2>No Data</h2>;

  const handleUpdate = async () => {
    setStartError("");
    setEndError("");
    setCommonError("");

    let valid = true;

    if (!startTime) {
      setStartError("Start Time is required");
      valid = false;
    }

    if (!endTime) {
      setEndError("End Time is required");
      valid = false;
    }

    const start = Number(startTime);
    const end = Number(endTime);

    if (startTime && (isNaN(start) || start < 0 || start > 23)) {
      setStartError("Enter valid time (0-23)");
      valid = false;
    }

    if (endTime && (isNaN(end) || end < 0 || end > 23)) {
      setEndError("Enter valid time (0-23)");
      valid = false;
    }

    if (valid && start >= end) {
      setCommonError("Start Time must be less than End Time");
      valid = false;
    }

    if (!valid) return;

    const res = await fetch("http://localhost:5000/api/updateSurgery", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        surgeryId: state.surgeryId,
        startTime,
        endTime
      })
    });

    const data = await res.json();

    if (data) {
      alert("Updated successfully");
      navigate("/today-surgeries");
    } else {
      alert("Update failed");
    }
  };

  return (
    <div className="update-container">
      <h2>Update Surgery</h2>

      <div className="form-group">
        <label>Surgery Id</label>
        <input value={state.surgeryId} disabled />
      </div>

      <div className="form-group">
        <label>Doctor Id</label>
        <input value={state.doctorId} disabled />
      </div>

      <div className="form-group">
        <label>Surgery Date</label>
        <input
          value={new Date(state.surgeryDate).toISOString().slice(0, 10)}
          disabled
        />
      </div>

      <div className="form-group">
        <label>Start Time (24hr)</label>
        <input
          type="number"
          min="0"
          max="23"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
        {startError && <p className="error">{startError}</p>}
      </div>

      <div className="form-group">
        <label>End Time (24hr)</label>
        <input
          type="number"
          min="0"
          max="23"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        {endError && <p className="error">{endError}</p>}
      </div>

      <div className="form-group">
        <label>Category</label>
        <input value={state.surgeryCategory} disabled />
      </div>

      {commonError && <p className="error">{commonError}</p>}

      <button onClick={handleUpdate}>Update</button>

      <button
        className="cancel"
        onClick={() => navigate("/today-surgeries")}
      >
        Cancel
      </button>
    </div>
  );
};

export default UpdateSurgery;