import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home";
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import Jobs from "./components/pages/Jobs";
import Browse from "./components/pages/Browse";
import Profile from "./components/pages/Profile";
import JobDescription from "./components/pages/JobDescription";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/jobs" element={<Jobs />}></Route>
          <Route path="/browse" element={<Browse />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/description/:id" element={<JobDescription />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
