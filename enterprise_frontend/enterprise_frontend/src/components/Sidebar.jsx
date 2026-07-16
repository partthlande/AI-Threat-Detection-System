import {
    Home,
    ShieldAlert,
    Database,
    FileText,
    Activity,
    Users,
    Settings
} from "lucide-react";

function Sidebar() {

    const menu = [

        { icon: <Home size={20}/>, title: "Dashboard" },

        { icon: <ShieldAlert size={20}/>, title: "Incidents" },

        { icon: <Database size={20}/>, title: "Threat Intelligence" },

        { icon: <Activity size={20}/>, title: "Analytics" },

        { icon: <FileText size={20}/>, title: "Reports" },

        { icon: <Users size={20}/>, title: "Analysts" },

        { icon: <Settings size={20}/>, title: "Settings" }

    ];

    return (

        <div
            style={{
                width: "260px",
                background: "#111827",
                color: "white",
                padding: "25px",
                borderRight: "1px solid #334155"
            }}
        >

            <h2 style={{marginBottom:"40px"}}>

                Enterprise AI SOC

            </h2>

            {

                menu.map((item,index)=>(

                    <div

                        key={index}

                        style={{

                            display:"flex",

                            alignItems:"center",

                            gap:"15px",

                            padding:"14px",

                            marginBottom:"12px",

                            borderRadius:"12px",

                            cursor:"pointer"

                        }}

                    >

                        {item.icon}

                        {item.title}

                    </div>

                ))

            }

        </div>

    );

}

export default Sidebar;