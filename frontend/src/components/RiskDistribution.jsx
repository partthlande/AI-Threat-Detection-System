import React, { useEffect, useState } from "react";
import API from "../services/api";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip
} from "recharts";

const COLORS = [

    "#DC2626",
    "#EA580C",
    "#D97706",
    "#16A34A"

];

function RiskDistribution() {

    const [data, setData] = useState([]);

    useEffect(() => {

        loadRisk();

    }, []);

    async function loadRisk() {

        try {

            const response = await API.post("/risk/generate");

            setData(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    return (

        <div
            style={{
                background: "white",
                marginTop: "30px",
                padding: "20px",
                borderRadius: "10px"
            }}
        >

            <h2>Risk Distribution</h2>

            <PieChart width={450} height={300}>

                <Pie

                    data={data}

                    dataKey="count"

                    nameKey="risk_level"

                    outerRadius={100}

                >

                    {

                        data.map((entry, index) => (

                            <Cell

                                key={index}

                                fill={COLORS[index % COLORS.length]}

                            />

                        ))

                    }

                </Pie>

                <Tooltip />

            </PieChart>

        </div>

    );

}

export default RiskDistribution;