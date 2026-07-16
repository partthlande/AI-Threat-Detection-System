function HealthCard({ title, status, color }) {

    return (

        <div

            style={{

                background: "#1E293B",

                border: "1px solid #334155",

                borderRadius: "16px",

                padding: "20px",

                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                color: "white"

            }}

        >

            <div>

                <h3
                    style={{
                        margin: 0
                    }}
                >
                    {title}
                </h3>

                <p
                    style={{
                        color: "#94A3B8",
                        marginTop: "6px"
                    }}
                >
                    Running
                </p>

            </div>

            <div

                style={{

                    color: color,

                    fontWeight: "bold",

                    fontSize: "18px"

                }}

            >

                ● {status}

            </div>

        </div>

    );

}

function SystemHealth() {

    return (

        <div

            style={{

                marginTop: "35px"

            }}

        >

            <h2
                style={{
                    color: "white",
                    marginBottom: "20px"
                }}
            >
                🖥 Enterprise System Health
            </h2>

            <div

                style={{

                    display: "grid",

                    gridTemplateColumns: "repeat(3,1fr)",

                    gap: "20px"

                }}

            >

                <HealthCard title="FastAPI" status="🟢 Healthy" color="#10B981"/>

                <HealthCard title="PostgreSQL" status="🟢 Healthy" color="#10B981"/>

                <HealthCard title="AI Engine" status="🔵 Running" color="#06B6D4"/>

                <HealthCard title="Threat Intel" status="🟢 Connected" color="#10B981"/>

                <HealthCard title="Email Service" status="Online" color="#10B981"/>

                <HealthCard title="Scheduler" status="🔵 Running" color="#06B6D4"/>

            </div>

        </div>

    );

}

export default SystemHealth;