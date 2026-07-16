function IncidentDetails(){

    return(

        <div

            style={{

                background:"#1E293B",

                border:"1px solid #334155",

                borderRadius:"20px",

                padding:"30px",

                color:"white"

            }}

        >

            <h2>

                Incident Details

            </h2>

            <hr style={{margin:"20px 0"}}/>

            <p><b>Prediction :</b> SQL Injection</p>

            <p><b>Risk :</b> Critical</p>

            <p><b>Status :</b> Open</p>

            <p><b>Priority :</b> P1</p>

            <p><b>Assigned Team :</b> SOC Level 3</p>

            <p><b>Assigned Analyst :</b> Senior Analyst</p>

            <p><b>Business Impact :</b> High</p>

            <p><b>Confidence :</b> 98%</p>

        </div>

    );

}

export default IncidentDetails;