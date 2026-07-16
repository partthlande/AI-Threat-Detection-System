import React, { useEffect, useState } from "react";
import API from "../services/api";

function NotificationPanel() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {

        loadNotifications();

        const interval = setInterval(() => {

            loadNotifications();

        }, 5000);

        return () => clearInterval(interval);

    }, []);

    async function loadNotifications() {

        try {

            const response = await API.get("/incident/all");

            const latest = response.data
                .slice(-5)
                .reverse();

            setNotifications(latest);

        }

        catch(err){

            console.log(err);

        }

    }

    return (

        <div
            style={{
                background:"#fff",
                padding:"20px",
                borderRadius:"10px",
                marginTop:"30px"
            }}
        >

            <h2>Live Notifications</h2>

            {

                notifications.map((item)=>(

                    <div
                        key={item.incident_id}
                        style={{
                            padding:"10px",
                            marginBottom:"10px",
                            borderLeft:"5px solid red",
                            background:"#F8FAFC"
                        }}
                    >

                        <strong>{item.prediction}</strong>

                        <br/>

                        {item.risk_level} Risk

                        <br/>

                        Status : {item.status}

                    </div>

                ))

            }

        </div>

    );

}

export default NotificationPanel;