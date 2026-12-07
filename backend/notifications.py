import os
import smtplib
import urllib.parse
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import requests
from database import now_iso


def clean_phone(phone: str) -> str:
    digits = "".join(ch for ch in (phone or "") if ch.isdigit())
    if digits.startswith("00"):
        digits = digits[2:]
    if len(digits) == 8:
        digits = "216" + digits
    return digits or "21622000000"


def build_whatsapp_link(phone: str, text: str) -> str:
    num = clean_phone(phone)
    return f"https://wa.me/{num}?text={urllib.parse.quote(text)}"


def send_real_email_if_configured(to_email: str, subject: str, html_body: str, plain_body: str) -> str:
    """
    Sends a real email via SMTP (e.g., Gmail App Password, Brevo, Resend SMTP)
    if SMTP_HOST, SMTP_USER, SMTP_PASS are set in environment variables.
    Otherwise falls back cleanly to 'simulated_inbox' so testing never crashes!
    """
    host = os.environ.get("SMTP_HOST", "").strip()
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ.get("SMTP_USER", "").strip()
    pwd = os.environ.get("SMTP_PASS", "").strip()
    sender = os.environ.get("SMTP_FROM", user).strip() or "no-reply@dimaenergy.tn"

    if not (host and user and pwd):
        return "simulated_inbox"

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = f"DimaEnergy Sfax <{sender}>"
        msg["To"] = to_email
        msg.attach(MIMEText(plain_body, "plain", "utf-8"))
        msg.attach(MIMEText(html_body, "html", "utf-8"))

        with smtplib.SMTP(host, port, timeout=10) as server:
            server.starttls()
            server.login(user, pwd)
            server.sendmail(sender, [to_email], msg.as_string())
        return "sent_smtp"
    except Exception as exc:
        print(f"[SMTP Warning] Fallback to simulated inbox: {exc}")
        return "simulated_inbox"


def send_real_whatsapp_if_configured(phone: str, text: str) -> str:
    """
    Optional automated WhatsApp push via CallMeBot (free personal test API) or Twilio
    if configured in environment variables; always returns a working wa.me link too.
    """
    callmebot_key = os.environ.get("CALLMEBOT_APIKEY", "").strip()
    callmebot_phone = os.environ.get("CALLMEBOT_PHONE", "").strip()
    if callmebot_key and callmebot_phone:
        try:
            url = (
                "https://api.callmebot.com/whatsapp.php"
                f"?phone={urllib.parse.quote(callmebot_phone)}"
                f"&text={urllib.parse.quote(text)}"
                f"&apikey={urllib.parse.quote(callmebot_key)}"
            )
            r = requests.get(url, timeout=8)
            if r.status_code == 200:
                return "sent_whatsapp_api"
        except Exception as exc:
            print(f"[WhatsApp API Warning]: {exc}")
    return "ready_whatsapp"


def dispatch_multichannel(conn, user_row, subject: str, text_body: str, html_body: str = None, action_url: str = None):
    """
    Dispatches BOTH Email and WhatsApp notifications, logs both in SQLite `notifications`,
    and returns delivery details + clickable wa.me link for immediate real-world testing.
    """
    email_to = user_row["email"]
    phone_to = user_row["phone_whatsapp"]
    full_text = text_body + (f"\n\nAction directe : {action_url}" if action_url else "")
    full_html = html_body or (
        f"<div style='font-family:Segoe UI,Arial,sans-serif;max-width:560px;padding:18px;border:1px solid #cbd5e1;border-radius:12px;'>"
        f"<h2 style='color:#0d9488;margin-top:0;'>⚡ DimaEnergy Sfax</h2>"
        f"<p style='white-space:pre-line;color:#0f172a;font-size:14px;'>{text_body}</p>"
        + (f"<p style='margin-top:18px;'><a href='{action_url}' style='background:#0d9488;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700;'>✓ Approuver / Voir l'action</a></p>" if action_url else "")
        + "</div>"
    )

    email_status = send_real_email_if_configured(email_to, subject, full_html, full_text)
    wa_status = send_real_whatsapp_if_configured(phone_to, full_text)
    wa_link = build_whatsapp_link(phone_to, full_text)
    ts = now_iso()

    conn.execute(
        """INSERT INTO notifications
           (user_id, channel, recipient, subject, body, action_url, wa_link, delivery_status, created_at)
           VALUES (?, 'email', ?, ?, ?, ?, NULL, ?, ?)""",
        (user_row["id"], email_to, subject, full_text, action_url, email_status, ts)
    )
    conn.execute(
        """INSERT INTO notifications
           (user_id, channel, recipient, subject, body, action_url, wa_link, delivery_status, created_at)
           VALUES (?, 'whatsapp', ?, ?, ?, ?, ?, ?, ?)""",
        (user_row["id"], phone_to, subject, full_text, action_url, wa_link, wa_status, ts)
    )

    return {
        "email_status": email_status,
        "whatsapp_status": wa_status,
        "wa_link": wa_link,
        "action_url": action_url
    }
