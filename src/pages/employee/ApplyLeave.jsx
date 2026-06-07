import { useEffect, useState } from "react";
import axios from "axios";

function ApplyLeave() {

    const [employee, setEmployee] = useState(null);

    const [leave, setLeave] = useState({
        leaveType: "",
        reason: "",
        fromDate: "",
        toDate: ""
    });

    const [leaveHistory, setLeaveHistory] = useState([]);

    useEffect(() => {

        const email = localStorage.getItem("email");

        axios
            .get(`http://localhost:8080/api/employees/email/${email}`)
            .then((response) => {

                setEmployee(response.data);

                loadLeaves(response.data.id);

            })
            .catch((error) => {

                console.log(error);

            });

    }, []);

    const loadLeaves = (employeeId) => {

        axios
            .get(
                `http://localhost:8080/api/leaves/employee/${employeeId}`
            )
            .then((response) => {

                setLeaveHistory(response.data);

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const handleChange = (e) => {

        setLeave({
            ...leave,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const leaveRequest = {

            ...leave,
            employeeId: employee.id

        };

        axios
            .post(
                "http://localhost:8080/api/leaves/apply",
                leaveRequest
            )
            .then(() => {

                alert("Leave Applied Successfully");

                setLeave({
                    leaveType: "",
                    reason: "",
                    fromDate: "",
                    toDate: ""
                });

                loadLeaves(employee.id);

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Apply Leave");

            });
    };

    if (!employee) {
        return <h3>Loading...</h3>;
    }

    return (

        <div>

            <h2>Apply Leave</h2>

            <p>
                <strong>Employee:</strong> {employee.name}
            </p>

            <form onSubmit={handleSubmit}>

                <select
                    name="leaveType"
                    value={leave.leaveType}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Leave Type
                    </option>

                    <option value="Casual Leave">
                        Casual Leave
                    </option>

                    <option value="Sick Leave">
                        Sick Leave
                    </option>

                    <option value="Earned Leave">
                        Earned Leave
                    </option>

                </select>

                <br /><br />

                <input
                    type="text"
                    name="reason"
                    placeholder="Reason"
                    value={leave.reason}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="date"
                    name="fromDate"
                    value={leave.fromDate}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="date"
                    name="toDate"
                    value={leave.toDate}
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
                    Apply Leave
                </button>

            </form>

            <br /><br />

            <h3>My Leave Requests</h3>

            <table
                border="1"
                cellPadding="10"
                style={{
                    borderCollapse: "collapse",
                    width: "100%"
                }}
            >

                <thead>

                    <tr>

                        <th>Leave Type</th>
                        <th>Reason</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        leaveHistory.map((leaveItem) => (

                            <tr key={leaveItem.id}>

                                <td>{leaveItem.leaveType}</td>

                                <td>{leaveItem.reason}</td>

                                <td>{leaveItem.fromDate}</td>

                                <td>{leaveItem.toDate}</td>

                                <td>

                                    {
                                        leaveItem.status === "APPROVED"
                                            ? "✅ Approved"
                                            : leaveItem.status === "REJECTED"
                                            ? "❌ Rejected"
                                            : "⏳ Pending"
                                    }

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default ApplyLeave;