import { useEffect, useState } from "react";
import API from "../../services/api";

function AnalystLeaderboard() {

    const [analysts, setAnalysts] = useState([]);

    useEffect(() => {

        API.get("/dashboard/analysts")

        .then((res) => {

            setAnalysts(res.data);

        })

        .catch((err) => {

            console.log(err);

        });

    }, []);

    return (

        <div
            style={{
                background:"#1E293B",
                border:"1px solid #334155",
                borderRadius:"20px",
                padding:"25px",
                color:"white",
                marginTop:"35px"
            }}
        >

            <h2>👨‍💻 Analyst Leaderboard</h2>

            <br/>

            <table
                style={{
                    width:"100%",
                    borderCollapse:"collapse"
                }}
            >

                <thead>

                    <tr
                        style={{
                            background:"#0F172A"
                        }}
                    >

                        <th style={{padding:"15px"}}>Analyst</th>
                        <th style={{padding:"15px"}}>Assigned</th>
                        <th style={{padding:"15px"}}>Open</th>
                        <th style={{padding:"15px"}}>Closed</th>
                        <th style={{padding:"15px"}}>Success Rate</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        analysts.map((item,index)=>(

                            <tr

                                key={index}

                                style={{

                                    borderBottom:"1px solid #334155"

                                }}

                            >

                                <td style={{padding:"15px"}}>{item.analyst}</td>

                                <td style={{padding:"15px"}}>{item.assigned}</td>

                                <td style={{padding:"15px"}}>{item.open}</td>

                                <td style={{padding:"15px"}}>{item.closed}</td>

                                <td style={{padding:"15px"}}>{item.success_rate}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default AnalystLeaderboard;