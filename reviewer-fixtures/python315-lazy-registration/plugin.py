from registry import handlers

handlers["invoice"] = lambda value: f"ok:{value}"
