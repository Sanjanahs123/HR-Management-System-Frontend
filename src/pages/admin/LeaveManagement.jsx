import { useEffect, useState } from "react";
import axios from "axios";

function LeaveManagement() {

    const [leaves, setLeaves] = useState([]);

    useEffect(() => {

        loadLeaves();

    }, []);

    const loadLeaves = () => {

        axios
            .get("http://localhost:8080/api/leaves")
            .then((response) => {

                setLeaves(response.data);

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const approveLeave = (id) => {

        axios
            .put(
                `http://localhost:8080/api/leaves/approve/${id}`
            )
            .then(() => {

                alert("Leave Approved");

                loadLeaves();

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const rejectLeave = (id) => {

        axios
            .put(
                `http://localhost:8080/api/leaves/reject/${id}`
            )
            .then(() => {

                alert("Leave Rejected");

                loadLeaves();

            })
            .catch((error) => {

                console.log(error);

            });
    };

    return (

        <div>

            <h2>Leave Requests</h2>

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

                        <th>Employee ID</th>
                        <th>Leave Type</th>
                        <th>Reason</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th>Status</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        leaves.map((leave) => (

                            <tr key={leave.id}>

                                <td>{leave.employeeId}</td>

                                <td>{leave.leaveType}</td>

                                <td>{leave.reason}</td>

                                <td>{leave.fromDate}</td>

                                <td>{leave.toDate}</td>

                                <td>{leave.status}</td>

                                <td>

                                    <div
                                        style={{
                                            display: "flex",
                                            gap: "10px",
                                            justifyContent: "center"
                                        }}
                                    >

                                        <button
                                            onClick={() =>
                                                approveLeave(leave.id)
                                            }
                                            disabled={
                                                leave.status !== "PENDING"
                                            }
                                            style={{
                                                backgroundColor: "#0b63e5",
                                                color: "white",
                                                border: "none",
                                                padding: "8px 15px",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() =>
                                                rejectLeave(leave.id)
                                            }
                                            disabled={
                                                leave.status !== "PENDING"
                                            }
                                            style={{
                                                backgroundColor: "red",
                                                color: "white",
                                                border: "none",
                                                padding: "8px 15px",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}
                                        >
                                            Reject
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default LeaveManagement;