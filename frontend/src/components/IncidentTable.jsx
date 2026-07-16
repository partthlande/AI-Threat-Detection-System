import React, { useEffect, useState } from "react";
import API from "../services/api";

function IncidentTable() {

    const [incidents, setIncidents] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadIncidents();
         const interval = setInterval(() => {

        loadIncidents();

    }, 5000);

    return () => clearInterval(interval);
    }, []);

    async function loadIncidents() {

        try {

            const response = await API.get("/incident/all");

            setIncidents(response.data);

        } catch (error) {

            console.log(error);

        }

    }
    async function closeIncident(id) {

    try {

        await API.post("/incident/close", {

            incident_id: id,

            closed_by: "SOC Analyst",

            remarks: "Closed from Dashboard"

        });

        loadIncidents();

    }

    catch (error) {

        console.log(error);

    }

}
function riskColor(level) {

    switch(level) {

        case "Critical":
            return "#DC2626";

        case "High":
            return "#EA580C";

        case "Medium":
            return "#D97706";

        case "Low":
            return "#16A34A";

        default:
            return "#64748B";

    }

}

function statusColor(status) {

    switch(status) {

        case "Open":
            return "#DC2626";

        case "In Progress":
            return "#2563EB";

        case "Resolved":
            return "#16A34A";

        case "Closed":
            return "#475569";

        default:
            return "#64748B";

    }

}
    return (

        <div
            style={{
                marginTop: "40px",
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
            }}
        >

            <h2>Live Incidents</h2>
            <input
    type="text"
    placeholder="Search incidents..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
        width: "300px",
        padding: "10px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc"
    }}
/>
            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Prediction</th>

                        <th>Risk</th>

                        <th>Status</th>

                         <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {

                        incidents
.filter((item) =>

    item.prediction.toLowerCase().includes(search.toLowerCase()) ||

    item.risk_level.toLowerCase().includes(search.toLowerCase()) ||

    item.status.toLowerCase().includes(search.toLowerCase())

)
.map((item) => (

                          <tr key={item.incident_id}>

    <td>{item.incident_id}</td>

    <td>{item.prediction}</td>

    <td>

    <span
        style={{
            background: riskColor(item.risk_level),
            color: "white",
            padding: "5px 12px",
            borderRadius: "20px"
        }}
    >

        {item.risk_level}

    </span>

</td>

    <td>

    <span
        style={{
            background: statusColor(item.status),
            color: "white",
            padding: "5px 12px",
            borderRadius: "20px"
        }}
    >

        {item.status}

    </span>

</td>

    <td>

        <button

            onClick={() => closeIncident(item.incident_id)}

        >

            Close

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

export default IncidentTable;