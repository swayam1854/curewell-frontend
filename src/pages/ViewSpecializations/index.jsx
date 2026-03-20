import "./ViewSpecializations.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewSpecializations = () => {
  const [specializations, setSpecializations] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const getSpecialization = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/specializations");
      const data = await res.json();

      if (data) {
        setSpecializations(data);
        console.log("Specialization Fetched Successfully");
      } else {
        setSpecializations([]);
        setErrorMsg("No specialization found");
      }
    } catch (error) {
      setSpecializations([]);
      setErrorMsg("Some error occurred");
    }
  };

  useEffect(() => {
    getSpecialization();
  }, []);

  const handleViewDoctors = (code) => {
    navigate(`/specialization/${code}`);
  };

  return (
    <div className="spec-container">
      <h2 className="spec-title">View Specializations</h2>

      {errorMsg && <p className="spec-error">{errorMsg}</p>}

      <table className="spec-table">
        <thead>
          <tr>
            <th>Specialization Code</th>
            <th>Specialization Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {specializations.map((spec) => (
            <tr key={spec.specializationCode}>
              <td>{spec.specializationCode}</td>
              <td>{spec.specializationName}</td>
              <td>
                <button
                  onClick={() =>
                    handleViewDoctors(spec.specializationCode)
                  }
                >
                  View Doctors
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewSpecializations;