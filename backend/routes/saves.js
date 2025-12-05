const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all saves for a player
router.get('/:playerId', async (req, res) => {
    try {
        const { playerId } = req.params;

        const [rows] = await pool.query(
            'SELECT save_name, item_count, created_at, updated_at FROM game_saves WHERE player_id = ? ORDER BY updated_at DESC',
            [playerId]
        );

        res.json({
            success: true,
            saves: rows,
        });
    } catch (error) {
        console.error('Error fetching saves:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch saves',
            message: error.message,
        });
    }
});

// Named save
router.post('/:playerId/named', async (req, res) => {
    try {
        const { playerId } = req.params;
        const {
            saveName,
            discoveredItems,
            canvasItems,
            nextCanvasId,
            itemCount,
        } = req.body;

        if (!saveName || saveName.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Save name is required',
            });
        }

        await pool.query(
            `INSERT INTO game_saves (player_id, save_name, discovered_items, canvas_items, next_canvas_id, item_count)
             VALUES (?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE 
                discovered_items = VALUES(discovered_items),
                canvas_items = VALUES(canvas_items),
                next_canvas_id = VALUES(next_canvas_id),
                item_count = VALUES(item_count)`,
            [
                playerId,
                saveName,
                JSON.stringify(discoveredItems),
                JSON.stringify(canvasItems),
                nextCanvasId,
                itemCount,
            ]
        );

        res.json({
            success: true,
            message: `Saved as "${saveName}"`,
        });
    } catch (error) {
        console.error('Error saving game:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to save game',
            message: error.message,
        });
    }
});

// Load named save
router.get('/:playerId/load/:saveName', async (req, res) => {
    try {
        const { playerId, saveName } = req.params;

        const [rows] = await pool.query(
            'SELECT discovered_items, canvas_items, next_canvas_id, item_count FROM game_saves WHERE player_id = ? AND save_name = ?',
            [playerId, saveName]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Save not found',
            });
        }

        res.json({
            success: true,
            data: {
                discoveredItems: JSON.parse(rows[0].discovered_items),
                canvasItems: JSON.parse(rows[0].canvas_items),
                nextCanvasId: rows[0].next_canvas_id,
                itemCount: rows[0].item_count,
            },
        });
    } catch (error) {
        console.error('Error loading save:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to load save',
            message: error.message,
        });
    }
});

// Delete named save
router.delete('/:playerId/:saveName', async (req, res) => {
    try {
        const { playerId, saveName } = req.params;

        const [result] = await pool.query(
            'DELETE FROM game_saves WHERE player_id = ? AND save_name = ?',
            [playerId, saveName]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Save not found',
            });
        }

        res.json({
            success: true,
            message: `Deleted save "${saveName}"`,
        });
    } catch (error) {
        console.error('Error deleting save:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete save',
            message: error.message,
        });
    }
});

module.exports = router;
