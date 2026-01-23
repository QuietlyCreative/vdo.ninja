# VDO.Ninja Studio - YouTube Bridge Service

This service acts as a bridge between VDO.Ninja Studio (WebRTC) and YouTube Live (RTMP), enabling live streaming directly to YouTube and other RTMP-compatible platforms.

## Overview

The bridge service:
- Receives WebRTC streams from the browser via VDO.Ninja Studio
- Transcodes the streams using FFmpeg
- Outputs to RTMP endpoints (YouTube, Twitch, Facebook Live, etc.)

## Architecture

```
┌─────────────────┐     WebRTC      ┌──────────────┐     RTMP       ┌──────────────┐
│  VDO.Ninja      │ ───────────────> │    Bridge    │ ─────────────> │   YouTube    │
│  Studio         │   (Browser)      │   Service    │  (FFmpeg)      │   Live       │
│  (Browser)      │                  │  (Node.js)   │                │              │
└─────────────────┘                  └──────────────┘                └──────────────┘
```

## Prerequisites

Before running the bridge service, ensure you have:

### Required Software

1. **Node.js** (v16 or higher)
   ```bash
   node --version  # Should be v16+
   ```

2. **FFmpeg** (v4.0 or higher) with libx264 and AAC support
   ```bash
   ffmpeg -version
   ```

   To install FFmpeg:
   - **Ubuntu/Debian**: `sudo apt-get install ffmpeg`
   - **macOS**: `brew install ffmpeg`
   - **Windows**: Download from https://ffmpeg.org/download.html

3. **Build Tools** (for native modules)
   - **Ubuntu/Debian**: `sudo apt-get install build-essential`
   - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
   - **Windows**: Visual Studio Build Tools

## Installation

1. Navigate to the bridge service directory:
   ```bash
   cd bridge-service
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

   **Note**: The `wrtc` package may take a few minutes to compile native modules.

3. Create environment configuration:
   ```bash
   cp .env.example .env
   ```

4. (Optional) Edit `.env` to customize settings:
   ```bash
   nano .env
   ```

## Configuration

### Environment Variables

- **PORT**: HTTP/WebSocket server port (default: 8080)
- **FFMPEG_PATH**: Path to FFmpeg binary (optional, uses system FFmpeg if not set)
- **LOG_LEVEL**: Logging verbosity (debug, info, warn, error)
- **API_KEY**: Optional API key for securing endpoints
- **ALLOWED_ORIGINS**: CORS allowed origins

### YouTube Configuration

The bridge service receives RTMP URLs from the Studio interface, but you can also configure defaults:

1. Get your YouTube RTMP credentials from the Studio interface, or manually from:
   - Go to YouTube Studio (https://studio.youtube.com)
   - Click "Go Live" → "Stream"
   - Copy the "Stream URL" and "Stream Key"

2. Example RTMP URLs:
   - **YouTube**: `rtmps://a.rtmp.youtube.com:443/live2/`
   - **Twitch**: `rtmp://live.twitch.tv/app/`
   - **Facebook**: `rtmps://live-api-s.facebook.com:443/rtmp/`

## Usage

### Starting the Service

Development mode (auto-restart on changes):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

You should see:
```
╔════════════════════════════════════════════════════════════════╗
║  VDO.Ninja Studio Bridge Service                              ║
║  WebRTC to RTMP Converter                                     ║
║                                                                ║
║  HTTP Server: http://localhost:8080                           ║
║  WebSocket:   ws://localhost:8080                             ║
║                                                                ║
║  Ready to receive streams from VDO.Ninja Studio               ║
╚════════════════════════════════════════════════════════════════╝
```

### Connecting from VDO.Ninja Studio

1. Open VDO.Ninja Studio (`studio.html`)
2. Go to Settings panel
3. Enter Bridge Server URL: `http://localhost:8080`
4. Save settings

### Testing the Connection

Check if the service is running:
```bash
curl http://localhost:8080/health
```

Response:
```json
{
  "status": "ok",
  "sessions": 0,
  "uptime": 123.456
}
```

## API Reference

### REST Endpoints

#### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "sessions": 0,
  "uptime": 123.456
}
```

#### GET /sessions
List active streaming sessions.

**Response:**
```json
{
  "sessions": [
    {
      "sessionId": "1234567890",
      "isStreaming": true,
      "rtmpUrl": "rtmps://a.rtmp.youtube.com:443/***"
    }
  ]
}
```

#### POST /start-stream
Start a new streaming session (alternative to WebSocket).

**Request:**
```json
{
  "offer": { /* WebRTC SDP Offer */ },
  "rtmpUrl": "rtmps://a.rtmp.youtube.com:443/live2",
  "streamKey": "your-stream-key"
}
```

**Response:**
```json
{
  "sessionId": "1234567890",
  "answer": { /* WebRTC SDP Answer */ }
}
```

#### POST /stop-stream/:sessionId
Stop an active streaming session.

**Response:**
```json
{
  "status": "stopped"
}
```

### WebSocket Protocol

The bridge uses WebSocket for real-time signaling.

#### Client → Server Messages

**Start Stream:**
```json
{
  "type": "start-stream",
  "offer": { /* WebRTC SDP Offer */ },
  "rtmpUrl": "rtmps://a.rtmp.youtube.com:443/live2",
  "streamKey": "your-stream-key"
}
```

**Stop Stream:**
```json
{
  "type": "stop-stream"
}
```

**ICE Candidate:**
```json
{
  "type": "ice-candidate",
  "candidate": { /* ICE Candidate */ }
}
```

#### Server → Client Messages

**Answer:**
```json
{
  "type": "answer",
  "sessionId": "1234567890",
  "answer": { /* WebRTC SDP Answer */ }
}
```

**Stopped:**
```json
{
  "type": "stopped"
}
```

**Error:**
```json
{
  "type": "error",
  "message": "Error description"
}
```

## Streaming to YouTube

### Complete Workflow

1. **Start the Bridge Service**
   ```bash
   cd bridge-service
   npm start
   ```

2. **Open VDO.Ninja Studio**
   - Navigate to `studio.html` in your browser
   - Allow camera/microphone access

3. **Configure YouTube**
   - Click "Connect YouTube Account" in the YouTube panel
   - Enter your Google API Client ID
   - Authenticate with Google
   - Fill in stream title and description
   - Click "Create Live Stream"

4. **Start Streaming**
   - The RTMP URL and Stream Key will be displayed
   - Click "Go Live" to start streaming
   - Your stream will be pushed to YouTube Live

### Stream Settings

The bridge uses these FFmpeg settings optimized for YouTube:

**Video:**
- Codec: H.264 (libx264)
- Bitrate: 4500 kbps
- Resolution: 1920x1080
- Frame Rate: 30 fps
- Keyframe Interval: 2 seconds
- Preset: veryfast (low latency)

**Audio:**
- Codec: AAC
- Bitrate: 160 kbps
- Sample Rate: 48 kHz
- Channels: Stereo

These can be adjusted in `server.js` if needed.

## Troubleshooting

### Common Issues

#### 1. FFmpeg Not Found
```
Error: Cannot find ffmpeg
```

**Solution**: Install FFmpeg or set `FFMPEG_PATH` in `.env`

#### 2. Native Module Build Errors
```
Error: node-wrtc failed to build
```

**Solution**: Install build tools
- Ubuntu: `sudo apt-get install build-essential`
- Windows: Install Visual Studio Build Tools

#### 3. WebRTC Connection Failed
```
ICE connection state: failed
```

**Solution**:
- Check firewall settings
- Ensure UDP ports are open
- Verify STUN/TURN server accessibility

#### 4. RTMP Connection Refused
```
Connection to tcp://a.rtmp.youtube.com:1935 failed
```

**Solution**:
- Verify RTMP URL and stream key
- Check if YouTube live stream is created
- Use `rtmps://` (port 443) instead of `rtmp://` (port 1935)

#### 5. High CPU Usage
**Solution**: Adjust FFmpeg preset in `server.js`:
- Change `-preset veryfast` to `-preset ultrafast` (lower quality, less CPU)
- Or use hardware encoding if available (`h264_nvenc`, `h264_qsv`)

### Debugging

Enable debug logging:
```bash
LOG_LEVEL=debug npm start
```

Check FFmpeg logs:
The bridge service logs FFmpeg output when errors occur.

Test WebSocket connection:
```javascript
const ws = new WebSocket('ws://localhost:8080');
ws.onopen = () => console.log('Connected');
ws.onerror = (error) => console.error('Error:', error);
```

## Performance Optimization

### Hardware Encoding

For better performance, use hardware encoding:

**NVIDIA GPU (NVENC):**
```javascript
// In server.js, replace codec settings:
'-c:v h264_nvenc',
'-preset p4',
'-tune ll',
```

**Intel Quick Sync (QSV):**
```javascript
'-c:v h264_qsv',
'-preset veryfast',
```

### Scaling

To handle multiple simultaneous streams:
1. Run multiple bridge instances
2. Use a load balancer (nginx, HAProxy)
3. Distribute sessions across instances

## Security Considerations

### Production Deployment

1. **Enable HTTPS**: Use reverse proxy (nginx, Apache)
2. **Set API Key**: Add authentication to endpoints
3. **Restrict CORS**: Limit allowed origins
4. **Rate Limiting**: Prevent abuse
5. **Monitor Resources**: Set up alerts for CPU/memory usage

### Example nginx Configuration

```nginx
server {
    listen 443 ssl;
    server_name bridge.example.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Alternative Solutions

If this bridge service doesn't meet your needs, consider:

1. **OBS Studio + VDO.Ninja**: Use VDO.Ninja as a browser source in OBS, then stream from OBS
2. **MediaMTX**: Supports WHIP input and RTMP output
3. **Janus Gateway**: WebRTC gateway with RTMP support
4. **SRS (Simple RTMP Server)**: Can convert WebRTC to RTMP
5. **Cloud Services**: AWS MediaLive, Mux, Cloudflare Stream

## Development

### Running Tests

```bash
npm test
```

### Code Structure

```
bridge-service/
├── server.js           # Main server and WebRTC/RTMP logic
├── package.json        # Dependencies and scripts
├── .env.example        # Environment configuration template
└── README.md          # This file
```

### Adding Features

The `StreamSession` class in `server.js` handles each streaming session. To add features:

1. **Multi-bitrate**: Create multiple FFmpeg processes with different bitrates
2. **Recording**: Add additional FFmpeg output to save files
3. **Overlays**: Use FFmpeg filters to add graphics/text
4. **Analytics**: Track viewer count, stream health, etc.

## License

MIT License - See main project LICENSE file

## Support

For issues and questions:
- GitHub Issues: https://github.com/steveseguin/vdo.ninja/issues
- VDO.Ninja Discord: https://discord.vdo.ninja

## Credits

Built for VDO.Ninja Studio
Uses FFmpeg, Node.js, WebRTC, and other open-source technologies
