# ✅ Чек-лист готовности к запуску

## Перед тем как начать

### Получение необходимых данных (10 минут)

- [ ] **Получить Telegram Bot Token:**
  1. Откройте Telegram и напишите [@BotFather](https://t.me/botfather)
  2. Отправьте `/newbot`
  3. Следуйте инструкциям
  4. Скопируйте полученный токен в безопасное место
  5. Формат: `1234567890:ABCDEFGHijklmnopqrstuvwxyz_1234567890`

- [ ] **Получить свой Telegram User ID:**
  1. Откройте Telegram и напишите [@userinfobot](https://t.me/userinfobot)
  2. Отправьте `/start`
  3. Скопируйте свой User ID
  4. Формат: `123456789` (9-10 цифр)

- [ ] **Проверить что у вас есть:**
  - [ ] SSH доступ к Timeweb серверу (IP адрес и пароль/ключ)
  - [ ] Интернет соединение на сервере

---

## Локальная настройка (2 минуты)

- [ ] **Создать .env файл:**
  ```bash
  cp .env.example .env
  ```

- [ ] **Отредактировать .env:**
  ```bash
  nano .env
  # или откройте в текстовом редакторе
  ```
  
  Вставьте:
  ```env
  TELEGRAM_BOT_TOKEN=ваш_токен_от_BotFather
  TELEGRAM_USER_ID=ваш_ID_от_userinfobot
  ```

- [ ] **Сохранить файл** (если используете nano: Ctrl+X, Y, Enter)

---

## Локальное тестирование (3 минуты)

- [ ] **Установить зависимости:**
  ```bash
  npm install
  ```

- [ ] **Запустить сервис:**
  ```bash
  npm start
  ```

- [ ] **Проверить что видите логи:**
  ```
  [2025-12-27T15:30:45.123Z] [INFO] Starting Game Update Tracker service...
  [2025-12-27T15:30:45.456Z] [INFO] Telegram bot connected
  ```

- [ ] **Получить сообщение в Telegram:**
  - Проверьте личные сообщения в Telegram
  - Должно быть 2-3 сообщения с обновлениями CS2 и Dota 2
  - Сообщения содержат название игры, обновления и описание

- [ ] **Остановить сервис:** Ctrl+C

- [ ] **Удалить .env (она будет создана на сервере):**
  ```bash
  rm .env
  ```

---

## Деплой на сервер (5 минут)

### Шаг 1: Подключение

- [ ] **SSH на сервер:**
  ```bash
  ssh root@ваш_IP_адрес_сервера
  ```

### Шаг 2: Установка Node.js

- [ ] **Установить Node.js 18:**
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

- [ ] **Проверить установку:**
  ```bash
  node --version
  npm --version
  ```

### Шаг 3: Клонирование проекта

- [ ] **Перейти в домашнюю папку:**
  ```bash
  cd ~
  ```

- [ ] **Клонировать репозиторий:**
  ```bash
  git clone ваш_ссылка_на_репо game-update-tracker
  ```

- [ ] **Перейти в папку:**
  ```bash
  cd game-update-tracker
  ```

### Шаг 4: Установка зависимостей

- [ ] **Установить npm пакеты:**
  ```bash
  npm install --production
  ```

### Шаг 5: Настройка .env

- [ ] **Создать .env файл:**
  ```bash
  nano .env
  ```

- [ ] **Вставить (замените на ваши значения):**
  ```env
  TELEGRAM_BOT_TOKEN=ваш_токен_от_BotFather
  TELEGRAM_USER_ID=ваш_ID_от_userinfobot
  ```

- [ ] **Сохранить:** Ctrl+X, Y, Enter

- [ ] **Проверить что записалось:**
  ```bash
  cat .env
  ```

### Шаг 6: Установка PM2

- [ ] **Установить PM2 глобально:**
  ```bash
  sudo npm install -g pm2
  ```

- [ ] **Запустить сервис через PM2:**
  ```bash
  pm2 start "npm start" --name "game-update-tracker"
  ```

- [ ] **Проверить статус:**
  ```bash
  pm2 status
  ```
  
  Должно быть `online` и `0 restarts`

- [ ] **Просмотреть логи:**
  ```bash
  pm2 logs game-update-tracker
  ```
  
  Должны быть логи запуска без ошибок

### Шаг 7: Автозагрузка

- [ ] **Настроить автозагрузку:**
  ```bash
  pm2 startup
  ```
  
  Следуйте инструкциям на экране (обычно скопировать и выполнить команду)

- [ ] **Сохранить конфигурацию:**
  ```bash
  pm2 save
  ```

### Шаг 8: Финальная проверка

- [ ] **Проверить что сервис работает:**
  ```bash
  pm2 status
  ```

- [ ] **Проверить логи:**
  ```bash
  pm2 logs game-update-tracker --lines 50
  ```

- [ ] **Получить сообщение в Telegram:**
  - Подождите максимум 60 секунд
  - Должно прийти новое сообщение (или уведомление что обновлений нет)

---

## Готово! ✨

Теперь ваш сервис:
- ✅ Работает 24/7 на сервере
- ✅ Автоматически перезагружается при перезагрузке сервера
- ✅ Автоматически перезагружается при сбое
- ✅ Отправляет вам обновления CS2 и Dota 2 каждые 60 секунд

---

## Проверка работы (каждый день)

```bash
# Подключиться к серверу
ssh root@ваш_IP

# Проверить статус
pm2 status

# Должно быть:
# game-update-tracker | npm start | online | 0 | running

# Проверить последние логи
pm2 logs game-update-tracker --lines 20
```

---

## Если что-то не работает

### Сервис не запустился

```bash
# Посмотреть ошибки
pm2 logs game-update-tracker

# Попробовать перезапустить
pm2 restart game-update-tracker

# Удалить и запустить заново
pm2 delete game-update-tracker
pm2 start "npm start" --name "game-update-tracker"
```

### Бот не отправляет сообщения

```bash
# Проверить .env
cat .env

# Убедитесь что:
# - TELEGRAM_BOT_TOKEN не пуст
# - TELEGRAM_USER_ID не пуст
# - Нет пробелов в начале/конце

# Если изменили .env:
nano .env  # отредактируйте
pm2 restart game-update-tracker
```

### Нужна помощь

1. Посмотрите README.md
2. Посмотрите DEPLOYMENT.md
3. Посмотрите логи: `pm2 logs game-update-tracker`
4. Проверьте что Steam API доступен (откройте в браузере):
   ```
   https://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/?appid=730&count=1&format=json
   ```

---

## Полезные команды

```bash
# Остановить сервис
pm2 stop game-update-tracker

# Запустить сервис
pm2 start game-update-tracker

# Перезагрузить сервис
pm2 restart game-update-tracker

# Удалить сервис
pm2 delete game-update-tracker

# Просмотреть логи в реальном времени
pm2 logs game-update-tracker -f

# Просмотреть последние 100 строк логов
pm2 logs game-update-tracker --lines 100

# Показать подробную информацию
pm2 show game-update-tracker

# Просмотреть все запущенные сервисы
pm2 list

# Монитор в реальном времени
pm2 monit
```

---

**Вы готовы! Запускайте! 🚀**
