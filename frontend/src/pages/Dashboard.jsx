import IncidentTable from "../components/IncidentTable";
import KPICards from "../components/KPICards";
import RiskDistribution from "../components/RiskDistribution";
import ThreatAnalytics from "../components/ThreatAnalytics";
import NotificationPanel from "../components/NotificationPanel";

function Dashboard() {

    return (

        <div
            style={{
                padding: "30px",
                background: "#F1F5F9",
                minHeight: "100vh"
            }}
        >

            <h1>Enterprise AI SOC 5.0</h1>

            <NotificationPanel />

            <KPICards />

            <IncidentTable />

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >

                <RiskDistribution />

                <ThreatAnalytics />

            </div>

        </div>

    );

}

export default Dashboard;