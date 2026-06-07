import { Link, Outlet } from "react-router-dom";
import "./EmployeeDashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";

function EmployeeDashboard() {

    const [employee, setEmployee] = useState(null);

    useEffect(() => {

        const email = localStorage.getItem("email");

        axios
            .get(`http://localhost:8080/api/employees/email/${email}`)
            .then((response) => {
                setEmployee(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    if (!employee) {
        return <h2>Meet the Admin, to add your information to company website.</h2>;
    }

    return (

        <div className="dashboard-container">

            <div className="sidebar">

                <h2>Employee</h2>

                <Link to="profile">My Profile</Link>

                <Link to="attendance">Attendance</Link>

                <Link to="leave">Apply Leave</Link>

                <Link to="/">Logout</Link>

            </div>

            <div className="content">

                <h1>Welcome, {employee.name}</h1>

                <div className="cards">

                    <div className="card">
                        <h3>Attendance</h3>
                        <p>{employee.attendancePercentage}%</p>
                    </div>

                    <div className="card">
                        <h3>Leave Balance</h3>
                        <p>{employee.leaveBalance} Days</p>
                    </div>

                    <div className="card">
                        <h3>Performance</h3>
                        <p>{employee.performanceScore} / 5</p>
                    </div>

                    <div className="card">
                        <h3>Salary</h3>
                        <p>₹{employee.salary}</p>
                    </div>

                </div>

                <Outlet />

            </div>

        </div>
    );
}

export default EmployeeDashboard;