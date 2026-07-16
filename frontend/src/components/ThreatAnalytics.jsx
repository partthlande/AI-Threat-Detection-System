import React, { useEffect, useState } from "react";
import API from "../services/api";

import {

    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid

} from "recharts";

function ThreatAnalytics() {

    const [data, setData] = useState([]);

    useEffect(() => {

        loadAnalytics();

    }, []);

    async function loadAnalytics() {

        try {

            const response = await API.post("/analytics/generate");

            setData(response.data);

        }

        catch(err){

            console.log(err);

        }

    }

    return (

        <div
            style={{
                background:"white",
                padding:"20px",
                marginTop:"30px",
                borderRadius:"10px"
            }}
        >

            <h2>Threat Analytics</h2>

            <BarChart
                width={700}
                height={300}
                data={data}
            >

                <CartesianGrid strokeDasharray="3 3"/>

                <XAxis dataKey="prediction"/>

                <YAxis/>

                <Tooltip/>

                <Bar
                    dataKey="count"
                    fill="#2563EB"
                />

            </BarChart>

        </div>

    );

}

export default ThreatAnalytics;