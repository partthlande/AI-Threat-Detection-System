function ThreatSeverity() {

    return (

        <div
            style={{
                background:"#1E293B",
                border:"1px solid #334155",
                borderRadius:"20px",
                padding:"30px",
                color:"white",
                textAlign:"center"
            }}
        >

            <h2>

                🚨 Threat Severity

            </h2>

            <div
                style={{
                    fontSize:"70px",
                    marginTop:"20px"
                }}
            >

                🔴

            </div>

            <h1
                style={{
                    color:"#EF4444"
                }}
            >

                CRITICAL

            </h1>

            <p
                style={{
                    color:"#94A3B8"
                }}
            >

                High Risk Environment

            </p>

        </div>

    );

}

export default ThreatSeverity;