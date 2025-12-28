import * as fs from 'fs';
import * as path from 'path';
import { Update, SentUpdate } from '../types/index';
import { fetchCS2Updates } from './cs2Tracker';
import { fetchDota2Updates } from './dota2Tracker';
import { sendUpdateNotification } from './telegramNotifier';
import { logInfo, logError, logDebug } from '../utils/logger';
import { SENT_UPDATES_CACHE_FILE } from '../config/config';

let sentUpdatesCache: Map<string, number> = new Map();

// Load sent updates from cache file
function loadSentUpdatesCache(): void {
    try {
        if (fs.existsSync(SENT_UPDATES_CACHE_FILE)) {
            const data = fs.readFileSync(SENT_UPDATES_CACHE_FILE, 'utf-8');
            const parsed: SentUpdate[] = JSON.parse(data);
            sentUpdatesCache.clear();
            parsed.forEach(item => {
                const key = `${item.game}-${item.title}`;
                sentUpdatesCache.set(key, item.timestamp);
            });
            logDebug(`Loaded ${sentUpdatesCache.size} sent updates from cache`);
        }
    } catch (error) {
        logError('Error loading sent updates cache:', error);
    }
}

// Save sent updates to cache file
function saveSentUpdatesCache(): void {
    try {
        const data: SentUpdate[] = Array.from(sentUpdatesCache.entries()).map(([key, timestamp]) => {
            const [game, ...titleParts] = key.split('-');
            return {
                game,
                title: titleParts.join('-'),
                timestamp
            };
        });
        fs.writeFileSync(SENT_UPDATES_CACHE_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        logError('Error saving sent updates cache:', error);
    }
}

// Check if update has been sent before
function isUpdateAlreadySent(update: Update): boolean {
    const key = `${update.game}-${update.title}`;
    return sentUpdatesCache.has(key);
}

// Mark update as sent
function markUpdateAsSent(update: Update): void {
    const key = `${update.game}-${update.title}`;
    sentUpdatesCache.set(key, Date.now());
    saveSentUpdatesCache();
}

export async function checkForUpdates(): Promise<void> {
    try {
        logInfo('Starting update check...');

        // Fetch updates from both games
        const [cs2Updates, dota2Updates] = await Promise.all([
            fetchCS2Updates(),
            fetchDota2Updates()
        ]);

        const allUpdates = [...cs2Updates, ...dota2Updates];
        logDebug(`Total updates fetched: ${allUpdates.length}`);

        // Filter and send new updates
        for (const update of allUpdates) {
            if (!isUpdateAlreadySent(update)) {
                try {
                    await sendUpdateNotification(update);
                    markUpdateAsSent(update);
                    logInfo(`New update sent: ${update.game} - ${update.title}`);
                } catch (error) {
                    logError(`Failed to send notification for ${update.game}:`, error);
                }
            } else {
                logDebug(`Update already sent: ${update.game} - ${update.title}`);
            }
        }

        logInfo('Update check completed');
    } catch (error) {
        logError('Error during update check:', error);
    }
}

// Initialize cache on startup
export function initializeUpdateChecker(): void {
    loadSentUpdatesCache();
    logInfo('Update checker initialized');
}