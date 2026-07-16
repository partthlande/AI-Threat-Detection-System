import { useEffect, useState } from "react";
import API from "../../services/api";
import IncidentDrawer from "./IncidentDrawer";

function IncidentTable() {

    const [incidents, setIncidents] = useState([]);
    const [search, setSearch] = useState("");
    const [riskFilter, setRiskFilter] = useState("All");
    const [selectedIncident, setSelectedIncident] = useState(null);

    useEffect(() => {

        API.get("/dashboard/incidents")

            .then((res) => {

                setIncidents(res.data);

            })

            .catch((err) => {

                console.log(err);

            });

    }, []);

    const riskColor = (risk) => {

        if (risk === "Critical") return "#EF4444";
        if (risk === "High") return "#F97316";
        if (risk === "Medium") return "#EAB308";

        return "#22C55E";

    };

    const filteredIncidents = incidents.filter((item) => {

        const matchesSearch =
            item.prediction
                ?.toLowerCase()
                .includes(search.toLowerCase());

        const matchesRisk =
            riskFilter === "All" ||
            item.risk_level === riskFilter;

        return matchesSearch && matchesRisk;

    });

    return (

        <>

            <div

                style={{

                    background:"#1E293B",

                    borderRadius:"20px",

                    padding:"25px",

                    marginTop:"30px",

                    color:"white"

                }}

            >

                <div

                    style={{

                        display:"flex",

                        justifyContent:"space-between",

                        alignItems:"center"

                    }}

                >

                    <h2>

                        Live Incidents

                    </h2>

                    <h2

                        style={{

                            color:"#38BDF8"

                        }}

                    >

                        {filteredIncidents.length}

                    </h2>

                </div>

                <div

                    style={{

                        display:"flex",

                        gap:"20px",

                        marginTop:"20px",

                        marginBottom:"20px"

                    }}

                >

                    <input

                        placeholder="Search Prediction..."

                        value={search}

                        onChange={(e)=>setSearch(e.target.value)}

                        style={{

                            width:"300px",

                            padding:"12px",

                            borderRadius:"10px",

                            border:"none"

                        }}

                    />

                    <select

                        value={riskFilter}

                        onChange={(e)=>setRiskFilter(e.target.value)}

                        style={{

                            padding:"12px",

                            borderRadius:"10px"

                        }}

                    >

                        <option value="All">All Risk</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>

                    </select>

                </div>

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

                            <th>Prediction</th>

                            <th>Risk</th>

                            <th>Status</th>

                            <th>Priority</th>

                            <th>Analyst</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredIncidents.map((item)=>(

                                <tr

                                    key={item.incident_id}

                                    onClick={()=>setSelectedIncident(item)}

                                    style={{

                                        borderBottom:"1px solid #334155",

                                        transition:"0.3s",

                                        cursor:"pointer"

                                    }}

                                    onMouseEnter={(e)=>{

                                        e.currentTarget.style.background="#263445";

                                    }}

                                    onMouseLeave={(e)=>{

                                        e.currentTarget.style.background="transparent";

                                    }}

                                >

                                    <td style={{padding:"15px"}}>

                                        {item.incident_id}

                                    </td>

                                    <td>

                                        {item.prediction}

                                    </td>

                                    <td>

                                        <span

                                            style={{

                                                background:riskColor(item.risk_level),

                                                padding:"6px 12px",

                                                borderRadius:"20px",

                                                fontWeight:"bold"

                                            }}

                                        >

                                            {item.risk_level}

                                        </span>

                                    </td>

                                    <td>

                                        <span

                                            style={{

                                                background:

                                                    item.status==="Open"

                                                    ? "#10B981"

                                                    : "#64748B",

                                                padding:"6px 15px",

                                                borderRadius:"20px",

                                                fontWeight:"bold"

                                            }}

                                        >

                                            {item.status}

                                        </span>

                                    </td>

                                    <td>

                                        <span

                                            style={{

                                                background:

                                                    item.priority==="P1"

                                                    ? "#EF4444"

                                                    : item.priority==="P2"

                                                    ? "#F97316"

                                                    : item.priority==="P3"

                                                    ? "#FACC15"

                                                    : "#22C55E",

                                                padding:"6px 15px",

                                                borderRadius:"20px",

                                                fontWeight:"bold"

                                            }}

                                        >

                                            {item.priority}

                                        </span>

                                    </td>

                                    <td>

                                        {item.assigned_analyst}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            <IncidentDrawer

                incident={selectedIncident}

                onClose={()=>setSelectedIncident(null)}

            />

        </>

    );

}

export default IncidentTable;