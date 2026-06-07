import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1 className="auth-title">
                    HR Management System
                </h1>

                <button
                    className="home-btn"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

                <button
                    className="home-btn"
                    onClick={() => navigate("/register")}
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default Home;