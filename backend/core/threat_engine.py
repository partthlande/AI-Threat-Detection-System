def detect_threat(threat_type: str):

    threat_type = threat_type.lower()

    if "sql" in threat_type:
        return "SQL Injection", "high"

    elif "xss" in threat_type:
        return "Cross Site Scripting", "high"

    elif "port" in threat_type:
        return "Port Scan", "medium"

    elif "login" in threat_type:
        return "Brute Force Login", "high"

    else:
        return "Unknown Threat", "low"