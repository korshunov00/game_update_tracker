# Game Update Tracker - Полная документация

## 📋 Краткое описание проекта

**Game Update Tracker** - это Node.js приложение на TypeScript, которое автоматически отслеживает обновления в играх CS2 и Dota 2 каждые 60 секунд и отправляет уведомления в Telegram бот.

### Ключевые особенности:
✅ Проверка обновлений каждые 60 секунд
✅ Интеграция с Steam API для получения реальных обновлений
✅ Отправка уведомлений в личный Telegram чат
✅ Кэширование отправленных обновлений (предотвращение дубликатов)
✅ Логирование всех событий
✅ Готово для 24/7 работы на сервере
✅ Нет необходимости в БД

---

## 🚀 Быстрый старт (5 минут)

### Локальное тестирование:
```bash
npm install
cp .env.example .env
# Отредактируйте .env с вашими Telegram данными
npm start
```

### Деплой на сервер:
```bash
ssh root@your_server
cd ~
git clone <your-repo> game-update-tracker
cd game-update-tracker
npm install --production
cat > .env << EOF
TELEGRAM_BOT_TOKEN=your_token
TELEGRAM_USER_ID=your_id
EOF
sudo npm install -g pm2
pm2 start "npm start" --name "game-update-tracker"
pm2 startup && pm2 save
```

---

## 📁 Структура проекта

```
game-update-tracker/
├── src/
│   ├── index.ts                    # Точка входа, главная логика
│   ├── config/
│   │   └── config.ts               # Конфигурация, переменные окружения
│   ├── services/
│   │   ├── cs2Tracker.ts           # Получение обновлений CS2 из Steam API
│   │   ├── dota2Tracker.ts         # Получение обновлений Dota 2 из Steam API
│   │   ├── updateChecker.ts        # Основная логика проверки и кэширования
│   │   └── telegramNotifier.ts     # Отправка сообщений в Telegram
│   ├── types/
│   │   └── index.ts                # TypeScript интерфейсы
│   └── utils/
│       └── logger.ts               # Система логирования
├── .env.example                    # Пример переменных окружения
├── .gitignore                      # Файлы, не коммитимые в git
├── package.json                    # Зависимости проекта
├── tsconfig.json                   # Конфигурация TypeScript
├── README.md                       # Полная документация
├── DEPLOYMENT.md                   # Гайд по деплою
└── QUICKSTART.md                   # Быстрый старт
```

---

## 🔧 Технологический стек

| Компонент | Описание |
|-----------|---------|
| **Node.js** | Runtime для JavaScript/TypeScript |
| **TypeScript** | Строгая типизация на JavaScript |
| **Axios** | HTTP клиент для запросов к Steam API |
| **node-telegram-bot-api** | Библиотека для работы с Telegram Bot API |
| **dotenv** | Загрузка переменных окружения из .env файла |

---

## 📋 Переменные окружения

```env
# Telegram Bot Token (получить от @BotFather)
TELEGRAM_BOT_TOKEN=1234567890:ABCDEFGHijklmnopqrstuvwxyz_1234567890

# Ваш Telegram User ID (получить от @userinfobot)
TELEGRAM_USER_ID=123456789
```

---

## 🔄 Как это работает

### Цикл обновлений:

```
┌─────────────────────────────────────────────────────────┐
│              Запуск приложения                           │
│                                                          │
│  1. Инициализация Telegram бота                          │
│  2. Загрузка кэша отправленных обновлений               │
│  3. Первая проверка обновлений                          │
└─────────────┬───────────────────────────────────────────┘
              │
              ↓
┌─────────────────────────────────────────────────────────┐
│              Каждые 60 секунд:                          │
│                                                          │
│  1. Запрос к Steam API (CS2 + Dota 2)                   │
│  2. Проверка кэша отправленных обновлений              │
│  3. Для новых обновлений:                               │
│     - Отправка сообщения в Telegram                    │
│     - Добавление в кэш                                 │
│     - Сохранение кэша в файл                           │
└─────────────────────────────────────────────────────────┘
```

### Пример потока данных:

```
Steam API
   ↓
   └→ CS2: [Обновление 1, Обновление 2, ...]
   └→ Dota 2: [Обновление 1, ...]
   ↓
Update Checker
   ├→ Загрузить sent_updates.json
   ├→ Для каждого обновления:
   │  ├→ Есть ли в кэше?
   │  │  └→ ДА: пропустить
   │  │  └→ НЕТ: отправить в Telegram
   │  └→ Добавить в кэш
   ├→ Сохранить кэш в sent_updates.json
   ↓
Telegram Bot → Ваша личная переписка
```

---

## 📤 Формат Telegram сообщения

```
🎮 CS2

📝 Обновление: Counter-Strike 2 Update - December 27

📖 Описание:
Fixed various gameplay issues
Improved performance on low-end systems
Updated weapon balance

⏰ Время: 27.12.2025 15:30:45
🔗 Подробнее
```

---

## 🛠️ Командные команды

### Локальная разработка:
```bash
npm install                 # Установка зависимостей
npm start                   # Запуск сервиса
npm run build              # Компиляция TypeScript в JavaScript
```

### На сервере с PM2:
```bash
pm2 start "npm start" --name "game-update-tracker"
pm2 stop game-update-tracker
pm2 restart game-update-tracker
pm2 logs game-update-tracker
pm2 delete game-update-tracker
```

### На сервере с systemd:
```bash
sudo systemctl start game-update-tracker
sudo systemctl stop game-update-tracker
sudo systemctl restart game-update-tracker
sudo systemctl status game-update-tracker
sudo journalctl -u game-update-tracker -f
```

---

## 📊 Steam API Endpoints

Приложение использует следующие Steam API endpoints:

```
GET https://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/

Параметры:
- appid: 730 (CS2) или 570 (Dota 2)
- count: 5 (количество новостей)
- maxlength: 500 (максимальная длина описания)
- format: json
```

---

## 🔐 Безопасность

- ✅ `.env` файл **не коммитится** в git (добавлен в `.gitignore`)
- ✅ Переменные окружения хранятся только на сервере
- ✅ No external database required
- ✅ Telegram токен передается только через защищенный API

---

## 📝 Логирование

Формат логов:
```
[ISO_TIMESTAMP] [LEVEL] MESSAGE [DATA]

Пример:
[2025-12-27T15:30:45.123Z] [INFO] Starting Game Update Tracker service...
[2025-12-27T15:30:45.456Z] [ERROR] Error fetching CS2 updates: Network error
[2025-12-27T15:30:50.345Z] [DEBUG] Found 2 CS2 updates
```

Уровни логирования:
- **INFO** - Информационные сообщения (нормальная работа)
- **ERROR** - Ошибки
- **DEBUG** - Отладочная информация
- **WARN** - Предупреждения

---

## 🐛 Поиск и устранение неисправностей

### Проблема: Бот не отправляет сообщения

**Решение:**
1. Проверьте `.env` файл: `cat .env`
2. Убедитесь что TELEGRAM_BOT_TOKEN и TELEGRAM_USER_ID не пусты
3. Проверьте логи: `pm2 logs game-update-tracker`
4. Убедитесь что бот вам написал хотя бы один раз

### Проблема: Сервис не запускается

**Решение:**
1. Проверьте что Node.js установлен: `node --version`
2. Проверьте зависимости: `npm install`
3. Посмотрите ошибки: `npm start`

### Проблема: Проверка не происходит

**Решение:**
1. Проверьте интернет соединение
2. Убедитесь что сервис запущен: `pm2 status`
3. Посмотрите логи для ошибок Steam API

---

## 📈 Мониторинг

### Проверка статуса сервиса:

```bash
# С PM2
pm2 status
pm2 monit

# Вручную
ps aux | grep "npm start"

# Сетевое соединение
netstat -tulpn | grep npm
```

### Проверка логов:

```bash
# PM2
pm2 logs game-update-tracker --lines 100

# Systemd
journalctl -u game-update-tracker -n 100

# По времени
journalctl -u game-update-tracker --since "2 hours ago"
```

---

## 🔄 Обновление приложения

```bash
cd ~/game-update-tracker
git pull origin main          # Получить новую версию
npm install                   # Обновить зависимости
pm2 restart game-update-tracker  # Перезагрузить сервис
pm2 logs game-update-tracker  # Проверить логи
```

---

## 📞 Поддержка и улучшения

Если у вас возникли вопросы:

1. ✅ Посмотрите логи
2. ✅ Проверьте переменные окружения
3. ✅ Убедитесь что интернет соединение работает
4. ✅ Проверьте that Steam API доступен
5. ✅ Перезагрузите сервис

---

## ✅ Что включено в проект

- [x] Полная TypeScript типизация
- [x] Steam API интеграция (CS2 + Dota 2)
- [x] Telegram Bot интеграция
- [x] Система кэширования обновлений
- [x] Логирование всех событий
- [x] Конфигурация через .env
- [x] Graceful shutdown обработка
- [x] PM2 конфигурация
- [x] Systemd конфигурация
- [x] Полная документация
- [x] Примеры команд

---

## 📦 Зависимости

```json
{
  "dependencies": {
    "axios": "^1.4.0",               // HTTP клиент
    "node-telegram-bot-api": "^0.60.0",  // Telegram API
    "dotenv": "^16.0.3"              // Переменные окружения
  },
  "devDependencies": {
    "typescript": "^4.4.4",          // Компилятор TypeScript
    "ts-node": "^10.4.0",            // Запуск TypeScript
    "@types/node": "^18.0.0"         // Типы Node.js
  }
}
```

---

## 🎯 Что дальше?

1. ✅ Установить все зависимости: `npm install`
2. ✅ Создать `.env` файл с вашими Telegram данными
3. ✅ Протестировать локально: `npm start`
4. ✅ Убедитесь что уведомления приходят в Telegram
5. ✅ Залейте на GitHub
6. ✅ Деплойте на Timeweb используя инструкции в DEPLOYMENT.md
7. ✅ Проверьте что сервис работает 24/7

---

## 📄 Лицензия

MIT - Используйте свободно!

---

**Проект готов к использованию! 🚀**
