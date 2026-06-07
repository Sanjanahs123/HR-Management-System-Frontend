import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function JobDetails() {

    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [resume, setResume] = useState("");
    const [applied, setApplied] = useState(false);
    const [skills, setSkills] = useState("");
    
    useEffect(() => {

    axios
        .get(
            `http://localhost:8080/api/jobs/${id}`
        )
        .then((response) => {

            setJob(response.data);

        });

    const candidateId =
        localStorage.getItem("userId");

    if (candidateId) {

        axios
            .get(
                `http://localhost:8080/api/applications/check/${candidateId}/${id}`
            )
            .then((response) => {

                setApplied(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }

}, [id]);

    if (!job) {
        return <h3>Loading...</h3>;
    }

    const handleApply = () => {

    if (!resume.trim()) {

        alert("Please paste your Resume URL");

        return;
    }

    const candidateId =
        localStorage.getItem("userId");

    const candidateName =
        localStorage.getItem("name");

    const application = {

        jobId: job.id,
        candidateId: Number(candidateId),
        candidateName: candidateName,
        resumeUrl: resume,
        skills: skills

    };

    axios
        .post(
            "http://localhost:8080/api/applications",
            application
        )
        .then((response) => {

            if (
                response.data ===
                "Already Applied"
            ) {

                alert(
                    "You have already applied for this job"
                );

                setApplied(true);

                return;
            }

            alert(
                "Application Submitted Successfully"
            );

            setApplied(true);

        })
        .catch((error) => {

            console.log(error);

            alert(
                "Failed to Apply"
            );

        });

};

    return (

        <div>

            <h2>{job.jobTitle}</h2>

            <h3>{job.companyName}</h3>

            <p>
                <strong>Company Rating:</strong>
                {job.companyRating} ⭐
            </p>

            <p>
                <strong>Location:</strong>
                {job.location}
            </p>

            <p>
                <strong>Employment Type:</strong>
                {job.employmentType}
            </p>

            <p>
                <strong>Salary:</strong>
                ₹{job.salaryPackage}
            </p>

            <p>
                <strong>Experience:</strong>
                {job.experienceRequired}
            </p>

            <p>
                <strong>Tech Stack:</strong>
                {job.techStack}
            </p>

            <p>
                <strong>Required Skills:</strong>
                {job.requiredSkills}
            </p>

            <p>
                <strong>Openings:</strong>
                {job.openings}
            </p>

            <p>
                <strong>Application Deadline:</strong>
                {job.applicationDeadline}
            </p>

            <p>
                <strong>Posted Date:</strong>
                {job.postedDate}
            </p>

            <hr />

            <h3>Job Description</h3>

            <p>{job.description}</p>

            <h3>Qualification</h3>

            <p>{job.qualification}</p>

            <h3>Benefits</h3>

            <p>{job.benefits}</p>

            <h3>Company Website</h3>

            <p>{job.companyWebsite}</p>

            <br />

<input
    type="url"
    placeholder="Paste Google Drive Resume URL"
    value={resume}
    onChange={(e) =>
        setResume(e.target.value)
    }
    style={{
        width: "350px",
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc"
    }}
/>



<br /><br />

<input
    type="text"
    placeholder="Skills (Java, Spring Boot, React)"
    value={skills}
    onChange={(e) =>
        setSkills(e.target.value)
    }
    style={{
        width: "350px",
        padding: "10px"
    }}
/>

<br /><br />

<button
    onClick={handleApply}
    disabled={applied}
    style={{
        backgroundColor: applied
            ? "gray"
            : "#0b63e5",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: applied
            ? "not-allowed"
            : "pointer"
    }}
>
    {
        applied
        ? "Already Applied"
        : "Apply Now"
    }
</button>

        </div>
    );
}

export default JobDetails;