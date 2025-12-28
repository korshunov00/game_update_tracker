import axios from 'axios';
import { Update } from '../types/index';
import { logInfo, logError, logDebug, logWarn } from '../utils/logger';
import { STEAM_API_BASE, DOTA2_APP_ID } from '../config/config';

interface SteamNewsItem {
    gid: string;
    title: string;
    url: string;
    is_external_url: boolean;
    author: string;
    contents: string;
    feedlabel: string;
    date: number;
    feedtype: number;
}

interface SteamNewsResponse {
    appnews: {
        appid: number;
        newsitems: SteamNewsItem[];
        count: number;
    };
}

export async function fetchDota2Updates(): Promise<Update[]> {
    try {
        logDebug('Fetching Dota 2 updates from Steam API...');

        const response = await axios.get<SteamNewsResponse>(
            `${STEAM_API_BASE}/ISteamNews/GetNewsForApp/v0002/`,
            {
                params: {
                    appid: DOTA2_APP_ID,
                    count: 5,
                    maxlength: 500,
                    format: 'json'
                },
                timeout: 10000
            }
        );

        if (!response.data.appnews || !response.data.appnews.newsitems) {
            logWarn('No Dota 2 news items found');
            return [];
        }

        const updates: Update[] = response.data.appnews.newsitems.map((item: SteamNewsItem) => ({
            game: 'Dota 2',
            title: item.title,
            description: item.contents.substring(0, 1000), // Limit description length
            date: new Date(item.date * 1000),
            url: item.url
        }));

        logInfo(`Found ${updates.length} Dota 2 updates`);
        return updates;
    } catch (error) {
        logError('Error fetching Dota 2 updates:', error);
        return [];
    }
}