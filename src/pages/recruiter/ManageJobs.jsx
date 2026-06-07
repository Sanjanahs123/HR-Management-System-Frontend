import { useEffect, useState } from "react";
import axios from "axios";

function ManageJobs() {

    const [jobs, setJobs] = useState([]);
    const [editingJob, setEditingJob] = useState(null);

    useEffect(() => {

        loadJobs();

    }, []);

    const loadJobs = () => {

        axios
            .get("http://localhost:8080/api/jobs")
            .then((response) => {

                setJobs(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    };

    const deleteJob = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) {
            return;
        }

        axios
            .delete(
                `http://localhost:8080/api/jobs/${id}`
            )
            .then(() => {

                alert("Job Deleted Successfully");

                loadJobs();

            })
            .catch((error) => {

                console.log(error);

                alert("Failed to Delete Job");

            });
    };

    const editJob = (job) => {

    setEditingJob({
        ...job
    });

};

   const handleChange = (e) => {

    setEditingJob({

        ...editingJob,

        [e.target.name]: e.target.value

    });

}; 
   const updateJob = () => {

    axios
        .put(
            `http://localhost:8080/api/jobs/${editingJob.id}`,
            editingJob
        )
        .then(() => {

            alert("Job Updated Successfully");

            setEditingJob(null);

            loadJobs();

        })
        .catch((error) => {

            console.log(error);

            alert("Failed to Update Job");

        });

};

    return (

    <div>

        <h2>Manage Jobs</h2>

        {
            editingJob && (

                <div
                    style={{
                        border: "1px solid #ccc",
                        padding: "20px",
                        marginBottom: "20px",
                        borderRadius: "10px",
                        backgroundColor: "#f8f9fa"
                    }}
                >

                    <h3>Edit Job</h3>

                    <input
                        type="text"
                        name="jobTitle"
                        value={editingJob.jobTitle}
                        onChange={handleChange}
                        placeholder="Job Title"
                    />

                    <br /><br />

                    <input
                        type="text"
                        name="companyName"
                        value={editingJob.companyName}
                        onChange={handleChange}
                        placeholder="Company Name"
                    />

                    <br /><br />

                    <input
                        type="text"
                        name="location"
                        value={editingJob.location}
                        onChange={handleChange}
                        placeholder="Location"
                    />

                    <br /><br />

                    <input
                        type="text"
                        name="salaryPackage"
                        value={editingJob.salaryPackage}
                        onChange={handleChange}
                        placeholder="Salary Package"
                    />

                    <br /><br />

                    <input
                        type="text"
                        name="techStack"
                        value={editingJob.techStack}
                        onChange={handleChange}
                        placeholder="Tech Stack"
                    />

                    <br /><br />

                    <button
                        onClick={updateJob}
                        style={{
                            backgroundColor: "#0b63e5",
                            color: "white",
                            border: "none",
                            padding: "10px 20px",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Update Job
                    </button>

                    <button
                        onClick={() =>
                            setEditingJob(null)
                        }
                        style={{
                            marginLeft: "10px",
                            padding: "10px 20px",
                            cursor: "pointer"
                        }}
                    >
                        Cancel
                    </button>

                </div>

            )
        }

        <table
            border="1"
            cellPadding="10"
            style={{
                borderCollapse: "collapse",
                width: "100%",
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

                    <th>Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Salary</th>
                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {
                    jobs.map((job) => (

                        <tr key={job.id}>

                            <td>{job.jobTitle}</td>

                            <td>{job.companyName}</td>

                            <td>{job.location}</td>

                            <td>{job.salaryPackage}</td>

                            <td>
    <div
        style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px"
        }}
    >

        <button
            onClick={() => editJob(job)}
            style={{
                backgroundColor: "#0b63e5",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer"
            }}
        >
            Edit
        </button>

        <button
            onClick={() => deleteJob(job.id)}
            style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer"
            }}
        >
            Delete
        </button>

    </div>
</td>

                        </tr>

                    ))
                }

            </tbody>

        </table>

    </div>
);
}

export default ManageJobs;