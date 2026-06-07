import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceManagement() {

    const [employees, setEmployees] = useState([]);
    const [todayAttendance, setTodayAttendance] = useState([]);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const employeeResponse =
                await axios.get(
                    "http://localhost:8080/api/employees"
                );

            const attendanceResponse =
                await axios.get(
                    "http://localhost:8080/api/attendance/today"
                );

            setEmployees(employeeResponse.data);

            setTodayAttendance(attendanceResponse.data);

        } catch (error) {

            console.log(error);

        }
    };

    const presentEmployeeIds =
        todayAttendance.map(
            (attendance) => attendance.employeeId
        );

    const presentEmployees =
        employees.filter(
            (employee) =>
                presentEmployeeIds.includes(employee.id)
        );

    const absentEmployees =
        employees.filter(
            (employee) =>
                !presentEmployeeIds.includes(employee.id)
        );

    return (

        <div>

            <h2>Attendance Management</h2>

            <div
                style={{
                    display: "flex",
                    gap: "40px"
                }}
            >

                <div
                    style={{
                        flex: 1
                    }}
                >

                    <h3
                        style={{
                            color: "green"
                        }}
                    >
                        Present Employees
                    </h3>

                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}
                    >

                        <thead>

                            <tr>

                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Department</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                presentEmployees.map(
                                    (employee) => (

                                        <tr
                                            key={employee.id}
                                        >

                                            <td>
                                                {employee.employeeId}
                                            </td>

                                            <td>
                                                {employee.name}
                                            </td>

                                            <td>
                                                {employee.department}
                                            </td>

                                        </tr>

                                    )
                                )
                            }

                        </tbody>

                    </table>

                </div>

                <div
                    style={{
                        flex: 1
                    }}
                >

                    <h3
                        style={{
                            color: "red"
                        }}
                    >
                        Absent Employees
                    </h3>

                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}
                    >

                        <thead>

                            <tr>

                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Department</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                absentEmployees.map(
                                    (employee) => (

                                        <tr
                                            key={employee.id}
                                        >

                                            <td>
                                                {employee.employeeId}
                                            </td>

                                            <td>
                                                {employee.name}
                                            </td>

                                            <td>
                                                {employee.department}
                                            </td>

                                        </tr>

                                    )
                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AttendanceManagement;