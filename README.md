# 🧬 Particle Fusion - Science Evolution Game

Sebuah web game edukasi sains interaktif yang terinspirasi dari Infinite Craft (neal.fun). Kombinasikan partikel → atom → molekul → biomolekul → sel → organisme!

![Game Preview](preview.png)

## 🎮 Fitur Utama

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

## 🚀 Quick Start

### 🎯 Full Stack Mode (dengan Backend)

**Prerequisites:**

-   Laragon (MySQL sudah berjalan)
-   Node.js 14+

**Setup:**

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Setup database
copy .env.example .env
# Jalankan backend/database/schema.sql di phpMyAdmin

# 3. Start backend server
npm start

# 4. Di terminal baru, start frontend
cd ..
python -m http.server 8000
```

**Akses:** http://localhost:8000

📖 **[Baca Setup Guide Lengkap](docs/SETUP.md)** untuk instruksi detail!

### 🌐 Frontend Only (tanpa Backend)

Game tetap bisa berjalan dengan localStorage fallback:

```bash
# Buka langsung index.html di browser
# ATAU gunakan local server:
python -m http.server 8000
```

Data akan tersimpan di browser localStorage.

## 📁 Struktur Folder

```
fusion-game/
├── index.html              # Halaman utama game
├── README.md               # Dokumentasi ini
├── css/
│   ├── styles.css          # Main styling
│   └── particles.css       # Particle animation styles
├── js/
│   ├── game.js             # Game engine & logic
│   ├── particles.js        # Interactive particle system
│   └── api-service.js      # API integration layer
├── data/
│   ├── items.json          # Database item (54 items, 10 tiers)
│   └── fusions.json        # Database kombinasi (147 recipes)
├── assets/
│   └── icons/              # Custom icons (optional)
│       └── README.md       # Icon checklist & instructions
├── docs/                   # Documentation files
│   ├── CHANGELOG.md        # Version history & changes
│   ├── CHANGELOG_V2.md     # V2 design changes
│   ├── INTEGRATION-COMPLETE.md  # Backend integration docs
│   ├── UPDATE_LOG.md       # Incremental updates
│   └── SETUP.md            # Setup guide lengkap
├── scripts/                # Utility scripts
│   ├── setup-backend.bat   # Backend setup automation
│   ├── start.bat           # Quick start script
│   └── validate.js         # Data validation script
└── backend/                # Node.js + MySQL backend
    ├── package.json        # Dependencies
    ├── .env.example        # Config template
    ├── server.js           # Express server
    ├── config/
    │   └── database.js     # MySQL connection pool
    ├── database/
    │   └── schema.sql      # Database schema
    └── routes/
        └── saves.js        # API endpoints
```

## 🎯 Cara Bermain

### Controls Dasar

1. **Pilih Item** dari Inventory (panel kiri)
2. **Klik item** untuk spawn ke canvas
3. **Drag item** ke atas item lain untuk fusion
4. **Temukan Item Baru** dan lihat bertambah di Inventory!

### Tombol Panel (Pojok Kanan Bawah)

-   💾 **Save** - Buka modal untuk menyimpan progress dengan nama custom
-   📂 **Load** - Buka modal untuk memuat progress yang tersimpan
-   🗑️ **Clear Canvas** - Hapus semua item di canvas area
-   🌙/☀️ **Theme Toggle** - Ganti antara dark/light mode

### Keyboard Shortcuts

-   `Click` item di inventory - Spawn ke canvas
-   `Drag` item ke item lain - Fusion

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

**📂 Untuk Load Progress:**

1. Klik tombol 📂 Load
2. Modal akan terbuka dengan daftar saves
3. Pilih save yang ingin dimuat
4. Klik tombol Load

**Penyimpanan:**

-   Backend: MySQL database (jika backend aktif)
-   Fallback: localStorage browser
-   Data tersimpan: Discovered items, canvas items & posisi

**Keuntungan Sistem Manual:**

-   ✅ Kontrol penuh kapan save
-   ✅ Multiple named saves (tidak overwrite)
-   ✅ Selalu mulai fresh untuk eksplorasi baru
-   ✅ Load kapan saja butuh progress lama

## 📊 Progression Path

```
Tier 1: Partikel Dasar (5 items)
  ⚛️ Proton, Electron, Neutron, Energy, Photon

Tier 2: Atom (12 items)
  💫 Nucleus, H, He, C, N, O, Ne, Na, Fe, Si, Cl, S

Tier 3: Molekul (10 items)
  💧 H₂O, CO₂, O₂, NH₃, CH₄, NaCl, H₂SO₄, Rock, Metal, Glass

Tier 4: Biomolekul (6 items)
  🍬 Glucose, Amino Acid, Lipid, Chlorophyll, Enzyme, ATP

Tier 5: Organelles (7 items)
  🧬 Protein, DNA, Cell Membrane, Mitochondria, Chloroplast, Ribosome, Nucleus (Cell)

Tier 6: Sel (3 items)
  🦠 Cell, Bacteria, Plant Cell

Tier 7: Organisme (4 items)
  🌿 Algae, Organism, Plant, Animal

Tier 8: Complex Life (3 items)
  👤 Human, Ecosystem, Consciousness

Tier 9: Civilization (3 items)
  🏛️ Civilization, Technology, Science

Tier 10: Universe (1 item)
  🌌 Universe
```

**Total: 54 Items, 147 Fusion Recipes**

## ✨ Menambah Item Baru

### 1. Tambahkan ke `data/items.json`:

```json
{
    "id": "new_item",
    "name": "New Item",
    "icon": "assets/icons/new_item.png",
    "iconFallback": "🆕",
    "description": "Item description",
    "tier": 4
}
```

**Properties:**

-   `id`: Unique identifier (gunakan snake_case)
-   `name`: Nama yang ditampilkan
-   `icon`: Path ke icon PNG (assets/icons/{id}.png)
-   `iconFallback`: Emoji fallback jika file tidak ada
-   `description`: Deskripsi singkat
-   `tier`: Level kompleksitas (1-10)

### 2. Tambahkan Icon:

Letakkan file icon di folder `assets/icons/` dengan nama `{id}.png`

Contoh: `assets/icons/new_item.png`

**Rekomendasi Icon:**

-   Size: 128x128px atau 256x256px
-   Format: PNG dengan transparent background
-   Style: Flat design, minimalis
-   Sumber: [Flaticon.com](https://flaticon.com), [Noun Project](https://thenounproject.com), [Icons8](https://icons8.com)

**Icon Fallback System:**

-   Game otomatis coba load file PNG
-   Jika tidak ada, tampilkan emoji dari `iconFallback`
-   Kamu bisa tambahkan icon bertahap tanpa break game

## 🔬 Menambah Kombinasi Fusion

Tambahkan ke `data/fusions.json`:

```json
{
    "a": "glucose",
    "b": "O2",
    "result": "atp",
    "description": "Cellular respiration produces ATP"
}
```

**Properties:**

-   `a`: ID item pertama
-   `b`: ID item kedua
-   `result`: ID item hasil fusion
-   `description`: Penjelasan ilmiah (optional)

**Note:**

-   Kombinasi otomatis bidirectional (A+B = B+A)
-   Pastikan `result` sudah ada di `items.json`

## 🎨 Kustomisasi Theme

Edit variabel di `css/styles.css`:

```css
:root {
    --neon-blue: #38bdf8; /* Warna utama */
    --neon-cyan: #06b6d4; /* Warna aksen */
    --neon-purple: #a855f7; /* Warna result */
    --neon-green: #10b981; /* Warna success */
    --bg-dark: #0a0e1a; /* Background */
    --sidebar-bg: rgba(15, 23, 42, 0.85); /* Panel color */
}
```

**Toggle Theme:**

-   Klik button 🌙/☀️ di pojok kanan bawah
-   Dark theme: Science lab dengan neon colors
-   Light theme: Clean white dengan soft shadows

## 🧪 Contoh Fusion Recipes

| Item 1        | Item 2     | Result   |
| ------------- | ---------- | -------- |
| Proton        | Neutron    | Nucleus  |
| Nucleus       | Electron   | Hydrogen |
| H             | O          | Water    |
| Water         | CO₂        | Glucose  |
| Amino Acid    | Amino Acid | Protein  |
| Cell Membrane | DNA        | Cell     |

## 📝 Tips Pengembangan

### Validasi Data

Gunakan validation script untuk check consistency:

```bash
node validate.js
```

Output yang dicheck:

-   ✅ Starter items lengkap
-   ✅ Semua items reachable dari starters
-   ✅ Tidak ada duplicate fusions
-   ✅ Semua items punya icon path + fallback

### Menambah Level Baru

1. Buat tier baru (tier 11+) di items.json
2. Tambahkan item dengan tier tersebut
3. Buat fusion dari tier sebelumnya
4. Jalankan `node validate.js` untuk check

### Debug Mode

Buka Console Browser (F12), lalu:

```javascript
// Lihat semua discovered items
console.log(game.discoveredItems);

// Unlock semua items
game.items.forEach((item) => game.discoveredItems.add(item.id));
game.renderInventory();

// Reset progress (mulai dari awal)
localStorage.clear();
location.reload();

// Load specific save by name
game.loadSave('Progress 1');
```

## 🛠️ Tech Stack

-   **HTML5** - Struktur
-   **CSS3** - Styling & Animations
    -   CSS Grid & Flexbox
    -   CSS Variables untuk dual theme
    -   Keyframe Animations (fusion, particles, notifications)
    -   Backdrop Filter untuk glassmorphism
-   **Vanilla JavaScript (ES6+)** - Game Logic
    -   Classes & Modules
    -   Async/Await
    -   Fetch API
    -   LocalStorage API untuk save/load
    -   Canvas 2D Context untuk particle system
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
