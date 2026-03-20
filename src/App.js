import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import ViewDoctors from "./pages/ViewDoctor";
import AddDoctor from "./pages/AddDoctor";
import UpdateDoctor from "./pages/UpdateDoctor";
import ViewSpecializations from "./pages/ViewSpecializations";
import ViewSurgeries from "./pages/ViewSurgeries";
import UpdateSurgery from "./pages/UpdateSurgery";
import DoctorsBySpecialization from "./pages/DoctorsBySpecialization";

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<ViewDoctors />} />
        <Route path="/add-doctor" element={<AddDoctor />} />
        <Route path="/update-doctor" element={<UpdateDoctor />} />
        <Route path="/specializations" element={<ViewSpecializations />} />
        <Route path="/specialization/:code" element={<DoctorsBySpecialization />} />
         <Route path="/today-surgeries" element={<ViewSurgeries />} />
        <Route path="/update-surgery" element={<UpdateSurgery />} />
      </Routes>
    </Router>
  );
};

export default App;