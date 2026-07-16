import streamlit as st
import requests
import pandas as pd

# Page Config
st.set_page_config(
    page_title="AI Cybersecurity Dashboard",
    page_icon="🛡️",
    layout="wide"
)

st.title("🛡️ AI Cybersecurity Threat Dashboard")

try:

    response = requests.get(
        "http://127.0.0.1:8000/threats"
    )

    if response.status_code == 200:

        threats = response.json()

        if len(threats) > 0:

            df = pd.DataFrame(threats)

            st.subheader("Threat Statistics")

            total_threats = len(df)

            high_count = len(
                df[df["severity"] == "high"]
            )

            medium_count = len(
                df[df["severity"] == "medium"]
            )

            low_count = len(
                df[df["severity"] == "low"]
            )

            col1, col2, col3, col4 = st.columns(4)

            col1.metric(
                "Total Threats",
                total_threats
            )

            col2.metric(
                "High Severity",
                high_count
            )

            col3.metric(
                "Medium Severity",
                medium_count
            )

            col4.metric(
                "Low Severity",
                low_count
            )

            st.divider()

            st.subheader("Threat Records")

            st.dataframe(
                df,
                use_container_width=True
            )

            st.divider()

            st.subheader(
                "Threat Severity Distribution"
            )

            severity_counts = (
                df["severity"]
                .value_counts()
            )

            chart_df = pd.DataFrame(
                {
                    "Count": severity_counts
                }
            )

            st.bar_chart(chart_df)

        else:

            st.warning(
                "No threats found in database."
            )

    else:

        st.error(
            "Failed to fetch threat data."
        )

except Exception as e:

    st.error(
        f"Connection Error: {e}"
    )