import requests


def send_to_n8n(description, prediction, score):

    webhook_url = "http://localhost:5678/webhook/threat-alert"

    payload = {
        "description": description,
        "prediction": str(prediction),
        "score": int(score)
    }

    headers = {
        "Content-Type": "application/json"
    }

    try:

        print("==================================================")
        print("N8N FUNCTION STARTED")
        print("Webhook URL:", webhook_url)
        print("Payload:", payload)

        response = requests.post(
            webhook_url,
            json=payload,
            headers=headers,
            timeout=10
        )

        print("Status Code:", response.status_code)
        print("Response:", response.text)

        if response.status_code == 200:
            print("N8N REQUEST SUCCESSFUL")
        else:
            print("N8N REQUEST FAILED")

        print("N8N REQUEST COMPLETED")
        print("==================================================")

    except Exception as e:

        print("==================================================")
        print("N8N ERROR")
        print(str(e))
        print("==================================================")