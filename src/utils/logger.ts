enum LogLevel {
    INFO = 'INFO',
    ERROR = 'ERROR',
    DEBUG = 'DEBUG',
    WARN = 'WARN'
}

const formatTimestamp = (date: Date): string => {
    return date.toISOString();
};

const formatLog = (level: LogLevel, message: string, data?: any): string => {
    const timestamp = formatTimestamp(new Date());
    if (data) {
        return `[${timestamp}] [${level}] ${message} ${JSON.stringify(data)}`;
    }
    return `[${timestamp}] [${level}] ${message}`;
};

export const logInfo = (message: string, data?: any): void => {
    console.log(formatLog(LogLevel.INFO, message, data));
};

export const logError = (message: string, error?: any): void => {
    console.error(formatLog(LogLevel.ERROR, message, error));
};

export const logDebug = (message: string, data?: any): void => {
    console.log(formatLog(LogLevel.DEBUG, message, data));
};

export const logWarn = (message: string, data?: any): void => {
    console.warn(formatLog(LogLevel.WARN, message, data));
};