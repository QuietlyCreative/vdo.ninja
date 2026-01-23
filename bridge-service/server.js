/**
 * VDO.Ninja Studio - WebRTC to RTMP Bridge
 *
 * This service receives WebRTC streams from the browser and converts them to RTMP
 * for streaming to YouTube, Twitch, Facebook Live, etc.
 */

const express = require('express');
const WebSocket = require('ws');
const wrtc = require('wrtc');
const ffmpeg = require('fluent-ffmpeg');
const cors = require('cors');
const { PassThrough } = require('stream');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Store active streaming sessions
const sessions = new Map();

class StreamSession {
    constructor(sessionId) {
        this.sessionId = sessionId;
        this.peerConnection = null;
        this.rtmpUrl = null;
        this.streamKey = null;
        this.ffmpegProcess = null;
        this.videoStream = new PassThrough();
        this.audioStream = new PassThrough();
        this.isStreaming = false;
    }

    async initWebRTC(offer) {
        console.log(`[Session ${this.sessionId}] Initializing WebRTC connection`);

        this.peerConnection = new wrtc.RTCPeerConnection({
            iceServers: [
                { urls: 'stun:stun.l.google.com:19302' },
                { urls: 'stun:stun1.l.google.com:19302' }
            ]
        });

        // Handle incoming tracks
        this.peerConnection.ontrack = (event) => {
            console.log(`[Session ${this.sessionId}] Received track:`, event.track.kind);

            if (event.track.kind === 'video') {
                this.handleVideoTrack(event.track);
            } else if (event.track.kind === 'audio') {
                this.handleAudioTrack(event.track);
            }
        };

        this.peerConnection.oniceconnectionstatechange = () => {
            console.log(`[Session ${this.sessionId}] ICE connection state:`, this.peerConnection.iceConnectionState);
        };

        // Set remote description (offer from browser)
        await this.peerConnection.setRemoteDescription(offer);

        // Create answer
        const answer = await this.peerConnection.createAnswer();
        await this.peerConnection.setLocalDescription(answer);

        return answer;
    }

    handleVideoTrack(track) {
        console.log(`[Session ${this.sessionId}] Processing video track`);
        // Video track handling
        // In a real implementation, you'd extract frames and pipe to FFmpeg
        // For now, we'll note that this requires additional libraries like canvas
        // or node-webrtc-media to extract frames from the MediaStreamTrack
    }

    handleAudioTrack(track) {
        console.log(`[Session ${this.sessionId}] Processing audio track`);
        // Audio track handling
        // Similar to video, requires extracting audio samples
    }

    startRTMPStream(rtmpUrl, streamKey) {
        console.log(`[Session ${this.sessionId}] Starting RTMP stream to ${rtmpUrl}`);

        this.rtmpUrl = rtmpUrl;
        this.streamKey = streamKey;
        const fullRtmpUrl = `${rtmpUrl}/${streamKey}`;

        // Create FFmpeg process to convert to RTMP
        this.ffmpegProcess = ffmpeg()
            // Input from raw video/audio streams
            .input(this.videoStream)
            .inputFormat('rawvideo')
            .inputOptions([
                '-pix_fmt yuv420p',
                '-s 1920x1080',
                '-r 30'
            ])
            .input(this.audioStream)
            .inputFormat('s16le')
            .inputOptions([
                '-ar 48000',
                '-ac 2'
            ])
            // Output settings for YouTube/streaming
            .output(fullRtmpUrl)
            .outputOptions([
                '-c:v libx264',        // H.264 video codec
                '-preset veryfast',     // Encoding speed
                '-tune zerolatency',    // Low latency
                '-b:v 4500k',          // Video bitrate
                '-maxrate 4500k',
                '-bufsize 9000k',
                '-pix_fmt yuv420p',
                '-g 60',               // Keyframe interval (2 seconds at 30fps)
                '-c:a aac',            // AAC audio codec
                '-b:a 160k',           // Audio bitrate
                '-ar 48000',           // Audio sample rate
                '-f flv'               // Flash Video format for RTMP
            ])
            .on('start', (commandLine) => {
                console.log(`[Session ${this.sessionId}] FFmpeg started: ${commandLine}`);
                this.isStreaming = true;
            })
            .on('error', (err, stdout, stderr) => {
                console.error(`[Session ${this.sessionId}] FFmpeg error:`, err.message);
                console.error('FFmpeg stderr:', stderr);
                this.isStreaming = false;
            })
            .on('end', () => {
                console.log(`[Session ${this.sessionId}] FFmpeg process ended`);
                this.isStreaming = false;
            });

        this.ffmpegProcess.run();
    }

    stopStreaming() {
        console.log(`[Session ${this.sessionId}] Stopping stream`);

        if (this.ffmpegProcess) {
            this.ffmpegProcess.kill('SIGINT');
            this.ffmpegProcess = null;
        }

        if (this.peerConnection) {
            this.peerConnection.close();
            this.peerConnection = null;
        }

        this.isStreaming = false;
    }

    cleanup() {
        this.stopStreaming();
        this.videoStream.destroy();
        this.audioStream.destroy();
    }
}

// WebSocket server for signaling
const wss = new WebSocket.Server({ noServer: true });

wss.on('connection', (ws) => {
    console.log('[WebSocket] Client connected');
    let currentSession = null;

    ws.on('message', async (message) => {
        try {
            const data = JSON.parse(message);
            console.log('[WebSocket] Received message:', data.type);

            switch (data.type) {
                case 'start-stream':
                    // Create new session
                    const sessionId = Date.now().toString();
                    currentSession = new StreamSession(sessionId);
                    sessions.set(sessionId, currentSession);

                    // Initialize WebRTC
                    const answer = await currentSession.initWebRTC(data.offer);

                    // Send back answer
                    ws.send(JSON.stringify({
                        type: 'answer',
                        sessionId: sessionId,
                        answer: answer
                    }));

                    // Start RTMP streaming if URLs provided
                    if (data.rtmpUrl && data.streamKey) {
                        currentSession.startRTMPStream(data.rtmpUrl, data.streamKey);
                    }

                    console.log(`[WebSocket] Session ${sessionId} created and started`);
                    break;

                case 'stop-stream':
                    if (currentSession) {
                        currentSession.stopStreaming();
                        sessions.delete(currentSession.sessionId);
                        currentSession = null;
                    }
                    ws.send(JSON.stringify({ type: 'stopped' }));
                    break;

                case 'ice-candidate':
                    if (currentSession && currentSession.peerConnection) {
                        await currentSession.peerConnection.addIceCandidate(data.candidate);
                    }
                    break;

                default:
                    console.warn('[WebSocket] Unknown message type:', data.type);
            }
        } catch (error) {
            console.error('[WebSocket] Error handling message:', error);
            ws.send(JSON.stringify({
                type: 'error',
                message: error.message
            }));
        }
    });

    ws.on('close', () => {
        console.log('[WebSocket] Client disconnected');
        if (currentSession) {
            currentSession.cleanup();
            sessions.delete(currentSession.sessionId);
        }
    });

    ws.on('error', (error) => {
        console.error('[WebSocket] WebSocket error:', error);
    });
});

// REST API endpoints

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        sessions: sessions.size,
        uptime: process.uptime()
    });
});

// Get active sessions
app.get('/sessions', (req, res) => {
    const sessionList = Array.from(sessions.values()).map(session => ({
        sessionId: session.sessionId,
        isStreaming: session.isStreaming,
        rtmpUrl: session.rtmpUrl ? session.rtmpUrl.replace(/\/[^/]*$/, '/***') : null
    }));
    res.json({ sessions: sessionList });
});

// Start a stream (alternative to WebSocket)
app.post('/start-stream', async (req, res) => {
    try {
        const { offer, rtmpUrl, streamKey } = req.body;

        if (!offer || !rtmpUrl || !streamKey) {
            return res.status(400).json({
                error: 'Missing required parameters: offer, rtmpUrl, streamKey'
            });
        }

        const sessionId = Date.now().toString();
        const session = new StreamSession(sessionId);
        sessions.set(sessionId, session);

        const answer = await session.initWebRTC(offer);
        session.startRTMPStream(rtmpUrl, streamKey);

        res.json({
            sessionId: sessionId,
            answer: answer
        });

    } catch (error) {
        console.error('[API] Error starting stream:', error);
        res.status(500).json({ error: error.message });
    }
});

// Stop a stream
app.post('/stop-stream/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const session = sessions.get(sessionId);

    if (!session) {
        return res.status(404).json({ error: 'Session not found' });
    }

    session.cleanup();
    sessions.delete(sessionId);

    res.json({ status: 'stopped' });
});

// Create HTTP server
const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════════╗
║  VDO.Ninja Studio Bridge Service                              ║
║  WebRTC to RTMP Converter                                     ║
║                                                                ║
║  HTTP Server: http://localhost:${PORT}                           ║
║  WebSocket:   ws://localhost:${PORT}                             ║
║                                                                ║
║  Ready to receive streams from VDO.Ninja Studio               ║
╚════════════════════════════════════════════════════════════════╝
    `);
});

// Handle WebSocket upgrade
server.on('upgrade', (request, socket, head) => {
    wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
    });
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n[Server] Shutting down gracefully...');

    // Stop all active sessions
    for (const session of sessions.values()) {
        session.cleanup();
    }
    sessions.clear();

    server.close(() => {
        console.log('[Server] Server closed');
        process.exit(0);
    });
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
    console.error('[Server] Uncaught exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('[Server] Unhandled rejection at:', promise, 'reason:', reason);
});

module.exports = { app, server };
