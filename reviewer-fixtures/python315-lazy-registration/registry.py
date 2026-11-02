from collections.abc import Callable

handlers: dict[str, Callable[[str], str]] = {}
