import re

def extract_iocs(text: str):
    if not text:
        return []

    iocs = []

    # IPv4
    ip_pattern = r"\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b"

    # URLs
    url_pattern = r"https?://[^\s]+"

    # Domains
    domain_pattern = r"\b(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\b"

    # Emails
    email_pattern = r"\b[\w\.-]+@[\w\.-]+\.\w+\b"

    # MD5
    md5_pattern = r"\b[a-fA-F0-9]{32}\b"

    # SHA1
    sha1_pattern = r"\b[a-fA-F0-9]{40}\b"

    # SHA256
    sha256_pattern = r"\b[a-fA-F0-9]{64}\b"

    patterns = [
        ("IP Address", ip_pattern),
        ("URL", url_pattern),
        ("Domain", domain_pattern),
        ("Email", email_pattern),
        ("MD5", md5_pattern),
        ("SHA1", sha1_pattern),
        ("SHA256", sha256_pattern),
    ]

    for ioc_type, pattern in patterns:
        matches = re.findall(pattern, text)

        for value in matches:
            iocs.append({
                "ioc_type": ioc_type,
                "ioc_value": value
            })

    return iocs