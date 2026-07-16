function Navbar() {

    return (

        <div

            style={{

                height: "80px",

                background: "#1E293B",

                borderBottom: "1px solid #334155",

                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                padding: "0px 35px"

            }}

        >

            <div>

                <h2

                    style={{

                        color: "white",

                        margin: 0

                    }}

                >

                    Enterprise AI SOC 6.0

                </h2>

                <small

                    style={{

                        color: "#94A3B8"

                    }}

                >

                    AI Powered Security Operations Center

                </small>

            </div>

            <div

                style={{

                    display: "flex",

                    alignItems: "center",

                    gap: "25px",

                    color: "white"

                }}

            >

                <div>

                    🔴 Critical

                </div>

                <div>

                    👤 Administrator

                </div>

            </div>

        </div>

    );

}

export default Navbar;