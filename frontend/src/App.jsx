import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home";
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import Jobs from "./components/pages/Jobs";
import Browse from "./components/pages/Browse";
import Profile from "./components/pages/Profile";
import JobDescription from "./components/pages/JobDescription";
import Companies from "./components/admin/Companies";
import CompanyCreate from "./components/admin/CompanyCreate";
import CompanySetup from "./components/admin/CompanySetup";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* User Routes */}

          <Route path="/" element={<Home />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/jobs" element={<Jobs />}></Route>
          <Route path="/browse" element={<Browse />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/description/:id" element={<JobDescription />}></Route>

          {/* Admin Routes */}

          <Route path="/admin/companies" element={<Companies />}></Route>
          <Route
            path="/admin/companies/create"
            element={<CompanyCreate />}
          ></Route>
          <Route
            path="/admin/companies/:id"
            element={<CompanySetup />}
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
