import React from "react";

function Sidebar() {

    return (

        <div
            style={{
                width: "250px",
                background: "#1E293B",
                color: "white",
                minHeight: "100vh",
                padding: "20px"
            }}
        >

            <h2>Enterprise AI SOC</h2>

            <hr />

            <p>Dashboard</p>

            <p>Incidents</p>

            <p>Tickets</p>

            <p>Threat Intelligence</p>

            <p>MITRE ATT&CK</p>

            <p>Analytics</p>

            <p>Reports</p>

            <p>Settings</p>

        </div>

    );

}

export default Sidebar;