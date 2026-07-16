def generate_alert(prediction, score):

    if score >= 80:

        return {
            "alert": True,
            "message": f"🚨 HIGH RISK THREAT DETECTED: {prediction}",
            "score": score
        }

    elif score >= 50:

        return {
            "alert": True,
            "message": f"⚠️ MEDIUM RISK THREAT DETECTED: {prediction}",
            "score": score
        }

    return {
        "alert": False,
        "message": "No alert required",
        "score": score
    }