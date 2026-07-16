import React, { useEffect, useState } from "react";
import API from "../services/api";

function ExecutiveReports() {

    const [reports, setReports] = useState([]);

    useEffect(() => {

        loadReports();

    }, []);

    async function loadReports() {

        try {

            const response = await API.post("/executive/generate");

            if (Array.isArray(response.data)) {

                setReports(response.data);

            } else {

                setReports([response.data]);

            }

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "30px"
            }}
        >

            <h2>📄 Executive Reports</h2>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>Incident</th>

                        <th>Prediction</th>

                        <th>Risk</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        reports.map((item, index) => (

                            <tr key={index}>

                                <td>{item.incident_id}</td>

                                <td>{item.prediction}</td>

                                <td>{item.risk_level}</td>

                                <td>{item.status}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default ExecutiveReports;