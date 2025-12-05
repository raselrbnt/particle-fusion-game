/* ===================================
   PARTICLE FUSION - INFINITE CRAFT MECHANICS
   Drag items onto each other to fuse
   =================================== */

class ParticleFusionGame {
    constructor() {
        this.items = [];
        this.fusions = [];
        this.discoveredItems = new Set();
        this.canvasItems = []; // Items currently on canvas
        this.nextCanvasId = 0;

        // Drag state
        this.draggedItem = null;
        this.dragOffset = { x: 0, y: 0 };

        // DOM Elements
        this.inventoryEl = document.getElementById('inventory');
        this.fusionCanvasEl = document.getElementById('fusionCanvas');
        this.discoveryCountEl = document.getElementById('discoveryCount');

        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.initializeStarters(); // Always start fresh
            this.renderInventory();
            this.updateStats();
            this.attachEventListeners();

            console.log('🎮 Particle Fusion Game initialized!');
            console.log(`📦 ${this.items.length} items loaded`);
            console.log(`⚡ ${this.fusions.length} fusion recipes loaded`);
            console.log(
                '🆕 Starting with fresh game - use Load button to restore progress'
            );
        } catch (error) {
            console.error('Failed to initialize game:', error);
        }
    }

    async loadData() {
        const [itemsResponse, fusionsResponse] = await Promise.all([
            fetch('data/items.json'),
            fetch('data/fusions.json'),
        ]);

        this.items = await itemsResponse.json();
        this.fusions = await fusionsResponse.json();
    }

    applyProgress(data) {
        this.discoveredItems = new Set(data.discoveredItems || []);
        this.canvasItems = data.canvasItems || [];
        this.nextCanvasId = data.nextCanvasId || 0;

        // Clear existing canvas items
        document.querySelectorAll('.canvas-item').forEach((el) => el.remove());

        // Re-render canvas items if any
        this.canvasItems.forEach((canvasItem) => {
            const item = this.items.find((i) => i.id === canvasItem.itemId);
            if (item) {
                canvasItem.item = item;
                this.renderCanvasItem(canvasItem, false, false);
            }
        });
    }

    initializeStarters() {
        // Start with fundamental particles and energy
        const starters = ['proton', 'electron', 'neutron', 'energy', 'photon'];
        starters.forEach((id) => this.discoveredItems.add(id));
    }

    async saveGame(saveName) {
        const data = {
            discoveredItems: Array.from(this.discoveredItems),
            canvasItems: this.canvasItems.map((item) => ({
                id: item.id,
                itemId: item.itemId,
                x: item.x,
                y: item.y,
            })),
            nextCanvasId: this.nextCanvasId,
            timestamp: Date.now(),
            itemCount: this.discoveredItems.size,
        };

        try {
            // Save to named slot via API
            await window.apiService.namedSave(saveName, data);
            console.log(`💾 Progress saved as "${saveName}"`);
            return true;
        } catch (error) {
            console.error('Save failed:', error);
            return false;
        }
    }

    async getAllSaves() {
        try {
            return await window.apiService.getAllSaves();
        } catch (error) {
            console.error('Failed to get saves:', error);
            return {};
        }
    }

    async loadSave(saveName) {
        try {
            const data = await window.apiService.loadNamedSave(saveName);
            if (data) {
                this.applyProgress(data);
                console.log(`📂 Loaded save "${saveName}"`);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Load failed:', error);
            return false;
        }
    }

    async deleteSave(saveName) {
        try {
            await window.apiService.deleteSave(saveName);
            console.log(`🗑️ Deleted save "${saveName}"`);
            return true;
        } catch (error) {
            console.error('Delete failed:', error);
            return false;
        }
    }

    attachEventListeners() {
        // Canvas mouse events for dragging items
        this.fusionCanvasEl.addEventListener('mousedown', (e) =>
            this.handleCanvasMouseDown(e)
        );
        this.fusionCanvasEl.addEventListener('mousemove', (e) =>
            this.handleCanvasMouseMove(e)
        );
        this.fusionCanvasEl.addEventListener('mouseup', (e) =>
            this.handleCanvasMouseUp(e)
        );

        // Prevent text selection while dragging
        this.fusionCanvasEl.addEventListener('selectstart', (e) =>
            e.preventDefault()
        );
    }

    renderInventory() {
        this.inventoryEl.innerHTML = '';

        const discoveredItemsArray = Array.from(this.discoveredItems)
            .map((id) => this.items.find((item) => item.id === id))
            .filter((item) => item)
            .sort((a, b) => a.tier - b.tier);

        let lastTier = null;

        discoveredItemsArray.forEach((item) => {
            // Add tier separator if tier changes
            if (lastTier === null) {
                // First tier - add label without previous separator
                const separator = this.createTierSeparator(item.tier);
                this.inventoryEl.appendChild(separator);
            } else if (item.tier !== lastTier) {
                // Tier changed - add separator
                const separator = this.createTierSeparator(item.tier);
                this.inventoryEl.appendChild(separator);
            }

            const itemEl = this.createInventoryItemElement(item);
            this.inventoryEl.appendChild(itemEl);

            lastTier = item.tier;
        });
    }

    createTierSeparator(tier) {
        const separator = document.createElement('div');
        separator.className = 'tier-separator';

        const tierNames = {
            1: 'Particles',
            2: 'Atoms',
            3: 'Molecules',
            4: 'Biomolecules',
            5: 'Organelles',
            6: 'Cells',
            7: 'Organisms',
            8: 'Complex Life',
            9: 'Civilization',
            10: 'Universe',
        };

        separator.innerHTML = `
            <div class="tier-line"></div>
            <div class="tier-label">Tier ${tier}: ${
            tierNames[tier] || 'Unknown'
        }</div>
            <div class="tier-line"></div>
        `;

        return separator;
    }

    createInventoryItemElement(item) {
        const div = document.createElement('div');
        div.className = 'inventory-item';
        div.dataset.itemId = item.id;
        div.dataset.description = item.description || item.name;
        div.draggable = true;

        div.innerHTML = `
            <div class="item-icon">
                ${this.getItemIconHtml(item)}
            </div>
            <div class="item-info">
                <div class="item-name">${item.name}</div>
            </div>
        `;

        // Drag from inventory to canvas
        div.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('text/plain', item.id);
            div.classList.add('dragging');
        });

        div.addEventListener('dragend', (e) => {
            div.classList.remove('dragging');
        });

        // Click to spawn on canvas (RANDOM POSITION)
        div.addEventListener('click', () => {
            const canvasRect = this.fusionCanvasEl.getBoundingClientRect();
            const randomX = Math.random() * (canvasRect.width - 200) + 50;
            const randomY = Math.random() * (canvasRect.height - 100) + 50;
            this.spawnItemOnCanvas(item, randomX, randomY);
        });

        return div;
    }

    getItemIconHtml(item) {
        // Check if icon is a file path or emoji
        if (item.icon && item.icon.startsWith('assets/')) {
            // Try to load image, fallback to emoji if not found
            const fallbackEmoji = item.iconFallback || '⚛️';
            return `<img src="${item.icon}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${fallbackEmoji}';">`;
        } else {
            // Direct emoji
            return item.icon || '⚛️';
        }
    }

    spawnItemOnCanvas(item, x, y, isNewDiscovery = false) {
        const canvasItem = {
            id: this.nextCanvasId++,
            itemId: item.id,
            item: item,
            x: x,
            y: y,
        };

        this.canvasItems.push(canvasItem);
        this.renderCanvasItem(canvasItem, true, isNewDiscovery);
    }

    renderCanvasItem(canvasItem, isNew = false, isNewDiscovery = false) {
        const div = document.createElement('div');
        // Gunakan class new-discovery hanya untuk item yang benar-benar baru ditemukan
        const classes = ['canvas-item'];
        if (isNew && !isNewDiscovery) {
            classes.push('spawn-animation');
        } else if (isNewDiscovery) {
            classes.push('new-discovery');
        }
        div.className = classes.join(' ');
        div.dataset.canvasId = canvasItem.id;
        div.style.left = canvasItem.x + 'px';
        div.style.top = canvasItem.y + 'px';

        div.innerHTML = `
            <div class="canvas-item-icon">
                ${this.getItemIconHtml(canvasItem.item)}
            </div>
            <div class="canvas-item-name">${canvasItem.item.name}</div>
        `;

        this.fusionCanvasEl.appendChild(div);
    }

    handleCanvasMouseDown(e) {
        const canvasItemEl = e.target.closest('.canvas-item');
        if (!canvasItemEl) {
            // Spawn item from inventory if dropped on empty space
            if (e.dataTransfer) return;
            return;
        }

        const canvasId = parseInt(canvasItemEl.dataset.canvasId);
        const canvasItem = this.canvasItems.find(
            (item) => item.id === canvasId
        );

        if (!canvasItem) return;

        // Start dragging
        this.draggedItem = canvasItem;
        this.draggedItemEl = canvasItemEl;

        const rect = canvasItemEl.getBoundingClientRect();
        const canvasRect = this.fusionCanvasEl.getBoundingClientRect();

        this.dragOffset = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };

        canvasItemEl.classList.add('dragging');
    }

    handleCanvasMouseMove(e) {
        if (!this.draggedItem || !this.draggedItemEl) return;

        const canvasRect = this.fusionCanvasEl.getBoundingClientRect();
        const x =
            e.clientX -
            canvasRect.left -
            this.dragOffset.x +
            this.fusionCanvasEl.scrollLeft;
        const y =
            e.clientY -
            canvasRect.top -
            this.dragOffset.y +
            this.fusionCanvasEl.scrollTop;

        this.draggedItem.x = Math.max(0, x);
        this.draggedItem.y = Math.max(0, y);

        this.draggedItemEl.style.left = this.draggedItem.x + 'px';
        this.draggedItemEl.style.top = this.draggedItem.y + 'px';

        // Check for fusion target
        this.checkFusionTarget(e);
    }

    handleCanvasMouseUp(e) {
        if (!this.draggedItem || !this.draggedItemEl) return;

        this.draggedItemEl.classList.remove('dragging');

        // Check if dropped on another item for fusion
        const targetItem = this.findItemUnderCursor(e, this.draggedItem.id);

        if (targetItem) {
            this.performFusion(
                this.draggedItem,
                targetItem,
                e.clientX,
                e.clientY
            );
        }

        // Clear fusion target highlights
        document
            .querySelectorAll('.canvas-item.fusion-target')
            .forEach((el) => {
                el.classList.remove('fusion-target');
            });

        this.draggedItem = null;
        this.draggedItemEl = null;
    }

    checkFusionTarget(e) {
        const targetItem = this.findItemUnderCursor(e, this.draggedItem.id);

        // Clear previous highlights
        document
            .querySelectorAll('.canvas-item.fusion-target')
            .forEach((el) => {
                el.classList.remove('fusion-target');
            });

        if (targetItem) {
            const targetEl = document.querySelector(
                `[data-canvas-id="${targetItem.id}"]`
            );
            if (targetEl) {
                targetEl.classList.add('fusion-target');
            }
        }
    }

    findItemUnderCursor(e, excludeId) {
        const canvasRect = this.fusionCanvasEl.getBoundingClientRect();
        const x = e.clientX - canvasRect.left + this.fusionCanvasEl.scrollLeft;
        const y = e.clientY - canvasRect.top + this.fusionCanvasEl.scrollTop;

        for (const item of this.canvasItems) {
            if (item.id === excludeId) continue;

            const itemEl = document.querySelector(
                `[data-canvas-id="${item.id}"]`
            );
            if (!itemEl) continue;

            const rect = itemEl.getBoundingClientRect();
            const itemX = item.x;
            const itemY = item.y;
            const itemW = rect.width;
            const itemH = rect.height;

            if (
                x >= itemX &&
                x <= itemX + itemW &&
                y >= itemY &&
                y <= itemY + itemH
            ) {
                return item;
            }
        }

        return null;
    }

    performFusion(item1, item2, cursorX, cursorY) {
        // Find fusion recipe (bidirectional)
        const recipe = this.findFusionRecipe(item1.itemId, item2.itemId);

        let resultItem;
        let isNewDiscovery = false;

        if (!recipe) {
            // Invalid fusion - spawn the first item back
            console.log(
                '❌ No fusion found for',
                item1.item.name,
                '+',
                item2.item.name,
                '→ Returning',
                item1.item.name
            );
            resultItem = item1.item;
        } else {
            // Valid fusion - get result item
            resultItem = this.items.find((item) => item.id === recipe.result);
            if (!resultItem) return;

            // Check if new discovery
            isNewDiscovery = !this.discoveredItems.has(resultItem.id);
            if (isNewDiscovery) {
                this.discoveredItems.add(resultItem.id);
                this.renderInventory();
                this.updateStats();
            }

            console.log(
                `✨ Fusion: ${item1.item.name} + ${item2.item.name} = ${resultItem.name}`,
                isNewDiscovery ? '(NEW!)' : ''
            );
        }

        // Remove both items from canvas with fast animation
        this.removeCanvasItem(item1.id);
        this.removeCanvasItem(item2.id);

        // Spawn result at fusion location immediately after removal starts
        const canvasRect = this.fusionCanvasEl.getBoundingClientRect();
        const resultX =
            cursorX - canvasRect.left + this.fusionCanvasEl.scrollLeft - 50;
        const resultY =
            cursorY - canvasRect.top + this.fusionCanvasEl.scrollTop - 20;

        // Delay spawn slightly to sync with removal animation
        setTimeout(() => {
            this.spawnItemOnCanvas(
                resultItem,
                resultX,
                resultY,
                isNewDiscovery
            );
        }, 150);
    }

    findFusionRecipe(id1, id2) {
        return this.fusions.find(
            (fusion) =>
                (fusion.a === id1 && fusion.b === id2) ||
                (fusion.a === id2 && fusion.b === id1)
        );
    }

    removeCanvasItem(canvasId) {
        const index = this.canvasItems.findIndex(
            (item) => item.id === canvasId
        );
        if (index !== -1) {
            this.canvasItems.splice(index, 1);
        }

        const itemEl = document.querySelector(`[data-canvas-id="${canvasId}"]`);
        if (itemEl) {
            itemEl.classList.add('fusion-explode');
            // Fast removal animation for instant fusion feel
            setTimeout(() => itemEl.remove(), 250);
        }
    }

    updateStats() {
        this.discoveryCountEl.textContent = `${this.discoveredItems.size} / ${this.items.length}`;
    }

    clearCanvas() {
        // Remove all items from canvas with animation
        const itemsToRemove = [...this.canvasItems];
        itemsToRemove.forEach((item, index) => {
            setTimeout(() => {
                this.removeCanvasItem(item.id);
            }, index * 50); // Staggered animation
        });

        console.log('🗑️ Canvas cleared!');
    }
}

// Handle drag from inventory to canvas
document.addEventListener('DOMContentLoaded', () => {
    window.game = new ParticleFusionGame();

    // Allow dropping on canvas
    const canvas = document.getElementById('fusionCanvas');

    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });

    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        const itemId = e.dataTransfer.getData('text/plain');
        const item = game.items.find((i) => i.id === itemId);

        if (!item) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left + canvas.scrollLeft - 50;
        const y = e.clientY - rect.top + canvas.scrollTop - 20;

        game.spawnItemOnCanvas(item, x, y);
    });

    // Theme Toggle Button
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    let isDarkTheme = true;

    themeToggleBtn.addEventListener('click', () => {
        isDarkTheme = !isDarkTheme;
        document.body.classList.toggle('light-theme');
        themeToggleBtn.textContent = isDarkTheme ? '🌙' : '☀️';
        themeToggleBtn.title = isDarkTheme ? 'Toggle Theme' : 'Toggle Theme';

        // Update particle colors
        if (window.particleSystem) {
            window.particleSystem.particles.forEach((p) => {
                const colors = window.particleSystem.getColors();
                p.color = colors[Math.floor(Math.random() * colors.length)];
            });

            const orbitColor = window.particleSystem.getOrbitingColor();
            window.particleSystem.orbitingParticles.forEach((p) => {
                p.color = orbitColor;
            });
        }

        console.log(`🎨 Theme switched to ${isDarkTheme ? 'dark' : 'light'}`);
    });

    // Clear Canvas Button
    const clearCanvasBtn = document.getElementById('clearCanvasBtn');

    clearCanvasBtn.addEventListener('click', () => {
        if (game.canvasItems.length === 0) {
            console.log('⚠️ Canvas is already empty');
            return;
        }

        // Add confirmation animation
        clearCanvasBtn.style.transform = 'scale(0.9) rotate(-10deg)';
        setTimeout(() => {
            clearCanvasBtn.style.transform = '';
        }, 200);

        game.clearCanvas();
    });

    // Save Progress Button - Open modal for named save
    const saveProgressBtn = document.getElementById('saveProgressBtn');

    saveProgressBtn.addEventListener('click', () => {
        modal.classList.add('active');
        renderSavesList();
        // Focus on save name input
        setTimeout(() => saveNameInput.focus(), 100);
    });

    // Load Progress Button - Open modal
    const loadProgressBtn = document.getElementById('loadProgressBtn');
    const modal = document.getElementById('saveLoadModal');
    const closeModalBtn = document.getElementById('closeModal');
    const saveNameInput = document.getElementById('saveName');
    const saveNewBtn = document.getElementById('saveNewBtn');
    const savesList = document.getElementById('savesList');

    loadProgressBtn.addEventListener('click', () => {
        modal.classList.add('active');
        renderSavesList();
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Save new named save
    saveNewBtn.addEventListener('click', async () => {
        const saveName = saveNameInput.value.trim();
        if (!saveName) {
            showNotification('⚠️ Please enter a save name!', '#ef4444');
            return;
        }

        const success = await game.saveGame(saveName);
        if (success) {
            saveNameInput.value = '';
            await renderSavesList();
            showNotification(`💾 Saved as "${saveName}"!`, 'var(--neon-blue)');
        } else {
            showNotification('⚠️ Failed to save', '#ef4444');
        }
    });

    // Enter key to save
    saveNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveNewBtn.click();
        }
    });

    async function renderSavesList() {
        const saves = await game.getAllSaves();
        const saveNames = Object.keys(saves);

        if (saveNames.length === 0) {
            savesList.innerHTML =
                '<div class="empty-saves">📁 No saved games yet. Create one above!</div>';
            return;
        }

        savesList.innerHTML = '';

        // Sort by timestamp (newest first)
        saveNames.sort((a, b) => saves[b].timestamp - saves[a].timestamp);

        saveNames.forEach((saveName) => {
            const save = saves[saveName];
            const date = new Date(save.timestamp);
            const dateStr = date.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });

            const slot = document.createElement('div');
            slot.className = 'save-slot';
            slot.innerHTML = `
                <div class="save-info">
                    <div class="save-name">${saveName}</div>
                    <div class="save-details">${save.itemCount} items • ${dateStr}</div>
                </div>
                <div class="save-actions">
                    <button class="btn-load" data-save="${saveName}">Load</button>
                    <button class="btn-delete" data-save="${saveName}">Delete</button>
                </div>
            `;

            // Load button
            slot.querySelector('.btn-load').addEventListener(
                'click',
                async () => {
                    const success = await game.loadSave(saveName);
                    if (success) {
                        game.renderInventory();
                        game.updateStats();
                        modal.classList.remove('active');
                        showNotification(
                            `📂 Loaded "${saveName}"!`,
                            'var(--neon-green)'
                        );
                    } else {
                        showNotification('⚠️ Failed to load', '#ef4444');
                    }
                }
            );

            // Delete button
            slot.querySelector('.btn-delete').addEventListener(
                'click',
                async () => {
                    if (confirm(`Delete save "${saveName}"?`)) {
                        const success = await game.deleteSave(saveName);
                        if (success) {
                            await renderSavesList();
                            showNotification(
                                `🗑️ Deleted "${saveName}"`,
                                '#ef4444'
                            );
                        } else {
                            showNotification('⚠️ Failed to delete', '#ef4444');
                        }
                    }
                }
            );

            savesList.appendChild(slot);
        });
    }

    function showNotification(message, color) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `position: fixed; bottom: 120px; right: 20px; background: ${color}; color: var(--bg-dark); padding: 12px 20px; border-radius: 8px; font-weight: bold; z-index: 10000; animation: fadeInOut 2s ease-in-out;`;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 2000);
    }
});
