

import re


def extract_topics(text: str):
    if not text or not text.strip():
        return []

    topics = []
    seen = set()

    heading_patterns = [
        r"^\s*(?:chapter|unit|module)\s+[\wIVXLCDM.-]+\s*[:.\-–]?\s*(.+)$",
        r"^\s*\d+(?:\.\d+)*[.)]?\s+([A-Z][^\n]{2,80})$",
    ]

    for line in text.splitlines():
        line = line.strip()

        if not line:
            continue

        for pattern in heading_patterns:
            match = re.match(pattern, line, re.IGNORECASE)

            if match:
                topic = match.group(1).strip(" :-–.")
                normalized = topic.casefold()

                if topic and normalized not in seen:
                    topics.append({
                        "name": topic,
                        "status": "not_assessed"
                    })
                    seen.add(normalized)

                break

    return topics

