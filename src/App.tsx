import { Routes, Route, BrowserRouter } from "react-router-dom";
import Landing from "./components/landingpage/landing.tsx";
import Login from "./components/auth/login.tsx";
import Register from "./components/auth/register.tsx";
import CompanyDashboard from "./components/dashboard/company/CompanyDashboard.tsx";
import CandidateDashboard from "./components/dashboard/candidate/CandidateDashboard.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard/company" element={<CompanyDashboard />} />
        <Route path="/dashboard/candidate" element={<CandidateDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
