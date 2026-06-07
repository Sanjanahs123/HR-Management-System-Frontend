import { useState } from "react";
import axios from "axios";

function AddJob() {

    const [job, setJob] = useState({
        jobTitle: "",
        companyName: "",
        companyRating: "",
        location: "",
        employmentType: "",
        salaryPackage: "",
        experienceRequired: "",
        techStack: "",
        requiredSkills: "",
        openings: "",
        applicationDeadline: "",
        postedDate: "",
        description: "",
        qualification: "",
        benefits: "",
        companyWebsite: ""
    });

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        axios
            .post(
                "http://localhost:8080/api/jobs",
                job
            )
            .then(() => {

                alert("Job Added Successfully");

                setJob({
                    jobTitle: "",
                    companyName: "",
                    companyRating: "",
                    location: "",
                    employmentType: "",
                    salaryPackage: "",
                    experienceRequired: "",
                    techStack: "",
                    requiredSkills: "",
                    openings: "",
                    applicationDeadline: "",
                    postedDate: "",
                    description: "",
                    qualification: "",
                    benefits: "",
                    companyWebsite: ""
                });

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Add Job");

            });

    };

    return (

        <div>

            <h2>Add Job</h2>

            <form onSubmit={handleSubmit}>

                <input type="text" name="jobTitle" placeholder="Job Title" value={job.jobTitle} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="companyName" placeholder="Company Name" value={job.companyName} onChange={handleChange} required />
                <br /><br />

                <input type="number" step="0.1" name="companyRating" placeholder="Company Rating" value={job.companyRating} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="location" placeholder="Location" value={job.location} onChange={handleChange} required />
                <br /><br />

                <select
                    name="employmentType"
                    value={job.employmentType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Type</option>
                    <option value="Full-Time">Full-Time</option>
                    <option value="Internship">Internship</option>
                </select>

                <br /><br />

                <input type="text" name="salaryPackage" placeholder="Salary Package" value={job.salaryPackage} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="experienceRequired" placeholder="Experience Required" value={job.experienceRequired} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="techStack" placeholder="Tech Stack" value={job.techStack} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="requiredSkills" placeholder="Required Skills" value={job.requiredSkills} onChange={handleChange} required />
                <br /><br />

                <input type="number" name="openings" placeholder="Openings" value={job.openings} onChange={handleChange} required />
                <br /><br />

                <input type="date" name="applicationDeadline" value={job.applicationDeadline} onChange={handleChange} required />
                <br /><br />

                <input type="date" name="postedDate" value={job.postedDate} onChange={handleChange} required />
                <br /><br />

                <textarea name="description" placeholder="Job Description" value={job.description} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="qualification" placeholder="Qualification" value={job.qualification} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="benefits" placeholder="Benefits" value={job.benefits} onChange={handleChange} required />
                <br /><br />

                <input type="text" name="companyWebsite" placeholder="Company Website" value={job.companyWebsite} onChange={handleChange} required />
                <br /><br />

                <button
                    type="submit"
                    style={{
                        backgroundColor: "#0b63e5",
                        color: "white",
                        border: "none",
                        padding: "10px 20px",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Add Job
                </button>

            </form>

        </div>

    );
}

export default AddJob;