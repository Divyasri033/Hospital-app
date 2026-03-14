import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./components/pages/Home";
import Signup from "./components/signup";
import PatientDashboard from "./components/PatientDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import Profile from "./components/pages/Profile";
import About from "./components/pages/About";
import Faq from "./components/pages/Faq";
import Treatments from "./components/pages/Treatments";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/patient" element={<PatientDashboard/>}/>
<Route path="/doctor" element={<DoctorDashboard/>}/>
<Route path="/profile" element={<Profile/>}/>
  <Route path="/about" element={<About />}/>
    <Route path="/faqs" element={<Faq />}/>
        <Route path="/treatments" element={<Treatments />}/>





      </Routes>
    </>
  );
}

export default App;