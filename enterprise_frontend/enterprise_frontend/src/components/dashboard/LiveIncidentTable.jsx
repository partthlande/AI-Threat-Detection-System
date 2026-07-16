import { useEffect, useState } from "react";
import API from "../../services/api";

function LiveIncidentTable() {

    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        API.get("/dashboard/incidents")

        .then((res) => {

            setIncidents(res.data);

        })

        .catch((err) => {

            console.log(err);
        })

    .finally(()=>{

    setLoading(false);

        });

    }, []);
    if(loading){

            const riskColor=(risk)=>{

    if(risk==="Critical") return "#EF4444";

    if(risk==="High") return "#F97316";

    if(risk==="Medium") return "#EAB308";

    return "#22C55E";

}
    return(

        <div

            style={{

                background:"#1E293B",

                padding:"40px",

                borderRadius:"20px",

                color:"white",

                textAlign:"center"

            }}

        >

            Loading Live Incidents...

        </div>

    );

}
    return (

        <div
            style={{
                background:"#1E293B",
                padding:"25px",
                borderRadius:"20px",
                border:"1px solid #334155",
                color:"white",
                marginTop:"35px"
            }}
        >

            <h2>Live Security Incidents</h2>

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

<th style={{padding:"15px"}}>ID</th>

<th style={{padding:"15px"}}>Threat</th>

<th style={{padding:"15px"}}>Risk</th>

<th style={{padding:"15px"}}>Status</th>

<th style={{padding:"15px"}}>Priority</th>

<th style={{padding:"15px"}}>Analyst</th>
                    </tr>

                </thead>

                <tbody>

                    {

                        incidents.map((item,index)=>(
                                
                            <tr

key={index}

style={{

borderBottom:"1px solid #334155"

}}

>

                                <td style={{padding:"15px"}}>

{item.incident_id}

</td>

                                <td>{item.prediction}</td>

                                <td>

<span

style={{

background:riskColor(item.risk_level),

padding:"6px 14px",

borderRadius:"20px",

fontWeight:"bold"

}}

>

{item.risk_level}

</span>

</td>

                                <td>{item.status}</td>

                                <td>{item.priority}</td>

                                <td>{item.assigned_analyst}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default LiveIncidentTable;