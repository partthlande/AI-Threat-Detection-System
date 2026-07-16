import React, { useEffect, useState } from "react";
import API from "../services/api";

function KPICards() {

    const [stats, setStats] = useState({});

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {

        try {

            const response = await API.get("/dashboard/stats");

            setStats(response.data);

        } catch (err) {

            console.log(err);

        }

    }

    const cardStyle = {
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
        width: "220px",
        textAlign: "center"
    };

    return (

        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px"
            }}
        >

            <div style={cardStyle}>
                <h3>Total Incidents</h3>
                <h1>{stats.total_incidents}</h1>
            </div>

            <div style={cardStyle}>
                <h3>Open Incidents</h3>
                <h1>{stats.open_incidents}</h1>
            </div>

            <div style={cardStyle}>
                <h3>Critical Incidents</h3>
                <h1>{stats.critical_incidents}</h1>
            </div>

            <div style={cardStyle}>
                <h3>Total Tickets</h3>
                <h1>{stats.total_tickets}</h1>
            </div>

            <div style={cardStyle}>
                <h3>MITRE Mappings</h3>
                <h1>{stats.total_mitre_mappings}</h1>
            </div>

            <div style={cardStyle}>
                <h3>Threat Intelligence</h3>
                <h1>{stats.total_threats}</h1>
            </div>

        </div>

    );

}

export default KPICards;