import { useEffect, useState } from "react";
import axios from "axios";

function ViewEmployees() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [editingEmployee, setEditingEmployee] = useState(null);

    useEffect(() => {

        loadEmployees();

    }, []);

    const loadEmployees = () => {

        axios
            .get("http://localhost:8080/api/employees")
            .then((response) => {

                setEmployees(response.data);

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const deleteEmployee = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) {
            return;
        }

        axios
            .delete(`http://localhost:8080/api/employees/${id}`)
            .then(() => {

                alert("Employee Deleted Successfully");

                loadEmployees();

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const updateEmployee = () => {

        axios
            .put(
                `http://localhost:8080/api/employees/${editingEmployee.id}`,
                editingEmployee
            )
            .then(() => {

                alert("Employee Updated Successfully");

                setEditingEmployee(null);

                loadEmployees();

            })
            .catch((error) => {

                console.log(error);

            });
    };

    const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <h2>All Employees</h2>

            <input
                type="text"
                placeholder="Search Employee"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "10px",
                    width: "300px",
                    marginBottom: "20px"
                }}
            />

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
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        filteredEmployees.map((employee) => (

                            <tr key={employee.id}>

                                <td>{employee.employeeId}</td>

                                <td>{employee.name}</td>

                                <td>{employee.email}</td>

                                <td>{employee.department}</td>

                                <td>{employee.designation}</td>

                                <td>₹{employee.salary}</td>

                                <td>

    <div
        style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px"
        }}
    >

        <button
            onClick={() =>
                setEditingEmployee(employee)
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
            Edit
        </button>

        <button
            onClick={() =>
                deleteEmployee(employee.id)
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
            Delete
        </button>

    </div>

</td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

            {
                editingEmployee && (

                    <div
                        style={{
                            marginTop: "30px",
                            padding: "20px",
                            border: "1px solid #ddd"
                        }}
                    >

                        <h3>Edit Employee</h3>

                        <input
                            value={editingEmployee.name}
                            onChange={(e) =>
                                setEditingEmployee({
                                    ...editingEmployee,
                                    name: e.target.value
                                })
                            }
                        />

                        <br /><br />

                        <input
                            value={editingEmployee.department}
                            onChange={(e) =>
                                setEditingEmployee({
                                    ...editingEmployee,
                                    department: e.target.value
                                })
                            }
                        />

                        <br /><br />

                        <input
                            value={editingEmployee.designation}
                            onChange={(e) =>
                                setEditingEmployee({
                                    ...editingEmployee,
                                    designation: e.target.value
                                })
                            }
                        />

                        <br /><br />

                        <input
                            value={editingEmployee.salary}
                            onChange={(e) =>
                                setEditingEmployee({
                                    ...editingEmployee,
                                    salary: e.target.value
                                })
                            }
                        />

                        <br /><br />

                        <button
                            onClick={updateEmployee}
                            style={{
                                backgroundColor: "#0b63e5",
                                color: "white",
                                border: "none",
                                padding: "10px 20px",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            Update Employee
                        </button>

                    </div>

                )
            }

        </div>

    );
}

export default ViewEmployees;