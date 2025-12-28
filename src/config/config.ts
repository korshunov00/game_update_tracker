import { config } from 'dotenv';

config();

if (!process.env.TELEGRAM_BOT_TOKEN) {
    throw new Error('TELEGRAM_BOT_TOKEN environment variable is required');
}

if (!process.env.TELEGRAM_USER_ID) {
    throw new Error('TELEGRAM_USER_ID environment variable is required');
}

export const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
export const TELEGRAM_USER_ID = process.env.TELEGRAM_USER_ID;
export const CHECK_INTERVAL = 60000; // 60 seconds

// Steam API endpoints for getting app news
export const STEAM_API_BASE = 'https://api.steampowered.com';
export const CS2_APP_ID = '730'; // Counter-Strike 2
export const DOTA2_APP_ID = '570'; // Dota 2

// Cache for sent updates (to prevent duplicates)
export const SENT_UPDATES_CACHE_FILE = './sent_updates.json';