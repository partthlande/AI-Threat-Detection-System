function ThreatFeed() {

    const threats = [

        {
            title: "Emotet Malware",
            severity: "Critical",
            color: "#EF4444"
        },

        {
            title: "APT 29 Activity",
            severity: "High",
            color: "#F59E0B"
        },

        {
            title: "Credential Stuffing",
            severity: "Medium",
            color: "#06B6D4"
        },

        {
            title: "Botnet Traffic",
            severity: "Critical",
            color: "#EF4444"
        },

        {
            title: "Phishing Campaign",
            severity: "Low",
            color: "#10B981"
        }

    ];

    return (

        <div

            style={{

                background:"#1E293B",

                borderRadius:"20px",

                padding:"25px",

                border:"1px solid #334155",

                color:"white"

            }}

        >

            <h2>

                📡 Enterprise Threat Feed

            </h2>

            <br/>

            {

                threats.map((item,index)=>(

                    <div

                        key={index}

                        style={{

                            display:"flex",

                            justifyContent:"space-between",

                            alignItems:"center",

                            padding:"15px",

                            marginBottom:"12px",

                            background:"#0F172A",

                            borderRadius:"12px"

                        }}

                    >

                        <div>

                            <b>

                                {item.title}

                            </b>

                        </div>

                        <div

                            style={{

                                background:item.color,

                                padding:"6px 15px",

                                borderRadius:"20px",

                                fontWeight:"bold"

                            }}

                        >

                            {item.severity}

                        </div>

                    </div>

                ))

            }

        </div>

    )

}

export default ThreatFeed;