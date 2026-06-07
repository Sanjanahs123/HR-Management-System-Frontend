import { useEffect, useState } from "react";
import axios from "axios";

function MyApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        const candidateId =
            localStorage.getItem("userId");

        if (candidateId) {

            loadApplications(candidateId);

        }

    }, []);

    const loadApplications = (candidateId) => {

        axios
            .get(
                `http://localhost:8080/api/applications/${candidateId}`
            )
            .then((response) => {

                setApplications(response.data);

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Load Applications");

            });

    };

    return (

        <div>

            <h2>My Applications</h2>

            <table
                border="1"
                cellPadding="10"
                style={{
                    borderCollapse: "collapse",
                    width: "100%"
                }}
            >

                <thead>

                    <tr
                        style={{
                            backgroundColor: "#0b63e5",
                            color: "white"
                        }}
                    >

                        <th>Job ID</th>
                        <th>Resume URL</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        applications.length === 0
                        ?
                        <tr>

                            <td
                                colSpan="3"
                                style={{
                                    textAlign: "center"
                                }}
                            >
                                No Applications Found
                            </td>

                        </tr>
                        :
                        applications.map((application) => (

                            <tr key={application.id}>

                                <td>
                                    {application.jobId}
                                </td>

                                <td>
                                    <a
                                        href={application.resumeUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Resume
                                    </a>
                                </td>

                                <td>

                                    {
                                        application.status === "APPLIED"
                                        && "⏳ Applied"
                                    }

                                    {
                                        application.status === "SHORTLISTED"
                                        && "✅ Shortlisted"
                                    }

                                    {
                                        application.status === "SELECTED"
                                        && "🎉 Selected"
                                    }

                                    {
                                        application.status === "REJECTED"
                                        && "❌ Rejected"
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

export default MyApplications;