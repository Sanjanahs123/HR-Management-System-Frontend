import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import Profile from "./pages/employee/Profile";
import Attendance from "./pages/employee/Attendance";
import ApplyLeave from "./pages/employee/ApplyLeave";
import AddEmployee from "./pages/admin/AddEmployee";
import ViewEmployees from "./pages/admin/ViewEmployees";
import LeaveManagement from "./pages/admin/LeaveManagement";
import AttendanceManagement from "./pages/admin/AttendanceManagement";
import Analytics from "./pages/admin/Analytics";
import JobList from "./pages/candidate/JobList";
import JobDetails from "./pages/candidate/JobDetails";
import MyApplications from "./pages/candidate/MyApplications";
import RecruiterAnalytics from "./pages/recruiter/RecruiterAnalytics";
import ManageJobs from "./pages/recruiter/ManageJobs";
import Applications from "./pages/recruiter/Applications";
import AddJob from "./pages/recruiter/AddJob";
import ScheduledInterviews from "./pages/recruiter/ScheduledInterviews";
import MyInterviews from "./pages/candidate/MyInterviews";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />}>
         <Route
          path="add-employee"
          element={<AddEmployee />}
         />
         <Route
          path="employees"
          element={<ViewEmployees />}
          />
          <Route
           path="leaves"
           element={<LeaveManagement />}
          />
          <Route
           path="attendance"
           element={<AttendanceManagement />}
          />
          <Route
           path="analytics"
           element={<Analytics />}
          />
       </Route>

        <Route path="/hr" element={<RecruiterDashboard />}
        >
        <Route
          path="analytics"
          element={<RecruiterAnalytics />}
        />
        <Route
         path="add-job"
         element={<AddJob />}
        />
        <Route
          path="jobs"
          element={<ManageJobs />}
        />
       <Route
         path="applications"
         element={<Applications />}
        />

        <Route
          path="interviews"
          element={<ScheduledInterviews />}
        />
      </Route>

        <Route path="/employee" element={<EmployeeDashboard />}>

            <Route path="profile" element={<Profile />} />

            <Route path="attendance" element={<Attendance />} />

             <Route path="leave" element={<ApplyLeave />} />

        </Route>

        <Route path="/candidate" element={<CandidateDashboard />}>
         <Route
           path="jobs"
           element={<JobList />}
         />
         <Route
          path="jobs/:id"
          element={<JobDetails />}
         />

         <Route
          path="applications"
          element={<MyApplications />}
         />

         <Route
          path="interviews"
          element={<MyInterviews />}
        />
         
        </Route>
        

      </Routes>

    </BrowserRouter>

  );
}

export default App;