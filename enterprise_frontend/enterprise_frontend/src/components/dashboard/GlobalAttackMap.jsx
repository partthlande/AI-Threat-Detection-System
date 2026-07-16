function GlobalAttackMap() {

    const attacks = [

        {
            from: "🇺🇸 USA",
            to: "🇮🇳 India",
            type: "Malware"
        },

        {
            from: "🇷🇺 Russia",
            to: "🇩🇪 Germany",
            type: "DDoS"
        },

        {
            from: "🇨🇳 China",
            to: "🇬🇧 UK",
            type: "Ransomware"
        },

        {
            from: "🇧🇷 Brazil",
            to: "🇦🇺 Australia",
            type: "Phishing"
        },

        {
            from: "🇯🇵 Japan",
            to: "🇺🇸 USA",
            type: "APT Attack"
        }

    ];

    return (

        <div

            style={{

                background:"#1E293B",

                border:"1px solid #334155",

                borderRadius:"20px",

                padding:"25px",

                color:"white",

                height:"100%"

            }}

        >

            <h2>

                🌍 Global Cyber Attack Center

            </h2>

            <br/>

            {

                attacks.map((attack,index)=>(

                    <div

                        key={index}

                        style={{

                            display:"flex",

                            justifyContent:"space-between",

                            padding:"15px",

                            marginBottom:"12px",

                            background:"#0F172A",

                            borderRadius:"12px"

                        }}

                    >

                        <div>

                            <b>

                                {attack.from}

                            </b>

                            {"  ➜  "}

                            <b>

                                {attack.to}

                            </b>

                        </div>

                        <div

                            style={{

                                color:"#EF4444",

                                fontWeight:"bold"

                            }}

                        >

                            {attack.type}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default GlobalAttackMap;