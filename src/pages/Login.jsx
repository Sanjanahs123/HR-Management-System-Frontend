import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/AuthService";
import "../styles/Auth.css";

function Login() {

    const navigate = useNavigate();

    const [error, setError] = useState("");

    const [user, setUser] = useState({
        email: "",
        password: ""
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

        const response = await loginUser(user);

        if(response.data.message === "User Not Found"){

            setError("Email does not exist");

            return;
        }

        if(response.data.message === "Invalid Password"){

            setError("Wrong Password");

            return;
        }

        setError("");

        const role = response.data.role;

        localStorage.setItem(
            "email",
            user.email
        );

        localStorage.setItem(
            "role",
            response.data.role
        );

        localStorage.setItem(
            "userId",
            response.data.id
        );

        localStorage.setItem(
            "name",
            response.data.name
        );

        if(role === "ADMIN") {
            navigate("/admin");
        }

        if(role === "HR_RECRUITER") {
            navigate("/hr");
        }

        if(role === "EMPLOYEE") {
            navigate("/employee");
        }

        if(role === "CANDIDATE") {
            navigate("/candidate");
        }

    } catch (error) {

        console.log(error);

        setError("Login Failed");
    }
};

    return (

        <div className="auth-container">

            <div className="auth-card">

                <h2 className="auth-title">Login</h2>

                {error && (
                    <p style={{color:"red"}}>
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <input
                        className="auth-input"
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                    />

                    <input
                        className="auth-input"
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                    />

                    <button
                        className="auth-btn"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

                <p className="link-text">
                    New User?
                    <Link to="/register">
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;