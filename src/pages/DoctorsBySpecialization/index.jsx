import "./DoctorsBySpecialization.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DoctorsBySpecialization = () => {
  const { code } = useParams();

  const [doctors, setDoctors] = useState([]);
  const [specName, setSpecName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch doctors
        const res1 = await fetch(
          `http://localhost:5000/api/doctorsBySpecialization/${code}`
        );
        const doctorsData = await res1.json();

        if (doctorsData) {
          setDoctors(doctorsData);
        } else {
          setDoctors([]);
          setErrorMsg("No doctors found");
        }

        // 2. Fetch specialization list to get name
        const res2 = await fetch(
          "http://localhost:5000/api/specializations"
        );
        const specData = await res2.json();

        const found = specData.find(
          (s) => s.specializationCode === code
        );

        if (found) {
          setSpecName(found.specializationName);
        }
      } catch (error) {
        setDoctors([]);
        setErrorMsg("Some error occurred");
      }
    };

    fetchData();
  }, [code]);

  return (
    <div className="docspec-container">
      <h2>
        Doctors for Specialization: {specName || code}
      </h2>

      {errorMsg && <p className="docspec-error">{errorMsg}</p>}

      <table className="docspec-table">
        <thead>
          <tr>
            <th>Doctor Id</th>
            <th>Doctor Name</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.doctorId}>
              <td>{doc.doctorId}</td>
              <td>{doc.doctorName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorsBySpecialization;