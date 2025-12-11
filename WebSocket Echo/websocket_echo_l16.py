import os
import json
from flask import Flask, request, Response
from flask_sock import Sock

app = Flask(__name__)
sock = Sock(app)

# Root health check
@app.route("/", methods=["GET"])
def root():
    return {"message": "Telnyx Media Stream Echo Server is running!"}, 200

# TeXML answer that requests bidirectional RTP streaming
@app.route("/webhook", methods=["GET", "POST"])
def inbound_call():
    host = request.headers.get("host")
    texml = f"""<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Connect>
    <Stream
      url="wss://{host}/media-stream"
      bidirectionalMode="rtp"
      bidirectionalCodec="L16"
      bidirectionalSamplingRate="16000"
    />
  </Connect>
</Response>"""
    return Response(texml, content_type="text/xml")

# WebSocket endpoint that echoes incoming media back to Telnyx
@sock.route("/media-stream")
def media_stream(ws):
    print("🟢 WebSocket connection opened")
    try:
        while True:
            msg = ws.receive()
            if msg is None:    # client closed
                break

            data = json.loads(msg)
            event = data.get("event")

            if event == "start":
                print("▶️  Incoming stream started:", data)
            elif event == "media":
                # Echo the RTP payload right back
                ws.send(json.dumps({
                    "event": "media",
                    "media": {"payload": data["media"]["payload"]}
                }))
            elif event == "stop":
                print("⏹️  Incoming stream stopped")
                break
            else:
                print(f"ℹ️  Other event: {event}", data)
    except Exception as e:
        print("⚠️  WebSocket error:", e)
    finally:
        print("🔴 WebSocket connection closed")
        ws.close()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    print(f"Starting server on 0.0.0.0:{port}")
    # Plain Flask/Werkzeug server with Flask-Sock handling WebSockets
    app.run(host="0.0.0.0", port=port)