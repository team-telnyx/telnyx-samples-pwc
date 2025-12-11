# Telnyx TeXML Outbound Dialer with Premium AMD

A Node.js application that demonstrates how to build an outbound dialer using Telnyx TeXML API with **premium answering machine detection**. The system automatically detects whether a human or voicemail answers and plays appropriate messages.

## Features

- **Premium AMD**: Uses Telnyx premium answering machine detection for accurate detection
- **Smart Message Routing**: Plays different messages for humans vs voicemail
- **TeXML Integration**: Uses Telnyx TeXML for flexible call scripting
- **Status Callbacks**: Tracks call status and AMD results
- **Easy Configuration**: Environment-based configuration

## How It Works

1. **Dialer initiates calls** using the Telnyx TeXML API endpoint with `MachineDetection: "Enable"` and `DetectionMode: "Premium"`
2. **Telnyx performs AMD** and determines if a human or machine answered
3. **TeXML server receives request** with `AnsweredBy` parameter containing AMD result
4. **Server generates appropriate TeXML** based on the detection result:
   - **Human**: Plays personalized message with call-to-action
   - **Voicemail**: Leaves brief callback message
   - **Fax**: Hangs up immediately
   - **Unknown**: Plays default message

## AMD Detection Results

The `AnsweredBy` parameter can contain:

- `human` - A human answered the call
- `machine_start` - Beginning of machine/voicemail greeting
- `machine_end_beep` - End of machine greeting with beep
- `machine_end_other` - End of machine greeting without beep
- `fax` - Fax machine detected
- `unknown` - Unable to determine

## Prerequisites

- Node.js 14+ installed
- Telnyx account with API key
- Telnyx phone number
- SSL certificates for HTTPS (configured for cpass.telnyx.solutions)
- Server running with publicly accessible HTTPS URL

## Installation

1. Clone or download this project

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your `.env` file:
   ```env
   TELNYX_API_KEY=your_api_key
   TELNYX_ACCOUNT_SID=your_account_sid
   TELNYX_APPLICATION_ID=your_application_id
   TELNYX_PHONE_NUMBER=+1234567890
   TEXML_APP_URL=https://cpass.telnyx.solutions:3000/texml
   PORT=3000
   ```

4. Ensure SSL certificates are present:
   - Certificate: `/etc/letsencrypt/live/telnyx.solutions/fullchain.pem`
   - Private Key: `/etc/letsencrypt/live/telnyx.solutions/privkey.pem`

## Usage

### 1. Start the TeXML Server

```bash
npm start
```

The server will run on HTTPS port 3000 (or your configured PORT) using SSL certificates for `cpass.telnyx.solutions`.

### 2. Configure Phone Numbers to Dial

Edit `dialer.js` and update the `PHONE_NUMBERS_TO_DIAL` array:

```javascript
const PHONE_NUMBERS_TO_DIAL = [
  '+12125551234',
  '+13105555678',
];
```

### 3. Run the Dialer

```bash
npm run dial
```

The dialer will initiate calls to all numbers in the list.

## Project Structure

```
TeXML_AMD/
├── dialer.js          # Outbound dialer script
├── server.js          # Express server handling TeXML requests
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variables template
└── README.md          # This file
```

## Customizing Messages

Edit the `generateTeXMLResponse()` function in `server.js` to customize messages:

```javascript
case 'human':
  message = `
    <Response>
      <Say voice="alice">
        Your custom human message here
      </Say>
      <Hangup/>
    </Response>
  `;
  break;
```

### Available TeXML Voice Options

- `alice` (female)
- `man` (male)
- `woman` (female)
- And more - check Telnyx TeXML documentation

## API Reference

### TeXML Endpoint

**POST** `https://api.telnyx.com/v2/texml/Accounts/:account_sid/Calls`

**Request Body:**
```json
{
  "To": "+13125551234",
  "From": "+13125555678",
  "Url": "https://your-domain.com/texml",
  "MachineDetection": "Enable",
  "DetectionMode": "Premium",
  "StatusCallback": "https://your-domain.com/texml/status",
  "StatusCallbackMethod": "POST"
}
```

**Headers:**
```
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
Accept: application/json
```

## Cost

Premium Answering Machine Detection: $0.005 per call leg

## Resources

- [Telnyx TeXML AMD Documentation](https://developers.telnyx.com/docs/voice/programmable-voice/texml-answering-machine)
- [Initiate TeXML Call API](https://developers.telnyx.com/api/call-scripting/initiate-texml-call)
- [TeXML Response Overview](https://developers.telnyx.com/docs/voice/programmable-voice/texml-translator)

## Troubleshooting

### Calls not being initiated

- Verify your `TELNYX_API_KEY` and `TELNYX_ACCOUNT_SID` are correct
- Check that your phone number is in E.164 format (+country code + number)
- Ensure your Telnyx account has sufficient credit

### TeXML not being fetched

- Verify `TEXML_APP_URL` is publicly accessible via HTTPS
- Check that your server is running with valid SSL certificates
- Ensure port 3000 is open and accessible
- Review Telnyx webhook logs in Mission Control Portal

### AMD not working

- Ensure `MachineDetection` is set to "Enable"
- Verify `DetectionMode` is set to "Premium"
- Check that premium AMD is enabled on your Telnyx account

## License

MIT
