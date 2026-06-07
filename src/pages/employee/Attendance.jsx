import { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {

    const [employee, setEmployee] = useState(null);
    const [attendanceList, setAttendanceList] = useState([]);
    const [message, setMessage] = useState("");
    const [todayAttendance, setTodayAttendance] = useState(null);

    const today = new Date().toISOString().split("T")[0];

    useEffect(() => {

        const email = localStorage.getItem("email");

        axios
            .get(`http://localhost:8080/api/employees/email/${email}`)
            .then((response) => {

                setEmployee(response.data);

                loadAttendance(response.data.id);

            })
            .catch((error) => {

                console.log(error);

            });

    }, []);

    const loadAttendance = (employeeId) => {

    axios
        .get(
            `http://localhost:8080/api/attendance/history/${employeeId}`
        )
        .then((response) => {

            setAttendanceList(response.data);

            const todayRecord = response.data.find(
                (a) => a.date === today
            );

            setTodayAttendance(todayRecord || null);

        })
        .catch((error) => {

            console.log(error);

        });
    };

    const handleCheckIn = () => {

    axios
        .post(
            `http://localhost:8080/api/attendance/checkin/${employee.id}`
        )
        .then(() => {

            setMessage(
                "Checked In Successfully"
            );

            loadAttendance(employee.id);

        })
        .catch((error) => {

            setMessage(
                error.response?.data ||
                "Check In Failed"
            );

        });
};

    const handleCheckOut = () => {

        axios
            .post(
                `http://localhost:8080/api/attendance/checkout/${employee.id}`
            )
            .then(() => {

                setMessage("Checked Out Successfully");

                loadAttendance(employee.id);

            })
            .catch(() => {

                setMessage("Check Out Failed");

            });
    };

    if (!employee) {
        return <h3>Loading...</h3>;
    }

    return (

        <div>

            <h2>Attendance</h2>

            <h3>Date: {today}</h3>
            <h4>
    Status:
    {
        todayAttendance
        ? " Present"
        : " Not Marked"
    }
</h4>

            <button
    onClick={handleCheckIn}
    disabled={todayAttendance !== null}
    style={{
        backgroundColor:
            todayAttendance !== null
                ? "gray"
                : "#0b63e5",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer"
    }}
>
    Check In
</button>

            <button
    onClick={handleCheckOut}
    disabled={
        !todayAttendance ||
        todayAttendance.checkOut
    }
    style={{
        marginLeft: "20px",
        backgroundColor:
            !todayAttendance ||
            todayAttendance.checkOut
                ? "gray"
                : "#00b894",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer"
    }}
>
    Check Out
</button>

            <br /><br />

            <h3>{message}</h3>

            <h3>Attendance History</h3>

            <table
                border="1"
                cellPadding="10"
                style={{
                    borderCollapse: "collapse"
                }}
            >
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {attendanceList.map((attendance) => (

                        <tr key={attendance.id}>

                            <td>{attendance.date}</td>

                            <td>{attendance.checkIn}</td>

                            <td>{attendance.checkOut}</td>

                            <td>
                                {attendance.checkIn
                                    ? "Present"
                                    : "Absent"}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );
}

export default Attendance;