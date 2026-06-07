import { Link, Outlet } from "react-router-dom";

function CandidateDashboard() {

    return (

        <div className="dashboard-container">

            <div className="sidebar">

                <h2>Candidate</h2>

                <Link to="jobs">
                    Job Listings
                </Link>

                <Link to="applications">
                    My Applications
                </Link>

                <Link to="interviews">
                    My Interviews
                </Link>

                <Link to="/">
                    Logout
                </Link>

            </div>

            <div className="content">

                <h1>Candidate Dashboard</h1>

                <Outlet />

            </div>

        </div>
    );
}

export default CandidateDashboard;