import { useEffect, useState } from "react";
import API from "../../services/api";

function SecurityScore() {

    const [score, setScore] = useState(0);

    useEffect(() => {

        API.get("/dashboard/summary")

        .then((res)=>{

            const data = res.data;

            let securityScore =

                100

                - (data.critical * 8)

                - (data.high * 4)

                - (data.medium * 2);

            if(securityScore < 0){

                securityScore = 0;

            }

            setScore(securityScore);

        });

    }, []);

    return(

        <div
            style={{
                background:"#1E293B",
                borderRadius:"20px",
                padding:"30px",
                border:"1px solid #334155",
                color:"white"
            }}
        >

            <h2>

                Enterprise Security Score

            </h2>

            <h1
                style={{
                    fontSize:"70px",
                    color:"#10B981"
                }}
            >

                {score}%

            </h1>

        </div>

    );

}

export default SecurityScore;