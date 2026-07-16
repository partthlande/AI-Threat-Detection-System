import { useEffect, useState } from "react";
import API from "../../services/api";

function ExecutiveKPIs() {

    const [data, setData] = useState({});

    useEffect(() => {

        API.get("/dashboard/executive")

        .then((res) => {

            setData(res.data);

        })

        .catch((err) => {

            console.log(err);

        });

    }, []);

    const cards = [

        {
            title: "Total Incidents",
            value: data.total_incidents,
            color: "#3B82F6"
        },

        {
            title: "Open Incidents",
            value: data.open,
            color: "#F59E0B"
        },

        {
            title: "Closed Incidents",
            value: data.closed,
            color: "#10B981"
        },

        {
            title: "Critical",
            value: data.critical,
            color: "#EF4444"
        }

    ];

    return (

        <div

            style={{

                display:"grid",

                gridTemplateColumns:"repeat(4,1fr)",

                gap:"20px",

                marginTop:"35px"

            }}

        >

            {

                cards.map((item,index)=>(

                    <div

                        key={index}

                        style={{

                            background:"#1E293B",

                            borderRadius:"20px",

                            padding:"25px",

                            border:`2px solid ${item.color}`,

                            color:"white"

                        }}

                    >

                        <p

                            style={{

                                color:"#94A3B8"

                            }}

                        >

                            {item.title}

                        </p>

                        <h1>

                            {item.value ?? 0}

                        </h1>

                    </div>

                ))

            }

        </div>

    );

}

export default ExecutiveKPIs;