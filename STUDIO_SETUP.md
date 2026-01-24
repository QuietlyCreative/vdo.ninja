# VDO.Ninja Studio - StreamYard Alternative with YouTube Integration

A professional live streaming platform built on top of VDO.Ninja, featuring automatic YouTube streaming integration and Social Stream Ninja chat support.

## 🎯 Overview

VDO.Ninja Studio provides a StreamYard-like experience for live streaming:
- **Multi-guest video calls** with professional layouts
- **Direct YouTube Live streaming** with automatic RTMP routing
- **Social Stream Ninja integration** for live chat overlay
- **Professional studio controls** including scenes, layouts, and guest management
- **Built on VDO.Ninja's proven P2P technology** for ultra-low latency

## 📋 Table of Contents

1. [Features](#features)
2. [Architecture](#architecture)
3. [Prerequisites](#prerequisites)
4. [Quick Start](#quick-start)
5. [YouTube API Setup](#youtube-api-setup)
6. [Bridge Service Setup](#bridge-service-setup)
7. [Usage Guide](#usage-guide)
8. [Integrating Social Stream Ninja](#integrating-social-stream-ninja)
9. [Advanced Configuration](#advanced-configuration)
10. [Troubleshooting](#troubleshooting)

## ✨ Features

### Studio Interface
- **StreamYard-like UI**: Clean, professional interface designed for live streaming
- **Multi-guest support**: Invite unlimited guests via simple links
- **Multiple layouts**: 5 preset layouts + custom drag-and-drop layout editor
- **Real-time controls**: Mute, hide, and manage guests during live streams
- **Screen sharing**: Share your screen alongside camera feeds
- **Recording**: Local recording support

### Professional Branding (NEW!)
- **On-screen banners**: Text overlays for announcements and CTAs
- **Scrolling tickers**: Animated text that scrolls across bottom/top
- **Lower thirds**: Animated name tags for guests with title/description
- **Logo overlay**: Brand your stream with persistent logo watermark
- **Custom graphics**: Upload PNG overlays for frames, borders, CTAs
- **Brand Kit**: Centralized management for all branding assets
- **Theme customization**: Set brand colors for consistent look

### Backstage & Production (NEW!)
- **Backstage area**: Guests wait in greenroom before going live
- **Guest preparation**: Test audio/video before bringing guests on stage
- **Move guests**: Seamlessly move guests between backstage and live
- **Private coordination**: Prepare content without viewers seeing

### Pre-recorded Content (NEW!)
- **Video upload**: Upload MP4/WebM videos up to 2GB
- **Video playback**: Play pre-recorded intros, outros, or content
- **Video library**: Manage multiple uploaded videos
- **Mix live & recorded**: Combine live guests with pre-recorded segments

### Custom Layouts (NEW!)
- **Layout editor**: Visual drag-and-drop editor for custom layouts
- **Resize & position**: Precisely place and size each video slot
- **Save layouts**: Save custom layouts for reuse
- **Unlimited creativity**: Design unique layouts for your brand

### Chat & Engagement (NEW!)
- **Chat overlay on stream**: Display live YouTube comments on video
- **Customizable chat**: Adjust size and position of chat overlay
- **Auto-moderation**: Filter spam and inappropriate content
- **Highlighted comments**: Feature specific viewer comments

### YouTube Integration
- **One-click authentication**: OAuth 2.0 integration with YouTube
- **Automatic stream creation**: Create YouTube Live streams directly from the interface
- **Stream management**: Set title, description, and privacy settings
- **Live chat integration**: Real-time viewer interaction
- **RTMP routing**: Automatic routing via bridge service

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                     VDO.Ninja Studio (Browser)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐   │
│  │   Host UI    │  │  Guest 1-N   │  │   YouTube Panel       │   │
│  │  (Camera)    │  │  (WebRTC P2P)│  │ - OAuth Auth          │   │
│  │              │  │              │  │ - Stream Creation     │   │
│  │  Controls    │  │  Low Latency │  │ - Chat (Social Ninja) │   │
│  └──────────────┘  └──────────────┘  └───────────────────────┘   │
└─────────────────────┬───────────────────────────────────────────────┘
                      │ WebRTC Stream
                      ↓
        ┌─────────────────────────┐
        │    Bridge Service       │
        │   (Node.js + FFmpeg)    │
        │                         │
        │  • WebRTC Receiver      │
        │  • Video Transcoding    │
        │  • RTMP Output          │
        └────────────┬────────────┘
                     │ RTMP/RTMPS
                     ↓
        ┌─────────────────────────┐
        │    YouTube Live API     │
        │                         │
        │  • Live Broadcasts      │
        │  • Live Streams         │
        │  • Chat Integration     │
        └─────────────────────────┘
                     │
                     ↓
        ┌─────────────────────────┐
        │      Viewers            │
        │   (YouTube Platform)    │
        └─────────────────────────┘
```

## 📦 Prerequisites

### For Studio Interface (Browser)
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Camera and microphone
- Stable internet connection (5+ Mbps upload recommended)

### For Bridge Service (Server)
- **Node.js** v16 or higher
- **FFmpeg** v4.0 or higher (with libx264 and AAC support)
- **Build tools** for native modules
  - Linux: `build-essential`
  - macOS: Xcode Command Line Tools
  - Windows: Visual Studio Build Tools
- **Server/VPS** (optional for production)
  - 2+ CPU cores
  - 4+ GB RAM
  - 10+ Mbps upload bandwidth

### For YouTube Integration
- **Google Cloud Project** with YouTube Data API v3 enabled
- **OAuth 2.0 Client ID** (Web application type)
- **YouTube Channel** with live streaming enabled

## 🚀 Quick Start

### 1. Clone/Download VDO.Ninja

If you haven't already:
```bash
git clone https://github.com/steveseguin/vdo.ninja.git
cd vdo.ninja
```

### 2. Open Studio Interface

You can access the studio in two ways:

**Option A: Direct File Access**
```bash
# Open in browser
open studio.html
# or
python3 -m http.server 8000
# Then visit http://localhost:8000/studio.html
```

**Option B: Deploy to Web Server**
```bash
# Copy to web server directory
cp studio.html /var/www/html/
# Visit https://yourdomain.com/studio.html
```

### 3. Set Up Bridge Service

```bash
# Navigate to bridge service directory
cd bridge-service

# Install dependencies
npm install

# Create configuration
cp .env.example .env

# Start the service
npm start
```

### 4. Configure Studio

1. Open `studio.html` in your browser
2. Go to **Settings** panel
3. Enter Bridge Server URL: `http://localhost:8080`
4. Set a Room ID: `my-studio-room`
5. Click **Save Settings**

### 5. You're Ready!

- Click **Add Guest** to invite people
- Configure YouTube integration
- Click **Go Live** to start streaming

## 🎨 Professional Features Guide

### Using On-Screen Banners & Tickers

Banners are perfect for announcements, calls-to-action, and displaying information to viewers.

**Creating a Banner:**
1. Go to **Brand Kit** panel → **Banners** tab
2. Enter your text in "Banner Text" field
3. Optional: Check "Scrolling Ticker" for animated scrolling
4. Select position (Top or Bottom)
5. Click **Show Banner**

**Examples:**
- **Announcement**: "Special guest joining in 5 minutes!"
- **CTA**: "Subscribe for more content!"
- **Ticker**: "🔴 LIVE • Questions? Drop them in chat! • New video every Monday"

**Tips:**
- Keep text concise (under 100 characters)
- Use emojis to make banners more engaging
- Tickers work great for multiple messages
- Banners are automatically saved for reuse

### Creating Lower Thirds for Guests

Lower thirds are animated name tags that appear at the bottom of the screen.

**Showing Lower Thirds:**
1. In **Guests** panel, find the guest
2. Click the **Lower Third** button
3. The lower third appears for 8 seconds

**Customization:**
- Guest names are automatically pulled from their profile
- Edit guest titles by clicking on the guest name
- Lower thirds auto-hide after 8 seconds (professional standard)
- Use for: Introductions, topic changes, speaker highlights

**Best Practices:**
- Show lower thirds when guest first speaks
- Re-display if topic changes
- Use consistent timing throughout stream

### Managing Backstage & Live Guests

The backstage/greenroom feature lets guests prepare before going live.

**Workflow:**
1. Guest joins via invite link → Goes to **Backstage** automatically
2. You can see them in **Backstage** tab (🟡 Backstage status)
3. Test their audio/video privately
4. Click **Bring On Stage** when ready
5. Guest appears in **On Stage** tab (🟢 Live status)

**Moving Guests:**
- **To Backstage**: Click "To Backstage" on any live guest
- **To Stage**: Click "Bring On Stage" on backstage guest
- **Remove**: Click "Remove" to disconnect guest entirely

**Use Cases:**
- **Pre-interview prep**: Test tech before going live
- **Surprise guests**: Keep them hidden until reveal
- **Breaks**: Move guests backstage during intermissions
- **Coordination**: Discuss privately before bringing on camera

### Uploading & Using Brand Assets

Build your professional brand with custom graphics.

**Logo Overlay:**
1. Go to **Brand Kit** → **Overlays** tab
2. Click logo upload area or drag PNG file
3. Preview appears below
4. Click **Show on Stream** to display (top-right corner)
5. Click **Hide** to remove

**Custom Overlays:**
- Upload transparent PNGs for frames, borders, CTAs
- Full-screen overlays can be positioned anywhere
- Use for: Sponsor logos, social media handles, special effects
- Recommended size: 1920x1080 for full-screen, 400x400 for logos

**Best Practices:**
- Use PNG format with transparency
- Keep logos under 200KB for performance
- Test visibility against dark and light backgrounds
- Position logos where they don't cover faces

### Playing Pre-Recorded Videos

Mix live and pre-recorded content seamlessly.

**Uploading Videos:**
1. Go to **Brand Kit** → **Videos** tab
2. Click upload area or drag video file
3. Supported: MP4, WebM, MOV (max 2GB)
4. Video preview appears below

**Playing Videos:**
1. Select video from "Uploaded Videos" list
2. Click **Play** to load into player
3. Click **Play on Stream** to show on stream
4. Video replaces a guest slot temporarily
5. Click **Stop** to return to live guests

**Use Cases:**
- **Intro/Outro**: Professional opening and closing
- **Interstitials**: Content between segments
- **Ads/Sponsors**: Play sponsor messages
- **Recaps**: Show highlights or previous episodes
- **Breaks**: "Be right back" screens

**Tips:**
- Pre-test videos before going live
- Keep videos under 5 minutes for engagement
- Use 1080p30 resolution for best quality
- Include audio ducking for smooth transitions

### Creating Custom Layouts

Design unique layouts that match your brand.

**Opening the Layout Editor:**
1. In controls bar, click **Custom** layout button
2. Layout editor modal opens

**Editing Layouts:**
1. **Add slots**: Click "Add Video Slot"
2. **Move slots**: Click and drag video slots
3. **Resize slots**: Drag bottom-right corner handle
4. **Select slots**: Click to select (red border)
5. **Position**: Drag selected slot anywhere
6. **Save**: Click "Save Layout" when done

**Layout Ideas:**
- **Picture-in-Picture**: Large main + small corner overlays
- **Interview**: Two equal boxes side-by-side
- **Panel**: 3-4 speakers in grid
- **Showcase**: One large + multiple small thumbnails
- **Split-screen**: Vertical or horizontal splits

**Best Practices:**
- Leave margins (5-10%) on edges
- Don't overlap video slots
- Test with actual guest count
- Save multiple layouts for different show segments
- Consider safe zones for banners and overlays

### Chat Overlay on Stream

Display live viewer comments directly on your stream.

**Enabling Chat Overlay:**
1. Go to **Brand Kit** → **Theme** tab
2. Check "Show chat on stream"
3. Select size: Small, Medium, or Large
4. Chat appears in bottom-right corner

**Features:**
- Shows last 5 messages
- Auto-scrolls as new messages arrive
- Animated entrance for new messages
- Filters spam automatically

**Customization:**
- **Size**: Small (mobile-style), Medium (default), Large (prominent)
- **Position**: Bottom-right (default)
- **Colors**: Match your brand theme

**Best Practices:**
- Use Medium size for most streams
- Monitor for inappropriate content
- Acknowledge chat comments verbally
- Disable during sensitive topics

### Setting Your Brand Theme

Create a consistent branded look.

**Applying Theme Colors:**
1. Go to **Brand Kit** → **Theme** tab
2. Click color pickers:
   - **Primary Color**: Used for accents, buttons, lower thirds
   - **Background Color**: Banner and overlay backgrounds
   - **Text Color**: All text elements
3. Click **Apply Theme**

**Suggested Color Schemes:**
- **Tech**: Primary #00ffff, Background #000000, Text #ffffff
- **Business**: Primary #0066cc, Background #1a1a1a, Text #ffffff
- **Creative**: Primary #ff4444, Background #000000, Text #ffffff
- **Gaming**: Primary #00ff00, Background #0a0a0a, Text #ffffff

**Tips:**
- Choose colors with good contrast
- Test visibility on different monitors
- Keep primary color vibrant
- Match your website/brand colors

### Guest Controls & Management

Professional guest management during live streams.

**Per-Guest Controls:**
- **Lower Third**: Show name tag for guest
- **Mute**: Mute guest audio (they stay visible)
- **Hide**: Hide video (they stay connected)
- **To Backstage**: Move to waiting area
- **Remove**: Disconnect guest completely

**Bulk Controls:**
- **Mute All**: Quick mute all guests (bottom control bar)
- **Share Screen**: Share your screen to all
- **Layout Switch**: Change all guest positions

**Status Indicators:**
- 🟢 **Live**: Guest is on stream
- 🟡 **Backstage**: Connected but hidden
- 🔴 **Muted**: Audio disabled
- 📹 **Camera Off**: Video disabled

### Recording Your Stream

Capture your streams for later use.

**Starting Recording:**
1. Click **Record** button (top-right)
2. Button turns red "Recording"
3. Stream is saved to browser downloads

**Recording Options:**
- **Format**: WebM (Chrome/Edge) or MP4 (Safari)
- **Quality**: Matches stream quality setting
- **Duration**: Up to 2 hours per recording

**What Gets Recorded:**
- All live video feeds
- Guest audio and video
- On-screen overlays, banners, lower thirds
- Chat overlay (if enabled)

**Post-Recording:**
- Files save to Downloads folder
- Edit with any video editor
- Upload to YouTube, Vimeo, etc.
- Clips can be uploaded as pre-recorded content

**Tips:**
- Start recording before going live (captures full stream)
- Check disk space (1GB per hour typical)
- Test recording before important streams
- Keep raw recordings as backup

## 🎥 YouTube API Setup

To enable YouTube streaming, you need to create a Google Cloud project and obtain OAuth credentials.

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **Select a project** → **New Project**
3. Enter project name: `VDO.Ninja Studio`
4. Click **Create**

### Step 2: Enable YouTube Data API v3

1. In your project, go to **APIs & Services** → **Library**
2. Search for "YouTube Data API v3"
3. Click on it and press **Enable**

### Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. If prompted, configure **OAuth consent screen**:
   - User type: **External**
   - App name: `VDO.Ninja Studio`
   - User support email: Your email
   - Developer contact: Your email
   - Scopes: Add `youtube.force-ssl` and `youtube`
   - Test users: Add your Google account email
   - Click **Save and Continue**

4. Create OAuth client:
   - Application type: **Web application**
   - Name: `VDO.Ninja Studio`
   - Authorized JavaScript origins:
     - `http://localhost:8000` (for local testing)
     - `https://yourdomain.com` (your production domain)
   - Authorized redirect URIs:
     - `http://localhost:8000/studio.html`
     - `https://yourdomain.com/studio.html`
   - Click **Create**

5. **Copy the Client ID** - you'll need this in the studio interface

### Step 4: Configure OAuth Consent Screen

1. Go to **OAuth consent screen**
2. Add test users (your Google account)
3. **Important**: For production, you'll need to submit for verification or keep it in testing mode

### Step 5: Enable Live Streaming on YouTube

1. Go to [YouTube Studio](https://studio.youtube.com)
2. Click **Go Live**
3. If prompted, enable live streaming (may take 24 hours)
4. Verify your phone number if required

## 🌉 Bridge Service Setup

The bridge service converts WebRTC streams to RTMP for YouTube.

### Installation

See [bridge-service/README.md](bridge-service/README.md) for detailed instructions.

Quick setup:
```bash
cd bridge-service
npm install
cp .env.example .env
npm start
```

### Configuration

Edit `.env`:
```bash
PORT=8080
LOG_LEVEL=info
ALLOWED_ORIGINS=http://localhost:8000,https://yourdomain.com
```

### Production Deployment

For production, run behind nginx with SSL:

**nginx configuration:**
```nginx
upstream bridge {
    server localhost:8080;
}

server {
    listen 443 ssl;
    server_name bridge.yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://bridge;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Run as systemd service:**

Create `/etc/systemd/system/vdoninja-bridge.service`:
```ini
[Unit]
Description=VDO.Ninja Bridge Service
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/vdo.ninja/bridge-service
ExecStart=/usr/bin/node server.js
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl enable vdoninja-bridge
sudo systemctl start vdoninja-bridge
sudo systemctl status vdoninja-bridge
```

## 📖 Usage Guide

### Starting a Stream

1. **Open Studio**
   - Navigate to `studio.html` in your browser
   - Allow camera and microphone access

2. **Configure Room**
   - Set a unique Room ID in Settings
   - This creates your private studio space

3. **Invite Guests**
   - Click **Add Guest**
   - Copy and share the invite link
   - Guests will join the waiting room

4. **Connect YouTube**
   - Go to **YouTube** panel
   - Click **Connect YouTube Account**
   - Enter your OAuth Client ID
   - Authenticate with Google

5. **Create Stream**
   - Enter stream title and description
   - Set privacy level (Public/Unlisted/Private)
   - Click **Create Live Stream**
   - Note the RTMP URL and Stream Key

6. **Go Live**
   - Verify bridge service is running
   - Click **Go Live** button
   - Your stream starts broadcasting to YouTube

### Managing Guests

**Adding Guests:**
- Click **Add Guest** button
- Share the generated link
- Guests join automatically

**Guest Controls:**
- **Mute**: Silence guest audio
- **Hide**: Remove guest from stream (they stay connected)
- **Remove**: Disconnect guest from room

**Host Controls:**
- **Camera**: Toggle your camera on/off
- **Microphone**: Toggle your mic on/off
- **Share Screen**: Share your screen
- **Mute All**: Quickly mute all guests

### Layouts

VDO.Ninja Studio supports multiple layouts:

1. **Single (1-up)**: Full-screen single participant
2. **Side-by-side (2-up)**: Two equal-size participants
3. **Grid (3-4 up)**: Multiple participants in grid
4. **Picture-in-Picture**: Main speaker with small overlays

Switch layouts using the control bar at the bottom.

### Recording

**Local Recording:**
1. Click **Record** button
2. Recording saves to your browser's download folder
3. Click again to stop recording

**Cloud Recording:**
- Configure in Settings panel
- Supports Google Drive integration (via VDO.Ninja's native features)

## 💬 Integrating Social Stream Ninja

Social Stream Ninja displays live chat from YouTube, Twitch, and other platforms.

### Setup

1. **Install Social Stream Ninja Extension**
   - Visit [https://socialstream.ninja](https://socialstream.ninja)
   - Install the Chrome extension or use the web app

2. **Connect to YouTube**
   - Open Social Stream Ninja
   - Click **YouTube** source
   - Authenticate with your YouTube account

3. **Get Data Channel URL**
   - In Social Stream Ninja, go to **Settings**
   - Enable **VDO.Ninja Integration**
   - Copy the data channel URL

4. **Add to Studio**
   - In VDO.Ninja Studio, go to **Chat** panel
   - The chat will automatically connect when you go live
   - Messages appear in real-time

### Advanced Chat Features

**Displaying Chat on Stream:**
- Use Social Stream Ninja's dock overlay
- Embed as browser source in OBS (if using hybrid setup)
- Or use VDO.Ninja's data channel API to display in studio.html

**Chat Commands:**
- Moderate chat directly from Social Stream Ninja
- Pin important messages
- Filter spam and profanity

## ⚙️ Advanced Configuration

### Custom Branding

Edit `studio.html` to customize:
- Logo and colors
- Studio name
- UI layout

Example:
```css
.logo {
    /* Change studio name and colors */
    color: #your-color;
}
```

### Stream Quality Settings

In Settings panel:
- **Video Quality**: 3 Mbps (High) or 5 Mbps (Very High)
- Higher quality requires more bandwidth
- Adjust based on your internet connection

### FFmpeg Settings

Modify bridge-service `server.js` for custom encoding:

**Example: Hardware encoding (NVIDIA)**
```javascript
.outputOptions([
    '-c:v h264_nvenc',  // Use NVIDIA GPU
    '-preset p4',        // Quality preset
    '-b:v 6000k',        // Higher bitrate
])
```

**Example: 60 FPS streaming**
```javascript
.inputOptions([
    '-r 60'  // 60 fps input
])
.outputOptions([
    '-r 60'  // 60 fps output
])
```

### Multiple Destinations

Stream to multiple platforms simultaneously:

**Option 1: Multiple Bridge Instances**
```bash
# Start bridge for YouTube
PORT=8080 npm start

# Start another for Twitch
PORT=8081 npm start
```

**Option 2: FFmpeg Tee Muxer**
Modify server.js to output to multiple RTMP URLs:
```javascript
.output(`[f=flv]${youtubeUrl}|[f=flv]${twitchUrl}`)
```

### Security

**Production Security Checklist:**
- [ ] Use HTTPS for studio interface
- [ ] Enable CORS restrictions
- [ ] Add API key authentication to bridge
- [ ] Rate limit bridge endpoints
- [ ] Use strong room passwords
- [ ] Monitor for abuse
- [ ] Keep dependencies updated

## 🐛 Troubleshooting

### Studio Interface Issues

**Camera/Mic Not Working**
- Check browser permissions
- Try a different browser
- Ensure devices aren't in use by other apps

**Guest Can't Connect**
- Verify room ID is correct
- Check firewall settings
- Ensure guest has stable internet

**Poor Video Quality**
- Lower video quality in settings
- Check upload bandwidth (test at speedtest.net)
- Reduce number of guests

### Bridge Service Issues

**Bridge Won't Start**
```bash
# Check if port is in use
lsof -i :8080

# Check FFmpeg installation
ffmpeg -version

# Check Node.js version
node --version  # Should be v16+
```

**WebRTC Connection Failed**
- Verify bridge URL in studio settings
- Check firewall allows WebSocket connections
- Ensure bridge service is running: `curl http://localhost:8080/health`

**RTMP Stream Fails**
- Verify YouTube stream is created and active
- Check RTMP URL and stream key
- Try RTMPS (port 443) if RTMP (port 1935) is blocked
- Check bridge service logs: `npm start` output

### YouTube API Issues

**OAuth Error: redirect_uri_mismatch**
- Add your exact URL to authorized redirect URIs in Google Cloud Console
- Include the full path: `http://localhost:8000/studio.html`

**API Quota Exceeded**
- YouTube API has daily quotas
- Default is 10,000 units/day
- Creating a broadcast uses ~1,600 units
- Request quota increase if needed

**Stream Not Appearing on YouTube**
- Wait 30-60 seconds for stream to initialize
- Check YouTube Studio → Go Live → Stream tab
- Verify stream health shows "Excellent" or "Good"

**Chat Not Working**
- Ensure Social Stream Ninja is connected
- Verify YouTube chat is enabled for the stream
- Check that stream is actually live (not just created)

### Performance Issues

**High CPU Usage**
- Use hardware encoding in FFmpeg (h264_nvenc, h264_qsv)
- Lower encoding preset: `ultrafast` instead of `veryfast`
- Reduce resolution or frame rate

**High Latency**
- Check network latency to bridge service
- Ensure bridge server has good connectivity to YouTube
- Consider using a CDN or edge server closer to you

**Stream Buffering/Stuttering**
- Increase upload bandwidth
- Lower bitrate in bridge service
- Check for network congestion
- Verify CPU isn't maxed out

## 📚 Additional Resources

### Documentation
- [VDO.Ninja Documentation](https://docs.vdo.ninja)
- [YouTube Live Streaming API](https://developers.google.com/youtube/v3/live)
- [Social Stream Ninja](https://socialstream.ninja)
- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)

### Community
- [VDO.Ninja Discord](https://discord.vdo.ninja)
- [GitHub Issues](https://github.com/steveseguin/vdo.ninja/issues)
- [VDO.Ninja Reddit](https://reddit.com/r/vdoninja)

### Alternatives
- **StreamYard**: Commercial service, easiest to use
- **Restream**: Multi-platform streaming
- **OBS + VDO.Ninja**: More control, steeper learning curve
- **Zoom + Restream**: Good for webinars

## 🤝 Contributing

Contributions are welcome! This project is built on top of VDO.Ninja, an open-source project by Steve Seguin.

**Ways to contribute:**
- Report bugs and issues
- Suggest new features
- Improve documentation
- Submit pull requests
- Share your use cases

## 📄 License

This studio interface and bridge service are provided as-is for use with VDO.Ninja.

VDO.Ninja is licensed under its respective license. See the main project for details.

## 🙏 Credits

- **VDO.Ninja** by Steve Seguin - The foundation of this project
- **Social Stream Ninja** - Live chat integration
- **FFmpeg** - Video transcoding
- **YouTube Live Streaming API** - Streaming platform

## 📞 Support

For help and support:
1. Check this documentation
2. Search existing GitHub issues
3. Ask in VDO.Ninja Discord
4. Create a new GitHub issue

---

**Built with ❤️ on top of VDO.Ninja**

Ready to start streaming? Open `studio.html` and go live! 🎬
