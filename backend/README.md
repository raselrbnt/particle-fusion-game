# Backend API - Particle Fusion Game

Node.js + Express + MySQL backend untuk save/load system.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
copy .env.example .env

# 3. Create database (via phpMyAdmin or MySQL CLI)
# Run: database/schema.sql

# 4. Start server
npm start

# Development mode (auto-reload)
npm run dev
```

## Environment Variables

Edit `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=particle_fusion
DB_PORT=3306

PORT=3000
CORS_ORIGIN=http://localhost:8000
```

## API Endpoints

### Health Check

```
GET /api/health
```

### Auto Save

```
POST /api/saves/:playerId/auto
Body: {discoveredItems, canvasItems, nextCanvasId, itemCount}
```

### Named Save

```
POST /api/saves/:playerId/named
Body: {saveName, discoveredItems, canvasItems, nextCanvasId, itemCount}
```

### List Saves

```
GET /api/saves/:playerId
```

### Load Auto Save

```
GET /api/saves/:playerId/auto
```

### Load Named Save

```
GET /api/saves/:playerId/load/:saveName
```

### Delete Save

```
DELETE /api/saves/:playerId/:saveName
```

## Database Schema

**game_saves** - Named saves

-   player_id VARCHAR(100)
-   save_name VARCHAR(100)
-   discovered_items JSON
-   canvas_items JSON
-   next_canvas_id INT
-   item_count INT
-   created_at TIMESTAMP
-   updated_at TIMESTAMP

**auto_saves** - Quick saves (one per player)

-   player_id VARCHAR(100) PRIMARY KEY
-   discovered_items JSON
-   canvas_items JSON
-   next_canvas_id INT
-   item_count INT
-   created_at TIMESTAMP
-   updated_at TIMESTAMP

**player_stats** - Optional statistics

-   player_id VARCHAR(100) PRIMARY KEY
-   total_fusions INT
-   total_playtime INT
-   achievements JSON
-   created_at TIMESTAMP

## Testing

```bash
# Health check
curl http://localhost:3000/api/health

# Get saves (replace PLAYER_ID)
curl http://localhost:3000/api/saves/player_123

# Save game
curl -X POST http://localhost:3000/api/saves/player_123/auto \
  -H "Content-Type: application/json" \
  -d '{"discoveredItems":["electron","proton"],"canvasItems":[],"nextCanvasId":0,"itemCount":2}'
```

## Tech Stack

-   **Express** 4.18.2 - Web framework
-   **mysql2** 3.6.5 - MySQL driver with promises
-   **cors** - Cross-origin resource sharing
-   **dotenv** - Environment configuration
-   **body-parser** - JSON parsing

## Development

Run with nodemon for auto-reload:

```bash
npm run dev
```

Server will restart on file changes.

## Production

Use PM2 for process management:

```bash
npm install -g pm2
pm2 start server.js --name particle-fusion
pm2 save
pm2 startup
```

## Troubleshooting

**Can't connect to MySQL**

-   Check MySQL service running in Laragon
-   Verify DB credentials in `.env`
-   Test: `mysql -u root -p`

**CORS errors**

-   Ensure frontend runs on http://localhost:8000
-   Update CORS_ORIGIN in `.env` if using different port

**Port already in use**

-   Change PORT in `.env`
-   Update frontend `api-service.js` baseUrl

## License

MIT
