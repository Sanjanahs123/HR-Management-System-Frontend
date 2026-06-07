import { useEffect, useState } from "react";
import axios from "axios";

function RecruiterAnalytics() {

    const [data, setData] = useState({
    totalJobs: 0,
    totalApplications: 0,
    shortlistedCandidates: 0,
    selectedCandidates: 0,
    rejectedCandidates: 0
});

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/recruiter/analytics")
            .then((response) => {

                setData(response.data);

            });

    }, []);

    return (

        <div>

            <h2>Analytics</h2>

            <div style={{
    display:"flex",
    gap:"20px",
    flexWrap:"wrap"
}}>

    <div className="card">
        <h3>Total Jobs</h3>
        <h1>{data.totalJobs}</h1>
    </div>

    <div className="card">
        <h3>Total Applications</h3>
        <h1>{data.totalApplications}</h1>
    </div>

    <div className="card">
        <h3>Shortlisted</h3>
        <h1>{data.shortlistedCandidates}</h1>
    </div>

    <div className="card">
        <h3>Selected</h3>
        <h1>{data.selectedCandidates}</h1>
    </div>

    <div className="card">
        <h3>Rejected</h3>
        <h1>{data.rejectedCandidates}</h1>
    </div>

</div>

        </div>
    );
}

export default RecruiterAnalytics;