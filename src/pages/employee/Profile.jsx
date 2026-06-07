import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

    const [employee, setEmployee] = useState(null);

    useEffect(() => {

        const email = localStorage.getItem("email");

        axios
            .get(
                `http://localhost:8080/api/employees/email/${email}`
            )
            .then((response) => {

                setEmployee(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }, []);

    if (!employee) {

        return <h3>Loading...</h3>;

    }

    return (

        <div>

            <h2>My Profile</h2>

            <p>
                <strong>Employee ID:</strong>{" "}
                {employee.employeeId}
            </p>

            <p>
                <strong>Name:</strong>{" "}
                {employee.name}
            </p>

            <p>
                <strong>Email:</strong>{" "}
                {employee.email}
            </p>

            <p>
                <strong>Phone:</strong>{" "}
                {employee.phone}
            </p>

            <p>
                <strong>Department:</strong>{" "}
                {employee.department}
            </p>

            <p>
                <strong>Designation:</strong>{" "}
                {employee.designation}
            </p>

            <p>
                <strong>Joining Date:</strong>{" "}
                {employee.joiningDate}
            </p>

            <p>
                <strong>Salary:</strong>{" "}
                ₹{employee.salary}
            </p>

        </div>
    );
}

export default Profile;