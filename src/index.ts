import { checkForUpdates, initializeUpdateChecker } from './services/updateChecker';
import { initializeTelegramBot } from './services/telegramNotifier';
import { logInfo, logError } from './utils/logger';
import { CHECK_INTERVAL } from './config/config';

const main = async () => {
    try {
        logInfo('Starting Game Update Tracker service...');

        // Initialize Telegram bot
        initializeTelegramBot();
        logInfo('Telegram bot connected');

        // Initialize update checker
        initializeUpdateChecker();

        // Perform initial check
        logInfo('Performing initial update check...');
        await checkForUpdates();

        // Schedule periodic checks every 60 seconds
        setInterval(async () => {
            await checkForUpdates();
        }, CHECK_INTERVAL);

        logInfo(`Service started successfully. Checking for updates every ${CHECK_INTERVAL / 1000} seconds.`);

        // Graceful shutdown
        process.on('SIGINT', () => {
            logInfo('Received SIGINT, shutting down gracefully...');
            process.exit(0);
        });

        process.on('SIGTERM', () => {
            logInfo('Received SIGTERM, shutting down gracefully...');
            process.exit(0);
        });
    } catch (error) {
        logError('Failed to start Game Update Tracker service:', error);
        process.exit(1);
    }
};

main();