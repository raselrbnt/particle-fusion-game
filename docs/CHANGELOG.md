# 📋 Changelog - Particle Fusion Game

## [V3.0] - Manual Save/Load System (December 5, 2025)

### 🔄 Breaking Changes

-   **Removed auto-save functionality** - Game no longer saves automatically
-   **Removed quick-save feature** - All saves must be named
-   **Game always starts fresh** - No auto-loading of previous progress

### ✨ Features

-   **Manual Save System** - Users must explicitly save with a custom name
-   **Manual Load System** - Users must manually load their saved games
-   **Fresh Start Always** - Every session begins with starter items (proton, electron, neutron, energy, photon)

### 🗑️ Removed

-   Auto-save on discovery
-   Quick-save button functionality
-   Auto-load on game initialization
-   `autoSave()` method from APIService
-   `loadAutoSave()` method from APIService
-   Auto-save endpoints in backend routes

### 🎯 How It Works Now

**To Save:**

1. Click 💾 Save button
2. Enter a custom save name
3. Click Save in modal

**To Load:**

1. Click 📂 Load button
2. Select a save from the list
3. Click Load button

**On Game Start:**

-   Always begins with 5 starter items
-   Empty canvas
-   Progress only restored via manual load

### 📁 Project Structure Improvements

-   Created `docs/` folder for documentation
-   Created `scripts/` folder for utility scripts
-   Moved CHANGELOG_V2.md, INTEGRATION-COMPLETE.md, UPDATE_LOG.md, SETUP.md to `docs/`
-   Moved setup-backend.bat, start.bat, validate.js to `scripts/`

### 🧹 Code Cleanup

-   Removed unused auto-save functions from `api-service.js`
-   Removed unused auto-save endpoints from `backend/routes/saves.js`
-   Cleaned up localStorage fallback methods
-   Removed redundant progress loading logic

---

## [V2.0] - Infinite Craft Style Mechanics (Previous Version)

### ✨ Features

-   Drag & Drop fusion mechanics
-   Canvas workspace for free positioning
-   Inventory sidebar with discoverable items
-   Interactive particle background
-   Dual theme support (dark/light)
-   MySQL backend integration
-   Multiple named saves
-   54 items across 10 tiers
-   147+ fusion recipes

### 🎨 Design

-   Clean sidebar inventory layout
-   Large canvas workspace
-   Animated particle effects
-   Smooth animations and transitions
-   Responsive design

---

For detailed technical documentation, see:

-   `docs/INTEGRATION-COMPLETE.md` - Backend integration details
-   `docs/CHANGELOG_V2.md` - V2.0 design changes
-   `docs/UPDATE_LOG.md` - Incremental updates
-   `docs/SETUP.md` - Setup instructions
