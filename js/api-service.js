/* ===================================
   API SERVICE - Backend Integration
   Handles all API calls to MySQL backend
   =================================== */

class APIService {
    constructor() {
        this.baseURL = 'http://localhost:3000/api';
        this.playerId = this.getOrCreatePlayerId();
        this.useBackend = true; // Set to false to use localStorage only
    }

    getOrCreatePlayerId() {
        let playerId = localStorage.getItem('playerId');
        if (!playerId) {
            playerId =
                'player_' +
                Date.now() +
                '_' +
                Math.random().toString(36).substr(2, 9);
            localStorage.setItem('playerId', playerId);
        }
        return playerId;
    }

    async checkBackendConnection() {
        try {
            const response = await fetch(`${this.baseURL}/health`);
            const data = await response.json();
            return data.status === 'ok';
        } catch (error) {
            console.warn('⚠️ Backend not available, using localStorage');
            return false;
        }
    }

    // Named save to backend
    async namedSave(saveName, gameData) {
        if (!this.useBackend) {
            return this.localNamedSave(saveName, gameData);
        }

        try {
            const response = await fetch(
                `${this.baseURL}/saves/${this.playerId}/named`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ saveName, ...gameData }),
                }
            );

            const data = await response.json();

            if (data.success) {
                console.log(`💾 Saved "${saveName}" to database`);
                // Also save to localStorage as backup
                this.localNamedSave(saveName, gameData);
                return true;
            }
            return false;
        } catch (error) {
            console.error('❌ Backend save failed, using localStorage:', error);
            return this.localNamedSave(saveName, gameData);
        }
    }

    // Get all named saves
    async getAllSaves() {
        if (!this.useBackend) {
            return this.localGetAllSaves();
        }

        try {
            const response = await fetch(
                `${this.baseURL}/saves/${this.playerId}`
            );
            const data = await response.json();

            if (data.success) {
                console.log(
                    `📂 Loaded ${data.saves.length} saves from database`
                );

                // Convert to format expected by frontend
                const saves = {};
                for (const save of data.saves) {
                    // Load full save data
                    const fullSave = await this.loadNamedSave(save.save_name);
                    if (fullSave) {
                        saves[save.save_name] = {
                            ...fullSave,
                            timestamp: new Date(save.updated_at).getTime(),
                        };
                    }
                }

                // Also merge with localStorage saves
                const localSaves = this.localGetAllSaves();
                return { ...localSaves, ...saves };
            }

            return this.localGetAllSaves();
        } catch (error) {
            console.error('❌ Backend load failed, using localStorage:', error);
            return this.localGetAllSaves();
        }
    }

    // Load named save from backend
    async loadNamedSave(saveName) {
        if (!this.useBackend) {
            return this.localLoadNamedSave(saveName);
        }

        try {
            const response = await fetch(
                `${this.baseURL}/saves/${
                    this.playerId
                }/load/${encodeURIComponent(saveName)}`
            );
            const data = await response.json();

            if (data.success && data.data) {
                console.log(`📂 Loaded "${saveName}" from database`);
                return data.data;
            }

            return this.localLoadNamedSave(saveName);
        } catch (error) {
            console.error('❌ Backend load failed, using localStorage:', error);
            return this.localLoadNamedSave(saveName);
        }
    }

    // Delete named save from backend
    async deleteSave(saveName) {
        if (!this.useBackend) {
            return this.localDeleteSave(saveName);
        }

        try {
            const response = await fetch(
                `${this.baseURL}/saves/${this.playerId}/${encodeURIComponent(
                    saveName
                )}`,
                {
                    method: 'DELETE',
                }
            );
            const data = await response.json();

            if (data.success) {
                console.log(`🗑️ Deleted "${saveName}" from database`);
                // Also delete from localStorage
                this.localDeleteSave(saveName);
                return true;
            }
            return false;
        } catch (error) {
            console.error(
                '❌ Backend delete failed, using localStorage:',
                error
            );
            return this.localDeleteSave(saveName);
        }
    }

    // LocalStorage fallback methods
    localNamedSave(saveName, gameData) {
        const saves = this.localGetAllSaves();
        saves[saveName] = gameData;
        localStorage.setItem('particleFusionSaves', JSON.stringify(saves));
        return true;
    }

    localGetAllSaves() {
        const saved = localStorage.getItem('particleFusionSaves');
        return saved ? JSON.parse(saved) : {};
    }

    localLoadNamedSave(saveName) {
        const saves = this.localGetAllSaves();
        return saves[saveName] || null;
    }

    localDeleteSave(saveName) {
        const saves = this.localGetAllSaves();
        delete saves[saveName];
        localStorage.setItem('particleFusionSaves', JSON.stringify(saves));
        return true;
    }
}

// Create global API service instance
window.apiService = new APIService();
