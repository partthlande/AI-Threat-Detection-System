THREAT_INTELLIGENCE = {

    "SQL Injection": {
        "category": "Web Attack",
        "severity": "Critical",
        "mitre": "T1190",
        "response": "Block attacker IP and inspect database logs"
    },

    "Brute Force": {
        "category": "Credential Attack",
        "severity": "High",
        "mitre": "T1110",
        "response": "Enable MFA and investigate login activity"
    },

    "Phishing": {
        "category": "Social Engineering",
        "severity": "High",
        "mitre": "T1566",
        "response": "Block sender and alert users"
    },

    "Malware": {
        "category": "Malicious Software",
        "severity": "Critical",
        "mitre": "T1204",
        "response": "Isolate infected host"
    }
}