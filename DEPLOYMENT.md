# Быстрый гайд по деплою на Timeweb

## Что нужно сделать перед деплоем

1. **Получить Telegram Bot Token:**
   - Напишите [@BotFather](https://t.me/botfather)
   - Отправьте `/newbot`
   - Выберите имя бота
   - Получите токен

2. **Получить свой Telegram User ID:**
   - Напишите [@userinfobot](https://t.me/userinfobot)
   - Отправьте `/start`
   - Скопируйте свой User ID

## Деплой (5 минут)

### Шаг 1: Подключитесь к серверу
```bash
ssh root@YOUR_SERVER_IP
```

### Шаг 2: Установите Node.js (если нет)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Шаг 3: Клонируйте репозиторий
```bash
cd ~
git clone <YOUR_REPO_URL> game-update-tracker
cd game-update-tracker
```

### Шаг 4: Установите зависимости
```bash
npm install --production
```

### Шаг 5: Создайте .env файл
```bash
cat > .env << EOF
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_USER_ID=your_user_id_here
EOF
```

### Шаг 6: Установите и запустите PM2
```bash
sudo npm install -g pm2
pm2 start "npm start" --name "game-update-tracker"
pm2 startup
pm2 save
```

### Готово! ✅

Проверьте статус:
```bash
pm2 status
pm2 logs game-update-tracker
```

## Обновление кода
```bash
cd ~/game-update-tracker
git pull
npm install --production
pm2 restart game-update-tracker
```

## Остановка сервиса
```bash
pm2 stop game-update-tracker
```

## Удаление
```bash
pm2 delete game-update-tracker
pm2 save
rm -rf ~/game-update-tracker
```

## Проблемы?

**Бот не отправляет сообщения:**
- Проверьте переменные в `.env`
- Посмотрите логи: `pm2 logs game-update-tracker`

**Сервис не запустился:**
- Проверьте интернет соединение
- Убедитесь что Node.js установлен: `node --version`
- Посмотрите ошибки: `pm2 logs game-update-tracker`

**Нужно изменить Telegram токен:**
```bash
nano ~/.env
# Отредактируйте файл
pm2 restart game-update-tracker
```
