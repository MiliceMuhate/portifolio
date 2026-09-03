import threading

import firebase_admin
from firebase_admin import credentials

from app.config import settings

_app = None
_lock = threading.Lock()


def get_firebase_app():
    global _app
    # get_current_uid roda numa threadpool (uma por pedido); sem o lock,
    # vários pedidos em simultâneo (ex: a app a abrir e a disparar 5
    # chamadas de uma vez) podiam todos ver `_app is None` e tentar
    # inicializar o Firebase ao mesmo tempo, e o SDK rejeita a segunda
    # inicialização com ValueError.
    if _app is None:
        with _lock:
            if _app is None:
                cred = credentials.Certificate(settings.firebase_credentials_path)
                _app = firebase_admin.initialize_app(cred)
    return _app
