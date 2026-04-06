import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard"; 
import Complaints from "./pages/Complaints.jsx";
import DashboardCard from "./components/Dashboardcard.jsx";
import RegisterComplaint from "./pages/RegisterComplaint";
import ComplaintSuccess from "./pages/ComplaintSuccess";
import AdminLogin from "./pages/AdminLogin.jsx";
import Adashboard from "./pages/Adashboard.jsx";



import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/dashboardcard" element={<DashboardCard />} />
        <Route path="/complaint/new" element={<RegisterComplaint />} />
        <Route path="/complaint/success" element={<ComplaintSuccess />} />
        <Route path="/admin-login" element={<AdminLogin />} />  
        <Route path="/adashboard" element={<Adashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
