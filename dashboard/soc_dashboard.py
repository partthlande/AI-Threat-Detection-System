import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from datetime import datetime

# ---------------------------------------------------
# PAGE CONFIGURATION
# ---------------------------------------------------

st.set_page_config(
    page_title="Enterprise AI SOC",
    page_icon="🛡",
    layout="wide"
)

# ---------------------------------------------------
# CSS
# ---------------------------------------------------

st.markdown("""

<style>

html,
body,
[class*="css"]{

background:#050816;

color:white;

}

.block-container{

padding-top:1rem;

padding-left:2rem;

padding-right:2rem;

}

.metric-card{

background:#111827;

padding:20px;

border-radius:15px;

border:1px solid cyan;

box-shadow:0px 0px 15px rgba(0,255,255,.15);

}

div[data-testid="metric-container"]{

background:#111827;

border-radius:15px;

padding:20px;

border:1px solid cyan;

}

.sidebar .sidebar-content{

background:#0d1117;

}

h1{

color:#00ffff;

font-weight:bold;

}

h2{

color:#00ffff;

}

h3{

color:#00ffff;

}

</style>

""",unsafe_allow_html=True)

# ---------------------------------------------------
# SIDEBAR
# ---------------------------------------------------

st.sidebar.image(
"https://img.icons8.com/fluency/96/security-shield-green.png",
width=90
)

st.sidebar.title("Enterprise AI SOC")

st.sidebar.markdown("---")

st.sidebar.success("SOC Status : Operational")

st.sidebar.info("Automation : Active")

st.sidebar.success("Threat Intelligence : Connected")

st.sidebar.success("MITRE ATT&CK : Enabled")

st.sidebar.success("AI Copilot : Online")

st.sidebar.success("Ollama : Connected")

st.sidebar.success("PostgreSQL : Connected")

st.sidebar.markdown("---")

st.sidebar.write("Current Time")

st.sidebar.write(datetime.now())

# ---------------------------------------------------
# HEADER
# ---------------------------------------------------

st.markdown("""
# 🛡 Enterprise AI Security Operations Center

### AI Powered Cybersecurity Threat Detection & Response Platform

---
""")

# ---------------------------------------------------
# KPI CARDS
# ---------------------------------------------------

col1,col2,col3,col4=st.columns(4)

with col1:

    st.metric(
        "🚨 Total Incidents",
        "153",
        "+12"
    )

with col2:

    st.metric(
        "🔥 Critical Threats",
        "9",
        "-2"
    )

with col3:

    st.metric(
        "🧠 AI Accuracy",
        "96.8%",
        "+0.8%"
    )

with col4:

    st.metric(
        "⚡ Avg Response",
        "2.8 min",
        "-30 sec"
    )

col5,col6,col7,col8=st.columns(4)

with col5:

    st.metric(
        "🎯 AI Decisions",
        "248",
        "+17"
    )

with col6:

    st.metric(
        "🔎 Threat Hunts",
        "18",
        "+4"
    )

with col7:

    st.metric(
        "👨‍💻 Analysts Online",
        "7",
        "100%"
    )

with col8:

    st.metric(
        "🟢 SOC Health",
        "Operational",
        ""
    )

st.markdown("---")
# =====================================================
# AI RISK CENTER
# =====================================================

st.header("🧠 AI Risk Center")

left,right=st.columns([2,1])

with left:

    st.subheader("Enterprise AI Risk Score")

    risk_score=82

    st.progress(risk_score/100)

    if risk_score>=90:
        st.error(f"Current Enterprise Risk Score : {risk_score}/100")

    elif risk_score>=70:
        st.warning(f"Current Enterprise Risk Score : {risk_score}/100")

    else:
        st.success(f"Current Enterprise Risk Score : {risk_score}/100")

with right:

    st.subheader("SOC Health")

    st.success("Operational")

    st.metric("Automation","98%")

    st.metric("AI Confidence","96.8%")

    st.metric("Detection Accuracy","95.4%")

st.markdown("---")


# =====================================================
# THREAT ANALYTICS
# =====================================================

st.header("📊 Threat Analytics")

chart1,chart2=st.columns(2)

with chart1:

    threat_df=pd.DataFrame({

        "Threat":[
            "SQL Injection",
            "Brute Force",
            "Malware",
            "XSS",
            "DDoS",
            "Phishing",
            "Ransomware"
        ],

        "Count":[
            21,
            18,
            13,
            9,
            12,
            7,
            5
        ]

    })

    fig=px.pie(

        threat_df,

        names="Threat",

        values="Count",

        hole=0.45,

        title="Threat Distribution"

    )

    st.plotly_chart(fig,use_container_width=True)

with chart2:

    severity_df=pd.DataFrame({

        "Severity":[

            "Critical",

            "High",

            "Medium",

            "Low"

        ],

        "Incidents":[

            14,

            26,

            48,

            65

        ]

    })

    fig2=px.bar(

        severity_df,

        x="Severity",

        y="Incidents",

        title="Threat Severity"

    )

    st.plotly_chart(fig2,use_container_width=True)

st.markdown("---")

# =====================================================
# AI DECISION ENGINE
# =====================================================

st.header("🤖 AI Decision Distribution")

decision_df=pd.DataFrame({

    "Decision":[

        "Escalate",

        "Threat Hunt",

        "Monitor",

        "Auto Close"

    ],

    "Count":[

        31,

        18,

        42,

        67

    ]

})

decision_chart=px.bar(

    decision_df,

    x="Decision",

    y="Count",

    color="Decision",

    title="AI Routing Decisions"

)

st.plotly_chart(

    decision_chart,

    use_container_width=True
)

st.markdown("---")

# =====================================================
# INCIDENT TIMELINE
# =====================================================

st.header("📈 Incident Timeline")

timeline_df=pd.DataFrame({

    "Time":[

        "08:00",

        "09:00",

        "10:00",

        "11:00",

        "12:00",

        "13:00",

        "14:00",

        "15:00"

    ],

    "Incidents":[

        3,

        7,

        10,

        15,

        12,

        18,

        21,

        17

    ]

})

timeline=px.line(

    timeline_df,

    x="Time",

    y="Incidents",

    markers=True,

    title="Enterprise Incident Timeline"

)

st.plotly_chart(

    timeline,

    use_container_width=True
)

st.markdown("---")
# ==========================================================
# MITRE ATT&CK COMMAND CENTER
# ==========================================================

st.header("🎯 MITRE ATT&CK Command Center")

mitre_left, mitre_right = st.columns(2)

with mitre_left:

    mitre_df = pd.DataFrame({

        "Tactic":[
            "Initial Access",
            "Execution",
            "Persistence",
            "Privilege Escalation",
            "Defense Evasion",
            "Credential Access",
            "Discovery",
            "Lateral Movement",
            "Collection",
            "Exfiltration"
        ],

        "Count":[
            7,
            15,
            10,
            4,
            11,
            13,
            8,
            5,
            6,
            3
        ]

    })

    mitre_chart = px.bar(

        mitre_df,

        x="Tactic",

        y="Count",

        title="MITRE ATT&CK Distribution"

    )

    st.plotly_chart(

        mitre_chart,

        use_container_width=True

    )

with mitre_right:

    st.subheader("Top ATT&CK Techniques")

    st.dataframe(

        pd.DataFrame({

            "Technique":[

                "T1190",

                "T1110",

                "T1059",

                "T1046",

                "T1003"

            ],

            "Description":[

                "SQL Injection",

                "Brute Force",

                "Command Execution",

                "Network Discovery",

                "Credential Dumping"

            ]

        }),

        use_container_width=True

    )

st.markdown("---")

# ==========================================================
# THREAT HUNTING CENTER
# ==========================================================

st.header("🔎 Threat Hunting Queue")

hunt_df = pd.DataFrame({

    "Threat":[

        "SQL Injection",

        "Brute Force",

        "Malware",

        "PowerShell Attack",

        "Ransomware"

    ],

    "Priority":[

        "Critical",

        "High",

        "High",

        "Medium",

        "Critical"

    ],

    "Target":[

        "Database",

        "Authentication",

        "Endpoints",

        "Windows",

        "Entire Network"

    ],

    "Status":[

        "Running",

        "Queued",

        "Running",

        "Pending",

        "Investigating"

    ]

})

st.dataframe(

    hunt_df,

    use_container_width=True

)

st.markdown("---")

# ==========================================================
# ANALYST PERFORMANCE
# ==========================================================

st.header("👨‍💻 Analyst Performance")

analyst_df = pd.DataFrame({

    "Analyst":[

        "Tier 1",

        "Tier 2",

        "Tier 3",

        "Threat Hunter"

    ],

    "Incidents":[

        45,

        28,

        14,

        11

    ]

})

analyst_chart = px.bar(

    analyst_df,

    x="Analyst",

    y="Incidents",

    title="Analyst Workload"

)

st.plotly_chart(

    analyst_chart,

    use_container_width=True

)

st.markdown("---")
# ==========================================================
# AI EXECUTIVE COMMAND CENTER
# ==========================================================

st.header("🤖 AI Executive Command Center")

left,right = st.columns([2,1])

with left:

    st.subheader("Executive Incident Summary")

    st.info("""

### Incident Summary

• Threat Type : SQL Injection

• Risk Score : 82/100

• AI Decision : Escalate

• Business Impact : High

• MITRE Technique : T1190

• Threat Intelligence Confidence : 96%

• Recommended Team : Tier 3 SOC Analyst

""")

with right:

    st.subheader("AI Recommendation")

    st.success("""

✅ Block Source IP

✅ Enable WAF Rules

✅ Reset Database Credentials

✅ Perform IOC Search

✅ Start Threat Hunting

""")

st.markdown("---")

# ==========================================================
# LIVE INCIDENT FEED
# ==========================================================

st.header("🚨 Live Incident Feed")

incident_feed = pd.DataFrame({

"Time":[

"09:14",

"09:20",

"09:25",

"09:33",

"09:42"

],

"Threat":[

"SQL Injection",

"Brute Force",

"Malware",

"PowerShell",

"DDoS"

],

"Risk":[

95,

88,

84,

73,

91

],

"Decision":[

"Escalate",

"Threat Hunt",

"Monitor",

"Monitor",

"Escalate"

],

"Status":[

"Open",

"Running",

"Monitoring",

"Monitoring",

"Critical"

],

"Assigned":[

"Tier 3",

"Threat Hunter",

"Tier 2",

"Tier 1",

"Tier 3"

]

})

st.dataframe(

incident_feed,

use_container_width=True,

height=250

)

st.markdown("---")

# ==========================================================
# SOC HEALTH MONITOR
# ==========================================================

st.header("🛰 Enterprise SOC Health")

c1,c2,c3,c4 = st.columns(4)

with c1:

    st.success("Threat Detection\n\n🟢 Running")

with c2:

    st.success("AI Copilot\n\n🟢 Connected")

with c3:

    st.success("Threat Intelligence\n\n🟢 Active")

with c4:

    st.success("MITRE Mapping\n\n🟢 Enabled")

st.markdown("---")

# ==========================================================
# THREAT INTELLIGENCE STATUS
# ==========================================================

st.header("🌐 Threat Intelligence")

intel_df = pd.DataFrame({

"Feed":[

"AlienVault OTX",

"AbuseIPDB",

"VirusTotal",

"OpenPhish",

"MITRE ATT&CK"

],

"Status":[

"Connected",

"Connected",

"Connected",

"Connected",

"Connected"

],

"Confidence":[

98,

97,

96,

95,

100

]

})

st.dataframe(

intel_df,

use_container_width=True

)

st.markdown("---")

# ==========================================================
# EXECUTIVE SUMMARY
# ==========================================================

st.header("📋 Executive Summary")

summary1,summary2,summary3 = st.columns(3)

with summary1:

    st.metric(

        "Today's Threats",

        "153"

    )

with summary2:

    st.metric(

        "Critical Alerts",

        "9"

    )

with summary3:

    st.metric(

        "Automation Success",

        "98%"

    )

st.markdown("---")

# ==========================================================
# AI ENGINE STATUS
# ==========================================================

st.header("🧠 AI Engine Status")

engine_df = pd.DataFrame({

"Module":[

"Threat Detection",

"Risk Engine",

"Security Copilot",

"Decision Engine",

"Threat Hunting",

"Monitoring",

"Auto Closure"

],

"Status":[

"Running",

"Running",

"Running",

"Running",

"Running",

"Running",

"Running"

]

})

st.dataframe(

engine_df,

use_container_width=True

)

st.markdown("---")

st.success("Enterprise AI Security Operations Center Operational")