import { useEffect, useState } from "react";
import axios from "axios";

function MyInterviews() {

    const [interviews, setInterviews] =
        useState([]);

    useEffect(() => {

        const candidateId =
            localStorage.getItem("userId");

        if(candidateId){

            axios
                .get(
                    `http://localhost:8080/api/interviews/${candidateId}`
                )
                .then((response) => {

                    setInterviews(
                        response.data
                    );

                })
                .catch((error) => {

                    console.log(error);

                });
        }

    }, []);

    return (

        <div>

            <h2>
                My Interviews
            </h2>

            <table
                border="1"
                cellPadding="10"
                style={{
                    width: "100%",
                    borderCollapse:
                        "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>
                            Date
                        </th>

                        <th>
                            Time
                        </th>

                        <th>
                            Mode
                        </th>

                        <th>
                            Meeting Link
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        interviews.length === 0
                        ?
                        <tr>

                            <td
                                colSpan="4"
                                style={{
                                    textAlign:
                                        "center"
                                }}
                            >
                                No Interviews Scheduled
                            </td>

                        </tr>
                        :
                        interviews.map(
                            (interview) => (

                            <tr
                                key={
                                    interview.id
                                }
                            >

                                <td>
                                    {
                                        interview.interviewDate
                                    }
                                </td>

                                <td>
                                    {
                                        interview.interviewTime
                                    }
                                </td>

                                <td>
                                    {
                                        interview.mode
                                    }
                                </td>

                                <td>

                                    <a
                                        href={
                                            interview.meetingLink
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Join Interview
                                    </a>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default MyInterviews;