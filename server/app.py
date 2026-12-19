from http.server import HTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path

HOST = "127.0.0.1"
PORT = 8000
WEB_DIR = Path(__file__).resolve().parent.parent / "web"


def main():
    handler = partial(SimpleHTTPRequestHandler, directory=str(WEB_DIR))
    server = HTTPServer((HOST, PORT), handler)
    print(f"Undrawer serving {WEB_DIR} on http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping.")
        server.server_close()


if __name__ == "__main__":
    main()