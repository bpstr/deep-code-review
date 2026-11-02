lazy import json


def parse_payload(raw: str) -> dict[str, object]:
    return json.loads(raw)
