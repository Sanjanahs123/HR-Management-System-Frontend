import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function JobList() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/jobs")
            .then((response) => {

                setJobs(response.data);

            });

    }, []);

    return (

        <div>

            <h2>Available Jobs</h2>

            {
                jobs.map((job) => (

                    <div
                        key={job.id}
                        style={{
    border: "1px solid #ddd",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
}}
                    >

                        <h3>{job.jobTitle}</h3>

                        <p>
                            <strong>Company:</strong>
                            {job.companyName}
                        </p>

                        <p>
                            <strong>Rating:</strong>
                            {job.companyRating} ⭐
                        </p>

                        <p>
                            <strong>Location:</strong>
                            {job.location}
                        </p>

                        <p>
                            <strong>Experience:</strong>
                            {job.experienceRequired}
                        </p>

                        <p>
                            <strong>Salary:</strong>
                            ₹{job.salaryPackage}
                        </p>

                        <p>
                            <strong>Tech Stack:</strong>
                            {job.techStack}
                        </p>

                        <Link
                            to={`/candidate/jobs/${job.id}`}
                        >
                            <button
    style={{
        backgroundColor: "#0b63e5",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
    }}
>
    View Details
</button>
                        </Link>

                    </div>

                ))
            }

        </div>
    );
}

export default JobList;