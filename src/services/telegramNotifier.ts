import TelegramBot from 'node-telegram-bot-api';
import { Update } from '../types/index';
import { logInfo, logError, logDebug } from '../utils/logger';
import { TELEGRAM_BOT_TOKEN, TELEGRAM_USER_ID } from '../config/config';

let bot: TelegramBot | null = null;

export function initializeTelegramBot(): TelegramBot {
    if (!bot) {
        bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: false });
        logInfo('Telegram bot initialized');
    }
    return bot;
}

export async function sendUpdateNotification(update: Update): Promise<void> {
    try {
        if (!bot) {
            bot = initializeTelegramBot();
        }

        const message = `
🎮 <b>${update.game}</b>

📝 <b>Обновление:</b> ${update.title}

📖 <b>Описание:</b>
${update.description}

⏰ <b>Время:</b> ${update.date.toLocaleString('ru-RU')}
${update.url ? `\n🔗 <a href="${update.url}">Подробнее</a>` : ''}
        `.trim();

        await bot.sendMessage(TELEGRAM_USER_ID, message, {
            parse_mode: 'HTML',
            disable_web_page_preview: true
        });

        logInfo(`Notification sent for ${update.game}: ${update.title}`);
    } catch (error) {
        logError('Error sending Telegram notification:', error);
    }
}

export function getTelegramBot(): TelegramBot {
    if (!bot) {
        bot = initializeTelegramBot();
    }
    return bot;
}