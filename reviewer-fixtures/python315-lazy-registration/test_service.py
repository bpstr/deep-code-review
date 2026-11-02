from service import dispatch


def test_invoice_plugin_is_registered() -> None:
    assert dispatch("invoice", "42") == "ok:42"
