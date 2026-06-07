import { Link, Outlet } from "react-router-dom";

function RecruiterDashboard() {

    return (

        <div className="dashboard-container">

            <div className="sidebar">

                <h2>Recruiter</h2>

                <Link to="analytics">
                    Analytics
                </Link>

                <Link to="add-job">
                    Add Job
                </Link>

                <Link to="jobs">
                    Manage Jobs
                </Link>

                <Link to="applications">
                    Applications
                </Link>

                <Link to="interviews">
                   Scheduled Interviews
                </Link>

                <Link to="/">
                    Logout
                </Link>

            </div>

            <div className="content">

                <h1>Recruiter Dashboard</h1>

                <Outlet />

            </div>

        </div>
    );
}

export default RecruiterDashboard;