function KPIPanel({ title, value, icon, color }) {

    return (

        <div

            style={{

                background: "#1E293B",

                border: "1px solid #334155",

                borderRadius: "20px",

                padding: "25px",

                minHeight: "170px",

                color: "white",

                display: "flex",

                flexDirection: "column",

                justifyContent: "space-between",

                cursor: "pointer",

                transition: "0.35s",

                boxShadow: "0px 10px 30px rgba(0,0,0,0.30)"

            }}

            onMouseEnter={(e)=>{

                e.currentTarget.style.transform="translateY(-8px)";

                e.currentTarget.style.boxShadow=`0px 0px 25px ${color}`;

            }}

            onMouseLeave={(e)=>{

                e.currentTarget.style.transform="translateY(0px)";

                e.currentTarget.style.boxShadow="0px 10px 30px rgba(0,0,0,0.30)";

            }}

        >

            <div

                style={{

                    fontSize:"42px"

                }}

            >

                {icon}

            </div>

            <div>

                <div

                    style={{

                        color:"#94A3B8",

                        fontSize:"15px"

                    }}

                >

                    {title}

                </div>

                <h1

                    style={{

                        margin:"10px 0px 0px",

                        fontSize:"42px"

                    }}

                >

                    {value ?? 0}

                </h1>

            </div>

        </div>

    );

}

export default KPIPanel;