const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { testConnection } = require('./config/database');
const savesRoutes = require('./routes/saves');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || 'http://localhost:8000',
        credentials: true,
    })
);
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Particle Fusion API is running',
        timestamp: new Date().toISOString(),
    });
});

// Routes
app.use('/api/saves', savesRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message,
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: 'The requested endpoint does not exist',
    });
});

// Start server
async function startServer() {
    // Test database connection first
    const dbConnected = await testConnection();

    if (!dbConnected) {
        console.error('⚠️  Starting server without database connection!');
        console.error('Please check your MySQL configuration in .env file');
    }

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📊 API endpoints:`);
        console.log(`   - GET  /api/health`);
        console.log(`   - GET  /api/saves/:playerId`);
        console.log(`   - POST /api/saves/:playerId/auto`);
        console.log(`   - POST /api/saves/:playerId/named`);
        console.log(`   - GET  /api/saves/:playerId/load/:saveName`);
        console.log(`   - DELETE /api/saves/:playerId/:saveName`);
    });
}

startServer();

module.exports = app;
