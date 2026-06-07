import { useEffect, useState } from "react";
import axios from "axios";

function ScheduledInterviews() {

    const [interviews, setInterviews] =
        useState([]);

    useEffect(() => {

        axios
            .get(
                "http://localhost:8080/api/interviews"
            )
            .then((response) => {

                setInterviews(
                    response.data
                );

            });

    }, []);

    return (

        <div>

            <h2>
                Scheduled Interviews
            </h2>

            <table
                border="1"
                cellPadding="10"
                style={{
                    borderCollapse:
                        "collapse",
                    width: "100%"
                }}
            >

                <thead>

                    <tr>

                        <th>
                            Candidate
                        </th>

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
                        interviews.map(
                            (interview) => (

                            <tr
                                key={
                                    interview.id
                                }
                            >

                                <td>
                                    {
                                        interview.candidateName
                                    }
                                </td>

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
                                        Join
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

export default ScheduledInterviews;