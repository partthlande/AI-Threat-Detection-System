import { useEffect, useState } from "react";
import API from "../../services/api";
import KPIPanel from "./KPIPanel";

function KPICards() {

    const [stats, setStats] = useState({

        total_incidents: 0,
        active_incidents: 0,
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
        closed: 0

    });

    useEffect(() => {

        API.get("/dashboard/summary")

            .then((res) => {

                console.log("Dashboard Summary");

                console.log(res.data);

                setStats(res.data);

            })

            .catch((err) => {

                console.log(err);

            });

    }, []);

    return (

        <div

            style={{

                display: "grid",

                gridTemplateColumns: "repeat(4,1fr)",

                gap: "25px"

            }}

        >

            <KPIPanel

                title="Total Incidents"

                value={stats.total_incidents}

                icon="🛡️"

                color="#3B82F6"

            />

            <KPIPanel

                title="Active"

                value={stats.active_incidents}

                icon="📂"

                color="#10B981"

            />

            <KPIPanel

                title="Critical"

                value={stats.critical}

                icon="🚨"

                color="#EF4444"

            />

            <KPIPanel

                title="High"

                value={stats.high}

                icon="⚠️"

                color="#F97316"

            />

            <KPIPanel

                title="Medium"

                value={stats.medium}

                icon="🟡"

                color="#EAB308"

            />

            <KPIPanel

                title="Low"

                value={stats.low}

                icon="🟢"

                color="#22C55E"

            />

            <KPIPanel

                title="Closed"

                value={stats.closed}

                icon="✅"

                color="#8B5CF6"

            />

            <KPIPanel

                title="Security Score"

                value={`${Math.max(
                    100 -
                    (stats.critical * 8) -
                    (stats.high * 4) -
                    (stats.medium * 2),
                    0
                )}%`}

                icon="🛡"

                color="#06B6D4"

            />

        </div>

    );

}

export default KPICards;