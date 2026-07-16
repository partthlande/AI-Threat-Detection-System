import smtplib

sender_email = "carc5681@gmail.com"

app_password = "josdvcotxyjarfkq"

receiver_email = "parthlande11@gmail.com"

try:

    server = smtplib.SMTP(
        "smtp.gmail.com",
        587
    )

    server.starttls()

    server.login(
        sender_email,
        app_password
    )

    subject = "Test Email"

    body = """
Hello Parth,

This is a test email from your
AI Cybersecurity Threat Detection System.

Email functionality is working.
"""

    message = f"Subject: {subject}\n\n{body}"

    server.sendmail(
        sender_email,
        receiver_email,
        message
    )

    server.quit()

    print("SUCCESS")

except Exception as e:

    print("FAILED")
    print(e)