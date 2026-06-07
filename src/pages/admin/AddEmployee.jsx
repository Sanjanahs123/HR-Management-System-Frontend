import { useState } from "react";
import axios from "axios";

function AddEmployee() {

    const [employee, setEmployee] = useState({
        employeeId: "",
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        joiningDate: "",
        salary: "",
        leaveBalance: "",
        performanceScore: "",
        attendancePercentage: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        axios
            .post(
                "http://localhost:8080/api/employees",
                employee
            )
            .then(() => {

                alert("Employee Added Successfully");

                setEmployee({
                    employeeId: "",
                    name: "",
                    email: "",
                    phone: "",
                    department: "",
                    designation: "",
                    joiningDate: "",
                    salary: "",
                    leaveBalance: "",
                    performanceScore: "",
                    attendancePercentage: ""
                });

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Add Employee");

            });
    };

    return (

        <div>

            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="employeeId"
                    placeholder="Employee ID"
                    value={employee.employeeId}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={employee.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={employee.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={employee.phone}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={employee.designation}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="date"
                    name="joiningDate"
                    value={employee.joiningDate}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={employee.salary}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="leaveBalance"
                    placeholder="Leave Balance"
                    value={employee.leaveBalance}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    step="0.1"
                    name="performanceScore"
                    placeholder="Performance Score"
                    value={employee.performanceScore}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="attendancePercentage"
                    placeholder="Attendance Percentage"
                    value={employee.attendancePercentage}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button
                    type="submit"
                    style={{
                        backgroundColor: "#0b63e5",
                        color: "white",
                        border: "none",
                        padding: "10px 20px",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Add Employee
                </button>

            </form>

        </div>
    );
}

export default AddEmployee;