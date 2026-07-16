import os
import smtplib
from email.mime.text import MIMEText
from dotenv import load_dotenv

# Load .env file
load_dotenv()

EMAIL_ADDRESS = os.getenv("EMAIL_ADDRESS")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")
RECEIVER_EMAIL = os.getenv("RECEIVER_EMAIL")


def send_email_alert(subject, body):

    print("EMAIL FUNCTION STARTED")

    print("EMAIL_ADDRESS =", EMAIL_ADDRESS)
    print("RECEIVER_EMAIL =", RECEIVER_EMAIL)

    message = MIMEText(body)

    message["Subject"] = subject
    message["From"] = EMAIL_ADDRESS
    message["To"] = RECEIVER_EMAIL

    try:

        server = smtplib.SMTP(
            "smtp.gmail.com",
            587
        )

        server.starttls()

        server.login(
            EMAIL_ADDRESS,
            EMAIL_PASSWORD
        )

        server.send_message(message)

        server.quit()

        print("✅ Email sent successfully")

    except Exception as e:

        print(f"❌ Email failed: {e}")