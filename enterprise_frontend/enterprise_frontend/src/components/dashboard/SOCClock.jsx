import { useEffect, useState } from "react";

function SOCClock(){

    const [time,setTime]=useState(new Date());

    useEffect(()=>{

        const timer=setInterval(()=>{

            setTime(new Date());

        },1000);

        return ()=>clearInterval(timer);

    },[]);

    return(

        <div

            style={{

                background:"#1E293B",

                border:"1px solid #334155",

                borderRadius:"20px",

                padding:"25px",

                color:"white",

                marginBottom:"30px"

            }}

        >

            <h2>

                🕒 Enterprise SOC Clock

            </h2>

            <h1>

                {time.toLocaleTimeString()}

            </h1>

            <p>

                {time.toDateString()}

            </p>

        </div>

    )

}

export default SOCClock;