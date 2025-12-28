#!/bin/bash
# Game Update Tracker - Быстрая настройка

echo "🎮 Game Update Tracker - Quick Setup"
echo "===================================="
echo ""

# Проверка Node.js
echo "📝 Проверка Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен!"
    echo "Установите Node.js 14+ и попробуйте снова"
    exit 1
fi

echo "✅ Node.js установлен: $(node --version)"
echo ""

# Установка зависимостей
echo "📦 Установка зависимостей..."
npm install

if [ ! -f .env ]; then
    echo ""
    echo "🔑 Создание .env файла..."
    cp .env.example .env
    echo "✅ .env файл создан"
    echo ""
    echo "⚠️  ВАЖНО: Отредактируйте .env и вставьте:"
    echo "   - TELEGRAM_BOT_TOKEN (получить от @BotFather)"
    echo "   - TELEGRAM_USER_ID (получить от @userinfobot)"
    echo ""
    echo "Команда для редактирования:"
    echo "   nano .env"
else
    echo "✅ .env файл уже существует"
fi

echo ""
echo "🚀 Готово! Запустите сервис:"
echo "   npm start"
echo ""
echo "📖 Подробнее: Прочитайте START_HERE.md"
