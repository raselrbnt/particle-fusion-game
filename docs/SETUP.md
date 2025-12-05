# 🚀 Setup Guide - Particle Fusion Game dengan MySQL Backend

Panduan lengkap untuk menjalankan Particle Fusion Game menggunakan Laragon dengan MySQL database.

## 📋 Prerequisites

-   **Laragon** (sudah terinstall dengan MySQL & PHP)
-   **Node.js** versi 14+ ([Download](https://nodejs.org/))
-   **Web Browser** modern (Chrome, Firefox, Edge)

---

## 🔧 Setup Backend (Node.js + MySQL)

### 1. Install Dependencies

Buka terminal/command prompt di folder `backend`:

```bash
cd backend
npm install
```

Dependencies yang akan terinstall:

-   `express` - Web framework
-   `mysql2` - MySQL driver
-   `cors` - Cross-origin resource sharing
-   `dotenv` - Environment variables
-   `body-parser` - JSON parsing

### 2. Konfigurasi Database

Copy file `.env.example` menjadi `.env`:

```bash
copy .env.example .env
```

Edit file `.env` sesuai konfigurasi Laragon Anda:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=particle_fusion
DB_PORT=3306

PORT=3000
CORS_ORIGIN=http://localhost:8000
```

> **Note**: Laragon default menggunakan user `root` tanpa password.

### 3. Buat Database

Ada 2 cara untuk membuat database:

#### Cara 1: Via phpMyAdmin (Mudah)

1. Buka Laragon
2. Klik **Start All**
3. Klik **Database** → **phpMyAdmin**
4. Login dengan user `root` (password kosong)
5. Klik tab **SQL**
6. Copy-paste seluruh isi file `backend/database/schema.sql`
7. Klik **Go**

#### Cara 2: Via MySQL CLI

```bash
# Masuk ke MySQL
mysql -u root

# Jalankan script
source backend/database/schema.sql
```

Database `particle_fusion` akan terbuat dengan 3 tabel:

-   `game_saves` - Named saves (save dengan nama)
-   `auto_saves` - Quick saves (auto-save)
-   `player_stats` - Player statistics (opsional)

### 4. Jalankan Backend Server

```bash
cd backend
npm start
```

Atau gunakan nodemon untuk auto-reload saat development:

```bash
npm run dev
```

Server akan berjalan di **http://localhost:3000**

Cek apakah backend berjalan:

```bash
curl http://localhost:3000/api/health
```

Harus return: `{"status":"ok","timestamp":...}`

---

## 🌐 Setup Frontend

### 1. Jalankan Web Server

Frontend harus dijalankan di **http://localhost:8000** karena CORS dikonfigurasi untuk origin tersebut.

#### Cara 1: Python HTTP Server (Recommended)

```bash
# Pastikan di folder root project (bukan di folder backend)
cd d:\Knowledge\HTML\fusion-game

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Cara 2: Node.js http-server

```bash
# Install global
npm install -g http-server

# Jalankan
http-server -p 8000
```

#### Cara 3: VS Code Live Server

1. Install extension **Live Server**
2. Klik kanan `index.html` → **Open with Live Server**
3. Pastikan port yang digunakan adalah 8000

### 2. Akses Game

Buka browser dan akses:

```
http://localhost:8000
```

---

## ✅ Testing

### Test 1: Backend Connection

Buka browser console (F12) dan cek:

```
✅ Backend connected
```

Jika muncul `❌ Backend unavailable`, cek:

1. Apakah backend server berjalan di port 3000?
2. Apakah MySQL di Laragon sudah running?
3. Apakah database `particle_fusion` sudah dibuat?

### Test 2: Save & Load

1. Buat beberapa fusi
2. Klik tombol **💾** (Quick Save)
3. Cek console: harus muncul `💾 Auto-saved progress`
4. Reload halaman
5. Game harus load progress otomatis

### Test 3: Named Saves

1. Klik tombol **📂** (Load Progress)
2. Input nama save, contoh: "My First Save"
3. Klik **Save New**
4. Reload halaman
5. Klik **📂** lagi, save harus muncul di list

### Test 4: Database

Cek data di database via phpMyAdmin:

```sql
-- Cek auto-saves
SELECT * FROM auto_saves;

-- Cek named saves
SELECT * FROM game_saves;

-- Cek player stats
SELECT * FROM player_stats;
```

---

## 🔄 Dual Storage System

Game menggunakan **dual storage strategy**:

1. **Primary**: MySQL Database (via backend API)
2. **Fallback**: localStorage (browser)

### Cara Kerja:

-   Setiap save akan disimpan ke **database** dan **localStorage**
-   Jika backend offline, otomatis gunakan localStorage
-   Saat backend online kembali, data tetap ada di localStorage

### Keuntungan:

✅ **Persistent**: Data tersimpan di database server
✅ **Multi-device**: Bisa login dari device lain dengan player ID yang sama
✅ **Offline-capable**: Tetap bisa main tanpa backend
✅ **Backup**: localStorage sebagai backup otomatis

---

## 🛠️ Troubleshooting

### Backend tidak bisa connect ke MySQL

**Error**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solusi**:

1. Buka Laragon
2. Klik **Start All**
3. Pastikan MySQL service running (icon MySQL hijau)
4. Cek port MySQL di Laragon (default 3306)

### CORS Error di Browser Console

**Error**: `Access to fetch at 'http://localhost:3000' from origin 'http://localhost:XXXX' has been blocked by CORS`

**Solusi**:

1. Pastikan frontend berjalan di **http://localhost:8000**
2. Jika mau pakai port lain, edit `.env`:
    ```env
    CORS_ORIGIN=http://localhost:PORT_ANDA
    ```
3. Restart backend server

### Database Schema Error

**Error**: `Table 'particle_fusion.game_saves' doesn't exist`

**Solusi**:

1. Jalankan ulang `schema.sql` di phpMyAdmin
2. Atau drop database dan buat ulang:
    ```sql
    DROP DATABASE IF EXISTS particle_fusion;
    source backend/database/schema.sql
    ```

### Port 3000 Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solusi**:

1. Cari process yang menggunakan port 3000:

    ```bash
    # Windows
    netstat -ano | findstr :3000
    taskkill /PID <PID> /F

    # Linux/Mac
    lsof -i :3000
    kill -9 <PID>
    ```

2. Atau ganti port di `.env`:
    ```env
    PORT=3001
    ```
3. Update `js/api-service.js` line 3:
    ```javascript
    this.baseUrl = 'http://localhost:3001/api';
    ```

---

## 📁 Struktur Project

```
fusion-game/
├── index.html              # Main HTML
├── styles.css              # Styling
├── js/
│   ├── game.js            # Game logic (updated untuk API)
│   ├── particles.js       # Particle effects
│   └── api-service.js     # API integration layer (NEW)
├── data/
│   ├── items.json         # 54 items
│   └── fusions.json       # 147 fusion recipes
└── backend/               # Backend server (NEW)
    ├── package.json       # Node.js dependencies
    ├── .env.example       # Config template
    ├── .env               # Config aktual (buat sendiri)
    ├── server.js          # Express server
    ├── config/
    │   └── database.js    # MySQL connection pool
    ├── database/
    │   └── schema.sql     # Database schema
    └── routes/
        └── saves.js       # API endpoints
```

---

## 🎮 API Endpoints

### Health Check

```
GET /api/health
Response: {"status":"ok","timestamp":123456789}
```

### Auto Save (Quick Save)

```
POST /api/saves/:playerId/auto
Body: {discoveredItems, canvasItems, nextCanvasId, itemCount}
Response: {success:true, message:"..."}
```

### Named Save

```
POST /api/saves/:playerId/named
Body: {saveName, discoveredItems, canvasItems, nextCanvasId, itemCount}
Response: {success:true, message:"..."}
```

### List All Saves

```
GET /api/saves/:playerId
Response: {success:true, saves:[...]}
```

### Load Auto Save

```
GET /api/saves/:playerId/auto
Response: {success:true, save:{...}}
```

### Load Named Save

```
GET /api/saves/:playerId/load/:saveName
Response: {success:true, save:{...}}
```

### Delete Save

```
DELETE /api/saves/:playerId/:saveName
Response: {success:true, message:"..."}
```

---

## 🔑 Player ID System

Setiap player akan mendapat **Player ID** unik yang disimpan di localStorage:

```javascript
// Format: player_TIMESTAMP_RANDOM
// Example: player_1234567890_a1b2c3d4
```

Player ID ini digunakan untuk:

-   Menyimpan saves per player
-   Multi-player support di masa depan
-   Tracking statistics

Untuk ganti player (reset), hapus localStorage:

```javascript
localStorage.removeItem('particleFusionPlayerId');
```

---

## 🚀 Production Deployment (Optional)

### Deploy ke Server

1. **Setup MySQL di server**
2. **Update .env** dengan credentials server:

    ```env
    DB_HOST=your-server-ip
    DB_USER=production_user
    DB_PASSWORD=strong_password
    DB_NAME=particle_fusion

    PORT=3000
    CORS_ORIGIN=https://yourdomain.com
    ```

3. **Install PM2** untuk keep backend running:
    ```bash
    npm install -g pm2
    pm2 start backend/server.js --name particle-fusion
    pm2 save
    pm2 startup
    ```

### Deploy Frontend

Upload files ke web hosting:

-   index.html
-   styles.css
-   js/
-   data/

Update `js/api-service.js` dengan URL backend production:

```javascript
this.baseUrl = 'https://api.yourdomain.com/api';
```

---

## 📞 Support

Jika ada masalah:

1. Cek browser console (F12)
2. Cek backend logs di terminal
3. Cek MySQL error log di Laragon
4. Pastikan semua service running

---

## 🎉 Selamat Bermain!

Sekarang game sudah terintegrasi dengan MySQL database dan bisa menyimpan progress secara permanen!

**Tips**:

-   Gunakan Quick Save (💾) untuk auto-save cepat
-   Buat named saves untuk checkpoint penting
-   Data tersimpan di database, aman meskipun clear browser cache
-   Offline mode tetap berfungsi dengan localStorage fallback
