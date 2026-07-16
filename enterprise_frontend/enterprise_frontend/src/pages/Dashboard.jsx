import KPICards from "../components/dashboard/KPICards";
import SecurityScore from "../components/dashboard/SecurityScore";
import SystemHealth from "../components/dashboard/SystemHealth";
import NotificationPanel from "../components/dashboard/NotificationPanel";
import SOCClock from "../components/dashboard/SOCClock";
import ThreatSeverity from "../components/dashboard/ThreatSeverity";
import ThreatTrend from "../components/dashboard/ThreatTrend";
import GlobalAttackMap from "../components/dashboard/GlobalAttackMap";
import ThreatFeed from "../components/dashboard/ThreatFeed";
import AICopilot from "../components/dashboard/AICopilot";
import LiveIncidentTable from "../components/dashboard/LiveIncidentTable";
import AnalystLeaderboard from "../components/dashboard/AnalystLeaderboard";
import ExecutiveKPIs from "../components/dashboard/ExecutiveKPIs";
import ExecutiveSummary from "../components/dashboard/ExecutiveSummary";
import AttackCenter from "../components/dashboard/AttackCenter";
import RecentAttacks from "../components/dashboard/RecentAttacks";

function Dashboard() {

    return (

        <div>

            <h1
                style={{
                    color: "white",
                    marginBottom: "8px"
                }}
            >
                Enterprise AI Security Operations Center
            </h1>

            <p
                style={{
                    color: "#94A3B8",
                    fontSize: "18px",
                    marginBottom: "35px"
                }}
            >
                AI Powered Threat Detection Dashboard
            </p>

            {/* Welcome */}

            <div
                style={{
                    background: "#1E293B",
                    border: "1px solid #334155",
                    borderRadius: "20px",
                    padding: "25px",
                    color: "white",
                    marginBottom: "35px"
                }}
            >
                <h2>Welcome Back Security Team</h2>

                <p>
                    Live Enterprise Cybersecurity Monitoring Platform
                </p>

            </div>

            {/* SOC Metrics */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: "20px",
                    marginBottom: "35px"
                }}
            >

                <MetricCard title="Mean Detection Time" value="2.4 min"/>

                <MetricCard title="Mean Response Time" value="6.8 min"/>

                <MetricCard title="Threat Accuracy" value="98.4%"/>

                <MetricCard title="SOC Health" value="Healthy"/>

            </div>

            <SOCClock/>

            <div style={{marginTop:"30px"}}>

                <KPICards/>

            </div>

            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr 1fr",
                    gap:"25px",
                    marginTop:"30px"
                }}
            >

                <SecurityScore/>

                <ThreatSeverity/>

                <SystemHealth/>

            </div>

            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"2fr 1fr",
                    gap:"25px",
                    marginTop:"30px"
                }}
            >

                <GlobalAttackMap/>

                <div
                    style={{
                        display:"flex",
                        flexDirection:"column",
                        gap:"25px"
                    }}
                >

                    <ThreatFeed/>

                    <AICopilot/>

                </div>

            </div>

            <div
                style={{
                    marginTop:"30px"
                }}
            >

                <LiveIncidentTable/>

            </div>

            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"2fr 1fr",
                    gap:"25px",
                    marginTop:"30px"
                }}
            >

                <ThreatTrend/>

                <NotificationPanel/>

            </div>

            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr",
                    gap:"25px",
                    marginTop:"30px"
                }}
            >

                <ExecutiveKPIs/>

                <ExecutiveSummary/>

            </div>

            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr",
                    gap:"25px",
                    marginTop:"30px"
                }}
            >

                <AnalystLeaderboard/>

                <AttackCenter/>

            </div>

            <div
                style={{
                    marginTop:"30px"
                }}
            >

                <RecentAttacks/>

            </div>

        </div>

    );

}

function MetricCard({title,value}){

    return(

        <div
            style={{
                background:"#1E293B",
                padding:"20px",
                borderRadius:"15px",
                color:"white"
            }}
        >

            <div>{title}</div>

            <h2>{value}</h2>

        </div>

    );

}

export default Dashboard;