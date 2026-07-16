def get_threat_score(threat):

    scores = {
        "SQL Injection": 95,
        "Brute Force": 80,
        "Port Scan": 50
    }

    return scores.get(threat, 20)