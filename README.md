# Telnyx Sample Applications

A collection of sample applications demonstrating how to integrate with various Telnyx APIs. These applications are designed to help developers understand and implement Telnyx services including Voice API, TeXML, WebRTC, and WebSocket media streaming.

## 📋 Repository Contents

This repository contains four distinct sample applications:

### 1. [WebSocket Echo](WebSocket%20Echo/)
**Language:** Python (Flask)
**APIs:** WebSocket Media Streaming

A WebSocket server that demonstrates bidirectional RTP audio streaming with Telnyx. When a call comes in, it echoes the incoming audio back to the caller using uncompressed L16 codec at 16kHz sampling rate.

**Key Features:**
- Real-time audio echo using WebSocket connections
- L16 codec (uncompressed linear PCM audio)
- Bidirectional RTP streaming
- TeXML integration for call setup

**Use Cases:**
- Understanding Telnyx media streaming fundamentals
- Testing audio quality and latency
- Building real-time audio processing applications

---

### 2. [TeXML AMD](TeXML_AMD/)
**Language:** Node.js (Express)
**APIs:** TeXML API, Premium Answering Machine Detection

An outbound dialer that uses Telnyx's premium answering machine detection (AMD) to automatically identify whether a human or voicemail answered the call, then plays appropriate messages.

**Key Features:**
- Premium AMD with high accuracy detection
- Smart message routing (different messages for humans vs. voicemail)
- TeXML-based call scripting
- Status callbacks for tracking

**Use Cases:**
- Outbound sales campaigns
- Appointment reminders
- Survey systems
- Automated customer notifications

---

### 3. [Express PBX (Voice API)](express-pbx/VoiceAPI/)
**Language:** Node.js (Express)
**APIs:** Voice API

A complete PBX (Private Branch Exchange) implementation using Telnyx Voice API with MVC architecture. Supports extension-to-extension calling, ring groups, voicemail, and PSTN routing.

**Key Features:**
- Extension-to-extension dialing (internal SIP calls)
- Ring groups with multiple strategies (simultaneous/sequential)
- Voicemail recording and playback
- PSTN outbound calling
- DTMF (button press) handling
- Call state management
- Webhook signature verification

**Use Cases:**
- Building business phone systems
- Understanding Voice API call control
- Implementing call routing logic
- Creating custom PBX features

---

### 4. [WebRTC Contact Center](SE-webrtc-contact_center/)
**Language:** JavaScript (React + Node.js)
**APIs:** WebRTC API, Voice API

A full-featured contact center application with both client and server components. Features include agent login, call handling, conferencing, call queuing, and real-time messaging using WebRTC.

**Key Features:**
- WebRTC-based softphone interface
- Call bridging and transfers (warm and cold)
- Conference calling
- Call queuing system
- Real-time agent status
- User management
- Socket.io for real-time updates

**Use Cases:**
- Building contact center solutions
- Implementing browser-based calling
- Creating agent dashboards
- Understanding WebRTC integration with Telnyx

---

## 🚀 Getting Started

Each application has its own README with detailed setup instructions. Generally, you'll need:

1. **Telnyx Account**: Sign up at [telnyx.com](https://telnyx.com)
2. **API Credentials**: Obtain your API key and relevant connection IDs
3. **Phone Number**: Purchase a Telnyx phone number for testing
4. **Webhook URL**: Use ngrok, localtunnel, or deploy to a server for webhook callbacks

### Quick Start

1. Navigate to the sample application directory:
```bash
cd <application-directory>
```

2. Install dependencies:
```bash
npm install  # For Node.js apps
pip install -r requirements.txt  # For Python apps
```

3. Configure environment variables (usually in `.env` file):
```bash
TELNYX_API_KEY=your_api_key
TELNYX_CONNECTION_ID=your_connection_id
# ... other variables as needed
```

4. Run the application:
```bash
npm start  # For Node.js apps
python app.py  # For Python apps
```

5. Expose your local server (if testing webhooks):
```bash
ngrok http 3000
```

6. Configure your Telnyx application/connection to point to your webhook URL

---

## 📖 Documentation

For comprehensive documentation on Telnyx APIs, visit:
- [Telnyx Voice API](https://developers.telnyx.com/docs/v2/voice)
- [Telnyx TeXML](https://developers.telnyx.com/docs/v2/call-control/texml)
- [Telnyx WebRTC](https://developers.telnyx.com/docs/v2/webrtc)
- [Telnyx Media Streams](https://developers.telnyx.com/docs/v2/call-control/stream)

---

## 🛠️ Technology Stack

- **Backend**: Node.js (Express), Python (Flask)
- **Frontend**: React (for WebRTC Contact Center)
- **APIs**: Telnyx Voice API, TeXML, WebRTC, WebSocket Streaming
- **Real-time**: Socket.io, WebSockets
- **Database**: Sequelize (for Contact Center)

---

## 💡 Support

For issues or questions:
- Check individual application READMEs for specific guidance
- Review [Telnyx Developer Documentation](https://developers.telnyx.com)
- Contact [Telnyx Support](https://telnyx.com/support)
- Open an issue in this repository

---

## 📄 License

These sample applications are provided for demonstration and educational purposes. Check individual application directories for specific license information.

---

## 🤝 Contributing

These samples are maintained as reference implementations. For improvements or bug fixes, please open an issue or pull request.
