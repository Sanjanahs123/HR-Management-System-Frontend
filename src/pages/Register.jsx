import { useState } from "react";
import { registerUser } from "../services/AuthService";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";


function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name:"",
        email:"",
        password:"",
        role:""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

       e.preventDefault();

       try {

         await registerUser(user);

         alert("Registration Successful");
         navigate("/login");

      } catch (error) {

        alert("Registration Failed");

      }
   };

    return (
    <div className="auth-container">

        <div className="auth-card">

            <h2 className="auth-title">
                Registration Form
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    className="auth-input"
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    required
                />

                <input
                    className="auth-input"
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    onChange={handleChange}
                    required
                />

                <input
                    className="auth-input"
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <select
                    className="auth-select"
                    name="role"
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Select Role
                    </option>

                    <option value="EMPLOYEE">
                        Employee
                    </option>

                    <option value="CANDIDATE">
                        Candidate
                    </option>

                </select>

                <button
                    className="auth-btn"
                    type="submit"
                >
                    CREATE ACCOUNT
                </button>

            </form>

            <p className="link-text">
                Already have an account?{" "}
                <span
                    style={{
                        color: "#0b63e5",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                    onClick={() => navigate("/login")}
                >
                    Sign In
                </span>
            </p>

        </div>

    </div>
);
}

export default Register;