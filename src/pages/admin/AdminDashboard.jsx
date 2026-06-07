import { Link, Outlet } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {

    return (

        <div className="dashboard-container">

            <div className="sidebar">

                <h2>Admin</h2>

                <Link to="add-employee">Add Employee</Link>

                <Link to="employees">View Employees</Link>

                <Link to="attendance">Attendance</Link>

                <Link to="leaves">Leave Requests</Link>

                <Link to="analytics">Analytics</Link>

                <Link to="/">Logout</Link>

            </div>

            <div className="content">

                <h1>Admin Dashboard</h1>

                <Outlet />

            </div>

        </div>
    );
}

export default AdminDashboard;