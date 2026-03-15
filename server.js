const express = require('express');
const { AccessToken } = require('livekit-server-sdk');

const app = express();
const PORT = 3000;

// حط بياناتك هنا
const LIVEKIT_URL = 'wss://serbapp-u027h6ct.livekit.cloud';
const API_KEY = 'APImZv7wQ7cqa66';
const API_SECRET = 'RUfzWNER6yQCNk2o4v6cx6ElLOgbIKG7fcxg6weqC3EA';

app.get('/token', async (req, res) => {
  try {
    const roomName = req.query.room || 'serb_voice_room';
    const identity =
      req.query.user || `rider_${Math.floor(Math.random() * 100000)}`;
    const name = req.query.name || identity;

    const at = new AccessToken(API_KEY, API_SECRET, {
      identity,
      name,
    });

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const token = await at.toJwt();

    res.json({
      token,
      url: LIVEKIT_URL,
      room: roomName,
      identity,
      name,
    });
  } catch (e) {
    console.error('Token generation error:', e);
    res.status(500).json({
      error: 'Failed to generate token',
      details: e.toString(),
    });
  }
});

app.get('/', (req, res) => {
  res.send('LiveKit token server is running');
});

app.listen(PORT, () => {
  console.log(`Token server running on port ${PORT}`);
});