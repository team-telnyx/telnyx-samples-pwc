# Telnyx WebSocket Echo Server (L16)

A Flask-based WebSocket server that echoes audio streams back to Telnyx using bidirectional RTP streaming with L16 codec.

## Overview

This application demonstrates real-time audio processing with Telnyx's media streaming API. When a call comes in, it establishes a WebSocket connection and echoes the incoming audio back to the caller using uncompressed L16 audio at 16kHz sampling rate.

## Features

- **Bidirectional Audio Streaming**: Uses Telnyx's RTP bidirectional mode
- **L16 Codec**: Uncompressed linear PCM audio for maximum quality
- **16kHz Sampling Rate**: Standard telephony quality
- **Real-time Echo**: Immediately returns received audio packets back to the caller
- **Health Check Endpoint**: Simple status endpoint at `/`

## Requirements

- Python 3.7+
- Flask
- Flask-Sock

## Installation

```bash
pip install flask flask-sock
```

## Usage

1. Start the server:
```bash
python websocket_echo_l16.py
```

The server will start on port 8000 by default (configurable via `PORT` environment variable).

2. Configure your Telnyx application to send webhooks to:
   - Webhook URL: `https://your-domain.com/webhook`

3. The server will automatically handle incoming calls and establish a media stream.

## Endpoints

### `GET /`
Health check endpoint that returns server status.

**Response:**
```json
{
  "message": "Telnyx Media Stream Echo Server is running!"
}
```

### `POST /webhook`
Receives incoming call webhooks from Telnyx and responds with TeXML to establish a media stream.

**Returns:** TeXML response that establishes a bidirectional WebSocket connection.

### `WS /media-stream`
WebSocket endpoint that receives and echoes media packets.

**Events:**
- `start`: Stream initialization
- `media`: Audio packet (echoed back immediately)
- `stop`: Stream termination

## How It Works

1. Telnyx sends an incoming call webhook to `/webhook`
2. Server responds with TeXML that establishes a WebSocket connection to `/media-stream`
3. WebSocket connection is established with these parameters:
   - Mode: `bidirectionalMode="rtp"`
   - Codec: `L16` (16-bit linear PCM)
   - Sampling Rate: `16000` Hz
4. Server receives `media` events containing base64-encoded RTP payloads
5. Server immediately sends the same payload back, creating an echo effect
6. Connection closes when the call ends

## Environment Variables

- `PORT`: Server port (default: 8000)

## Production Deployment

For production use:
- Use a production WSGI server (e.g., Gunicorn with gevent workers)
- Deploy behind a reverse proxy (e.g., nginx)
- Use SSL/TLS (required for WebSocket connections from Telnyx)
- Consider implementing error handling and logging

## License

This is a sample application provided for demonstration purposes.
