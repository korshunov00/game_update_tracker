# Game Update Tracker

Сервис для отслеживания обновлений в CS2 и Dota 2 с автоматическими уведомлениями в Telegram.

## Возможности

- 🔄 Проверка обновлений каждые 60 секунд
- 🎮 Поддержка CS2 (Counter-Strike 2) и Dota 2
- 📤 Отправка уведомлений в Telegram
- 💾 Кэширование отправленных обновлений (предотвращение дубликатов)
- 📝 Подробное логирование
- 🚀 Готово к деплою на Ubuntu сервер

## Требования

- Node.js 14+
- npm или yarn
- Telegram Bot Token (получить от [@BotFather](https://t.me/botfather))
- Ваш Telegram User ID

## Установка

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd game-update-tracker
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка переменных окружения

Создайте `.env` файл, скопировав `.env.example`:

```bash
cp .env.example .env
```

Отредактируйте `.env` и добавьте ваши данные:

```env
# Получите токен у @BotFather в Telegram
TELEGRAM_BOT_TOKEN=your_bot_token_here

# Получите свой User ID, отправив /start @userinfobot
TELEGRAM_USER_ID=your_user_id_here
```

**Как получить Telegram Bot Token:**
1. Напишите [@BotFather](https://t.me/botfather) в Telegram
2. Отправьте команду `/newbot`
3. Следуйте инструкциям и получите токен

**Как получить свой Telegram User ID:**
1. Напишите [@userinfobot](https://t.me/userinfobot) в Telegram
2. Отправьте `/start`
3. Вы получите свой User ID

### 4. Локальный запуск

```bash
npm start
```

## Деплой на Ubuntu (Timeweb)

### Подготовка сервера

1. **Подключитесь к серверу по SSH:**

```bash
ssh root@your_server_ip
```

2. **Установите Node.js:**

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Установите git (если его нет):**

```bash
sudo apt-get install -y git
```

### Развёртывание приложения

1. **Клонируйте репозиторий в домашнюю папку:**

```bash
cd ~
git clone <repository-url> game-update-tracker
cd game-update-tracker
```

2. **Установите зависимости:**

```bash
npm install --production
```

3. **Создайте `.env` файл:**

```bash
nano .env
```

Вставьте следующий контент (замените на ваши значения):

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_USER_ID=your_user_id_here
```

Сохраните файл (Ctrl+X, Y, Enter).

### Запуск с использованием PM2 (рекомендуется)

1. **Установите PM2 глобально:**

```bash
sudo npm install -g pm2
```

2. **Запустите приложение через PM2:**

```bash
pm2 start "npm start" --name "game-update-tracker"
```

3. **Настройте автозагрузку при перезагрузке сервера:**

```bash
pm2 startup
pm2 save
```

4. **Проверьте статус:**

```bash
pm2 status
pm2 logs game-update-tracker
```

### Альтернатива: Запуск с помощью systemd

1. **Создайте systemd service file:**

```bash
sudo nano /etc/systemd/system/game-update-tracker.service
```

2. **Добавьте содержимое:**

```ini
[Unit]
Description=Game Update Tracker Service
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/root/game-update-tracker
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

3. **Включите и запустите сервис:**

```bash
sudo systemctl daemon-reload
sudo systemctl enable game-update-tracker
sudo systemctl start game-update-tracker
```

4. **Проверьте статус:**

```bash
sudo systemctl status game-update-tracker
```

## Использование

После запуска сервис автоматически:
1. Проверяет обновления в Steam API для CS2 и Dota 2
2. Сравнивает с кэшем отправленных обновлений
3. Отправляет новые обновления в Telegram
4. Повторяет процесс каждые 60 секунд

Вы будете получать сообщения в Telegram в формате:

```
🎮 CS2

📝 Обновление: Patch 1.0.5

📖 Описание:
- Исправлены баги звука
- Оптимизирована производительность
- Добавлены новые скины

⏰ Время: 27.12.2025 15:30:45
```

## Логирование

Логи выводятся в консоль со следующей информацией:
- Временная метка (ISO format)
- Уровень логирования (INFO, ERROR, DEBUG, WARN)
- Сообщение
- Дополнительные данные (при необходимости)

## Структура проекта

```
game-update-tracker/
├── src/
│   ├── index.ts                 # Точка входа
│   ├── config/
│   │   └── config.ts            # Конфигурация и переменные окружения
│   ├── services/
│   │   ├── cs2Tracker.ts        # Отслеживание CS2
│   │   ├── dota2Tracker.ts      # Отслеживание Dota 2
│   │   ├── updateChecker.ts     # Основная логика проверок
│   │   └── telegramNotifier.ts  # Отправка уведомлений
│   ├── types/
│   │   └── index.ts             # TypeScript типы
│   └── utils/
│       └── logger.ts            # Логирование
├── sent_updates.json            # Кэш отправленных обновлений (создаётся автоматически)
├── .env.example                 # Пример переменных окружения
├── package.json                 # Зависимости проекта
├── tsconfig.json                # Конфигурация TypeScript
└── README.md                    # Документация

```

## Отладка

Для просмотра логов:

**С использованием PM2:**
```bash
pm2 logs game-update-tracker
```

**С использованием systemd:**
```bash
sudo journalctl -u game-update-tracker -f
```

## Возможные проблемы

### Бот не отправляет сообщения

1. Убедитесь, что `TELEGRAM_BOT_TOKEN` и `TELEGRAM_USER_ID` правильно установлены в `.env`
2. Проверьте, что бот имеет право отправлять сообщения
3. Просмотрите логи для ошибок

### Проверка не происходит

1. Убедитесь, что есть интернет соединение
2. Проверьте логи на ошибки подключения к Steam API
3. Убедитесь, что сервис всё ещё запущен

## Обновление приложения

```bash
cd ~/game-update-tracker
git pull origin main
npm install
pm2 restart game-update-tracker
```

## Лицензия

MIT

## Поддержка

Если у вас возникли вопросы или проблемы, проверьте логи и убедитесь, что все переменные окружения правильно настроены.