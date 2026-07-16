function AttackCenter(){

    return(

        <div

            style={{

                background:"#1E293B",

                borderRadius:"20px",

                padding:"30px",

                border:"1px solid #334155",

                marginTop:"35px",

                color:"white"

            }}

        >

            <h2>

                🌍 Global Cyber Attack Center

            </h2>

            <br/>

            <div

                style={{

                    height:"420px",

                    background:"#0F172A",

                    borderRadius:"15px",

                    display:"flex",

                    justifyContent:"center",

                    alignItems:"center",

                    fontSize:"32px",

                    color:"#64748B"

                }}

            >

                <div

style={{

display:"grid",

gridTemplateColumns:"repeat(4,1fr)",

gap:"20px",

width:"100%"

}}

>

<div>

<h3>🌎 Active Countries</h3>

<h1>42</h1>

</div>

<div>

<h3>⚡ Live Attacks</h3>

<h1>184</h1>

</div>

<div>

<h3>🛡️ Blocked</h3>

<h1>161</h1>

</div>

<div>

<h3>🚨 Critical</h3>

<h1>23</h1>

</div>

</div>

            </div>

        </div>

    )

}

export default AttackCenter;