function NotificationPanel() {

    const events = [

        "🚨 Critical Malware Detected",

        "🎫 Security Ticket Created",

        "🧠 AI Recommendation Generated",

        "📡 Threat Intelligence Updated",

        "📄 Executive Report Generated"

    ];

    return (

        <div

            style={{

                marginTop: "35px",

                background: "#1E293B",

                border: "1px solid #334155",

                borderRadius: "20px",

                padding: "25px",

                color: "white"

            }}

        >

            <h2>

                🚨 LIVE SECURITY EVENTS

            </h2>

            <br/>

            {

                events.map((event,index)=>(

                    <div

                        key={index}

                        style={{

                            padding:"12px",

                            borderBottom:"1px solid #334155"

                        }}

                    >

                        <b>

                            {new Date().toLocaleTimeString()}

                        </b>

                        {"  "}

                        {event}

                    </div>

                ))

            }

        </div>

    )

}

export default NotificationPanel;