from registry import handlers

lazy import plugin


def dispatch(kind: str, value: str) -> str:
    return handlers[kind](value)
