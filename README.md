# 🧬 Particle Fusion - Science Evolution Game

> Interactive science education game inspired by Infinite Craft. Combine particles to create atoms, molecules, and evolve all the way to the universe!

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)

## 🎮 About The Project

Particle Fusion Game adalah web-based educational game yang mengajarkan konsep fisika dan kimia melalui gameplay interaktif. Pemain menggabungkan partikel dasar (proton, electron, neutron) untuk menciptakan atom, molekul, dan struktur kompleks hingga akhirnya membentuk universe!

**🌟 Key Features:**
- 🔬 **54 Scientific Items** - Dari partikel subatomik hingga biomolekul
- ⚡ **147+ Fusion Recipes** - Kombinasi yang scientifically accurate
- 💾 **Manual Save/Load System** - Simpan progress dengan nama custom
- 🗄️ **MySQL Backend** - Persistent storage dengan localStorage fallback
- 🎨 **Dual Theme** - Dark & Light mode
- ✨ **Particle Animations** - Interactive Canvas API effects
- 📱 **Responsive Design** - Works on desktop & mobile

## 🚀 Quick Start

### Prerequisites
- Web browser modern (Chrome, Firefox, Edge)
- Node.js v14+ (untuk backend - opsional)
- MySQL 5.7+ (untuk backend - opsional)

### Option 1: Frontend Only (No Backend)
```bash
# Clone repository
git clone https://github.com/yourusername/particle-fusion-game.git
cd particle-fusion-game

# Buka index.html di browser
# Atau gunakan local server
python -m http.server 8000
# Akses: http://localhost:8000
```

**Mode ini menggunakan localStorage untuk save/load**

### Option 2: Full Stack (With Backend)
```bash
# 1. Clone repository
git clone https://github.com/yourusername/particle-fusion-game.git
cd particle-fusion-game

# 2. Setup Backend
cd backend
npm install

# 3. Setup Database
# Buat database MySQL bernama 'particle_fusion'
# Import schema dari backend/database/schema.sql

# 4. Configure Environment
copy .env.example .env
# Edit .env dengan kredensial MySQL Anda

# 5. Start Backend Server
npm start
# Backend berjalan di http://localhost:3000

# 6. Start Frontend (terminal baru)
cd ..
python -m http.server 8000
# Akses: http://localhost:8000
```

**Mode ini menggunakan MySQL untuk persistent saves**

📖 **Detail setup ada di:** [`docs/SETUP.md`](docs/SETUP.md)

## 🎯 How to Play

1. **Start Game** - 5 partikel dasar muncul di panel kiri (Proton, Electron, Neutron, Energy, Photon)
2. **Click Item** - Klik item di inventory untuk spawn ke canvas
3. **Drag & Drop** - Drag item ke atas item lain untuk fusion
4. **Discover** - Temukan item baru dari kombinasi yang tepat
5. **Save Progress** - Klik 💾 untuk save dengan nama custom
6. **Load Progress** - Klik 📂 untuk load save sebelumnya

### Controls
- **Click item** di inventory - Spawn ke canvas posisi random
- **Drag item** di canvas - Pindahkan posisi
- **Drag item ke item lain** - Fusion/kombinasi
- **💾 Save button** - Buka modal untuk save dengan nama
- **📂 Load button** - Buka modal untuk load saves
- **🗑️ Clear Canvas** - Hapus semua item di canvas
- **🌙 Theme Toggle** - Ganti dark/light mode

### Discovery Examples
- Proton + Neutron = **Nucleus**
- Nucleus + Electron = **Hydrogen (H)**
- H + O = **Water (H₂O)**
- C + O = **Carbon Dioxide (CO₂)**
- Water + CO₂ = **Glucose** 🍬

## 💾 Save/Load System

**🔵 Fresh Start:**
- Setiap buka game, mulai dengan 5 starter items
- Progress tidak auto-load

**💾 Save:** Klik 💾 → Input nama → Save

**📂 Load:** Klik 📂 → Pilih save → Load

## 🎮 Features

-   **Infinite Craft Style Mechanics** - Drag item ke item lain untuk fusion
-   **54 Items** dari partikel hingga universe (10 tiers)
-   **147+ Kombinasi Fusion** yang scientifically accurate
-   **Animasi Smooth** dengan particle system interaktif
-   **Dual Theme** - Dark mode science lab & Light mode
-   **💾 MySQL Backend** - Save/Load dengan database server
-   **🔄 Dual Storage** - Database + localStorage fallback
-   **📂 Manual Save/Load System** - Named saves dengan kontrol penuh
-   **🆕 Fresh Start** - Setiap sesi dimulai dari awal (starter items)
-   **Interactive Particles** - Mouse repulsion, orbiting particles, drift motion
-   **Bidirectional Fusion** (A+B = B+A)
-   **Discovery Tracking** untuk progress monitoring
-   **Icon System** dengan emoji fallback

📖 **[Baca Setup Guide Lengkap](docs/SETUP.md)** untuk instruksi detail!

### 🌐 Frontend Only (tanpa Backend)

Game tetap bisa berjalan dengan localStorage fallback:

```bash
# Buka langsung index.html di browser
# ATAU gunakan local server:
python -m http.server 8000
```

**Mode ini menggunakan localStorage untuk save/load**

## 📁 Project Structure

```
fusion-game/
├── index.html              # Main HTML file
├── README.md              # This file
├── .gitignore             # Git ignore rules
├── css/
│   ├── styles.css         # Main styles
│   └── particles.css      # Particle animations
├── js/
│   ├── game.js           # Core game logic
│   ├── particles.js      # Particle effects
│   └── api-service.js    # Backend API service
├── data/
│   ├── items.json        # Item definitions
│   └── fusions.json      # Fusion recipes
├── assets/
│   └── icons/            # Game icons
├── docs/                 # Documentation
│   ├── CHANGELOG.md      # Version history
│   ├── SETUP.md          # Detailed setup guide
│   └── ...
├── scripts/              # Utility scripts
│   ├── start.bat         # Windows quick start
│   └── setup-backend.bat # Backend setup script
└── backend/              # Node.js backend (optional)
    ├── server.js         # Express server
    ├── routes/           # API routes
    ├── database/         # DB schema & config
    └── package.json
```

### 💾 Sistem Save/Load

Game menggunakan **sistem manual save/load**:

**🔵 Fresh Start:**

-   Setiap kali buka game, mulai dengan 5 starter items
-   Canvas kosong
-   Progress sebelumnya tidak auto-load

**💾 Untuk Save Progress:**

1. Klik tombol 💾 Save
2. Modal akan terbuka
3. Masukkan nama save (contoh: "Progress 1", "Day 2")
4. Klik tombol Save

## 📊 Progression Path

```
Tier 1: Particles (5)   → Tier 2: Atoms (12)     → Tier 3: Molecules (10)
Tier 4: Biomolecules (6) → Tier 5: Organelles (7) → Tier 6: Cells (3)
Tier 7: Organisms (4)    → Tier 8: Complex Life (3) → Tier 9: Civilization (3)
Tier 10: Universe (1)
```

**Total: 54 Items, 147+ Fusion Recipes**

## 🛠️ Tech Stack

**Frontend:**
- Vanilla JavaScript (ES6+)
- HTML5 + CSS3
- Canvas API (particle effects)

**Backend (Optional):**
- Node.js + Express
- MySQL 8.0
- CORS enabled

**Storage:**
- MySQL (backend mode)
- localStorage (fallback)

## 📚 Documentation

- [`docs/SETUP.md`](docs/SETUP.md) - Detailed setup instructions
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md) - Version history & changes
- [`data/items.json`](data/items.json) - Item definitions reference
- [`data/fusions.json`](data/fusions.json) - Fusion recipes reference

## 🎨 Customization

### Adding New Items
Edit [`data/items.json`](data/items.json):
```json
{
  "id": "newitem",
  "name": "New Item",
  "icon": "🆕",
  "tier": 1,
  "description": "Description here"
}
```

### Adding New Fusions
Edit [`data/fusions.json`](data/fusions.json):
```json
{
  "a": "item1",
  "b": "item2",
  "result": "newitem"
}
```

## 🐛 Debug Mode

Open browser console (F12) and type:
```javascript
// Show all discovered items
console.log(game.discoveredItems);

// Unlock all items (cheat)
game.items.forEach(item => game.discoveredItems.add(item.id));
game.renderInventory();

// Reset progress
localStorage.clear();
location.reload();
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by [Infinite Craft](https://neal.fun/infinite-craft/) by Neal Agarwal
- Science data references from educational resources
- Built with ❤️ for education and fun

---

**⭐ Star this repo if you like it!**

    -   DOM Manipulation

**No frameworks, no dependencies, pure vanilla!** 🍦

## 🎯 Future Ideas

-   [x] Save/Load progress (localStorage) ✅
-   [x] MySQL Backend integration ✅
-   [x] Manual save/load system ✅
-   [x] Dual theme system (dark/light) ✅
-   [x] Interactive particle background ✅
-   [x] Icon system with fallbacks ✅
-   [ ] Sound effects untuk fusion
-   [ ] Particle explosion effects saat fusion berhasil
-   [ ] Hint system untuk kombinasi
-   [ ] Achievement/badge system
-   [ ] Multi-language support
-   [ ] Mobile touch/drag support optimization
-   [ ] Multiplayer mode (share discoveries)
-   [ ] Export/import save data
-   [ ] Statistics dashboard

## 📜 License

Free to use untuk project edukasi dan personal. Jika digunakan untuk commercial, harap cantumkan credit.

## 🙏 Credits

-   Game concept inspired by **Infinite Craft** (neal.fun)
-   Science data curated untuk akurasi edukasi
-   Built with ❤️ for science education

---

**Selamat bermain dan belajar sains! 🧬⚛️🔬**

Jika ada bug atau saran, silakan buat issue atau pull request!
