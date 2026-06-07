import { useEffect, useState } from "react";
import axios from "axios";

function Analytics() {

    const [analytics, setAnalytics] = useState({

        totalEmployees: 0,
        presentToday: 0,
        employeesOnLeave: 0,

        totalJobs: 0,
        totalApplications: 0,

        totalCandidates: 0,

        shortlistedCandidates: 0,
        selectedCandidates: 0,
        rejectedCandidates: 0

    });

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/analytics")
            .then((response) => {

                setAnalytics(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }, []);

    const cardStyle = {
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
        textAlign: "center"
    };

    return (

        <div>

            <h2>Admin Analytics Dashboard</h2>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "20px",
                    flexWrap: "wrap"
                }}
            >

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#0b63e5"
                    }}
                >
                    <h3>Total Employees</h3>
                    <h1>{analytics.totalEmployees}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "green"
                    }}
                >
                    <h3>Present Today</h3>
                    <h1>{analytics.presentToday}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "orange"
                    }}
                >
                    <h3>Employees On Leave</h3>
                    <h1>{analytics.employeesOnLeave}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#6c5ce7"
                    }}
                >
                    <h3>Total Jobs</h3>
                    <h1>{analytics.totalJobs}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#0984e3"
                    }}
                >
                    <h3>Total Applications</h3>
                    <h1>{analytics.totalApplications}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#00b894"
                    }}
                >
                    <h3>Total Candidates</h3>
                    <h1>{analytics.totalCandidates}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#fdcb6e",
                        color: "black"
                    }}
                >
                    <h3>Shortlisted</h3>
                    <h1>{analytics.shortlistedCandidates}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#2ecc71"
                    }}
                >
                    <h3>Selected</h3>
                    <h1>{analytics.selectedCandidates}</h1>
                </div>

                <div
                    style={{
                        ...cardStyle,
                        backgroundColor: "#e74c3c"
                    }}
                >
                    <h3>Rejected</h3>
                    <h1>{analytics.rejectedCandidates}</h1>
                </div>

            </div>

        </div>
    );
}

export default Analytics;