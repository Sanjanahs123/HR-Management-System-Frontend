import { useEffect, useState } from "react";
import axios from "axios";

function Applications() {

    const [applications, setApplications] = useState([]);

    const [showInterviewForm, setShowInterviewForm] =
    useState(false);

const [selectedApplication, setSelectedApplication] =
    useState(null);

const [interview, setInterview] =
    useState({
        interviewDate: "",
        interviewTime: "",
        mode: "",
        meetingLink: ""
    });

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = () => {

        axios
            .get("http://localhost:8080/api/applications")
            .then((response) => {

                setApplications(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    };

    const updateStatus = (id, status) => {

        axios
            .put(
                `http://localhost:8080/api/applications/${id}/${status}`
            )
            .then(() => {

                alert(`Candidate ${status}`);

                loadApplications();

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Update Status");

            });
    };

    const scheduleInterview = () => {

    axios
        .post(
            "http://localhost:8080/api/interviews",
            {
                applicationId:
                    selectedApplication.id,

                candidateId:
                    selectedApplication.candidateId,

                candidateName:
                    selectedApplication.candidateName,

                interviewDate:
                    interview.interviewDate,

                interviewTime:
                    interview.interviewTime,

                mode:
                    interview.mode,

                meetingLink:
                    interview.meetingLink
            }
        )
        .then(() => {

            alert(
                "Interview Scheduled Successfully"
            );

            setShowInterviewForm(false);

            setInterview({
                interviewDate: "",
                interviewTime: "",
                mode: "",
                meetingLink: ""
            });

        })
        .catch((error) => {

            console.log(error);

            alert(
                "Failed to Schedule Interview"
            );

        });
};

    const openInterviewForm = (app) => {

    setSelectedApplication(app);

    setShowInterviewForm(true);
};

    return (

        <div>

            <h2>Applications</h2>
            {
    showInterviewForm &&

    <div
        style={{
            border: "1px solid #ddd",
            padding: "20px",
            marginBottom: "20px"
        }}
    >

        <h3>
            Schedule Interview
        </h3>

        <input
            type="date"
            value={interview.interviewDate}
            onChange={(e) =>
                setInterview({
                    ...interview,
                    interviewDate:
                        e.target.value
                })
            }
        />

        <br /><br />

        <select
    value={interview.interviewTime}
    onChange={(e) =>
        setInterview({
            ...interview,
            interviewTime: e.target.value
        })
    }
>
    <option value="">
        Select Time
    </option>

    <option value="09:00 AM">09:00 AM</option>
    <option value="10:00 AM">10:00 AM</option>
    <option value="11:00 AM">11:00 AM</option>
    <option value="12:00 PM">12:00 PM</option>
    <option value="01:00 PM">01:00 PM</option>
    <option value="02:00 PM">02:00 PM</option>
    <option value="03:00 PM">03:00 PM</option>
    <option value="04:00 PM">04:00 PM</option>
    <option value="05:00 PM">05:00 PM</option>
</select>

        <br /><br />

        <select
    value={interview.mode}
    onChange={(e) =>
        setInterview({
            ...interview,
            mode: e.target.value
        })
    }
>
    <option value="">
        Select Mode
    </option>

    <option value="Google Meet">
        Google Meet
    </option>

    <option value="Microsoft Teams">
        Microsoft Teams
    </option>

    <option value="Zoom">
        Zoom
    </option>

    <option value="Offline">
        Offline
    </option>
</select>

        <br /><br />

        <input
            type="text"
            placeholder="Meeting Link"
            value={interview.meetingLink}
            onChange={(e) =>
                setInterview({
                    ...interview,
                    meetingLink:
                        e.target.value
                })
            }
            style={{
                width: "400px"
            }}
        />

        <br /><br />

        <button
            onClick={scheduleInterview}
        >
            Save Interview
        </button>

    </div>
}

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    marginTop: "20px"
                }}
            >

                <thead>

                    <tr
                        style={{
                            backgroundColor: "#0b63e5",
                            color: "white"
                        }}
                    >

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Candidate
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Job ID
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Resume
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Skills
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                             Match %
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Status
                        </th>

                        <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        applications.map((app) => (

                            <tr key={app.id}>

                                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                    {app.candidateName}
                                </td>

                                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                    {app.jobId}
                                </td>

                                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                    <a
                                        href={app.resumeUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Resume
                                    </a>
                                </td>

                                <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                    {app.skills}
                                </td>

                                <td
    style={{
        padding: "10px",
        border: "1px solid #ddd",
        color:
            app.matchPercentage >= 70
                ? "green"
                : app.matchPercentage >= 40
                ? "orange"
                : "red",
        fontWeight: "bold"
    }}
>
    {app.matchPercentage}%
</td>

                                <td style={{ padding: "10px", border: "1px solid #ddd" }}>

                                    {
                                        app.status === "APPLIED"
                                            ? "⏳ Applied"
                                            : app.status === "SHORTLISTED"
                                            ? "✅ Shortlisted"
                                            : app.status === "SELECTED"
                                            ? "🎉 Selected"
                                            : "❌ Rejected"
                                    }

                                </td>

                                <td
                                    style={{
                                        padding: "10px",
                                        border: "1px solid #ddd",
                                        display: "flex",
                                        gap: "10px",
                                        justifyContent: "center"
                                    }}
                                >

                                    <button
                                        onClick={() =>
                                            updateStatus(
                                                app.id,
                                                "SHORTLISTED"
                                            )
                                        }
                                        style={{
                                            backgroundColor: "#00b894",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 12px",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Shortlist
                                    </button>

                                    <button
                                        onClick={() =>
                                            updateStatus(
                                                app.id,
                                                "REJECTED"
                                            )
                                        }
                                        style={{
                                            backgroundColor: "#e74c3c",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 12px",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Reject
                                    </button>

                                    <button
                                        onClick={() =>
                                            updateStatus(
                                                app.id,
                                                "SELECTED"
                                            )
                                        }
                                        style={{
                                            backgroundColor: "#0b63e5",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 12px",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Select
                                    </button>

                                    <button
    onClick={() =>
        openInterviewForm(app)
    }
    style={{
        backgroundColor: "#6c5ce7",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "5px",
        cursor: "pointer"
    }}
>
    Schedule Interview
</button>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default Applications;