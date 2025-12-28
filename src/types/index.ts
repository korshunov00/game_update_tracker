export interface Update {
    game: 'CS2' | 'Dota 2';
    title: string;
    description: string;
    date: Date;
    url?: string;
}

export interface TelegramConfig {
    botToken: string;
    userId: string;
}

export interface UpdateChecker {
    checkForUpdates(): Promise<Update[]>;
}

export interface Notifier {
    sendNotification(update: Update): Promise<void>;
}

export interface SentUpdate {
    game: string;
    title: string;
    timestamp: number;
}