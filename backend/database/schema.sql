-- Particle Fusion Game Database Schema
-- Run this script in MySQL to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS particle_fusion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE particle_fusion;

-- Game saves table
CREATE TABLE IF NOT EXISTS game_saves (
    id INT AUTO_INCREMENT PRIMARY KEY,
    save_name VARCHAR(100) NOT NULL,
    player_id VARCHAR(50) DEFAULT 'guest',
    discovered_items JSON NOT NULL,
    canvas_items JSON NOT NULL,
    next_canvas_id INT NOT NULL DEFAULT 0,
    item_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_player_id (player_id),
    INDEX idx_save_name (save_name),
    INDEX idx_created_at (created_at),
    UNIQUE KEY unique_player_save (player_id, save_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Auto-save table (separate for quick saves)
CREATE TABLE IF NOT EXISTS auto_saves (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_id VARCHAR(50) NOT NULL,
    discovered_items JSON NOT NULL,
    canvas_items JSON NOT NULL,
    next_canvas_id INT NOT NULL DEFAULT 0,
    item_count INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_player_autosave (player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Statistics table (optional - for leaderboard)
CREATE TABLE IF NOT EXISTS player_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_id VARCHAR(50) NOT NULL,
    total_discoveries INT DEFAULT 0,
    total_fusions INT DEFAULT 0,
    playtime_minutes INT DEFAULT 0,
    last_played TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_player_stats (player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default guest auto-save (starter items)
INSERT INTO auto_saves (player_id, discovered_items, canvas_items, item_count) 
VALUES (
    'guest',
    '["proton", "electron", "neutron", "energy", "photon"]',
    '[]',
    5
) ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;
