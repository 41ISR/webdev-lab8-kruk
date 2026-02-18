# Маркетплейс - Frontend

React-приложение для маркетплейса с функционалом аукциона.

## Технологии

- React 19
- React Router DOM - маршрутизация
- Zustand - управление состоянием
- Vite - сборщик
- PWA - Progressive Web App функционал

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр продакшен сборки
npm run preview
```

## Структура проекта

```
src/
├── components/       # Компоненты
│   └── Layout.jsx   # Основной layout с навигацией
├── pages/           # Страницы
│   ├── ItemsList.jsx    # Список товаров
│   ├── ItemDetail.jsx   # Детальная страница товара
│   ├── CreateItem.jsx   # Создание товара
│   ├── MyBids.jsx       # Мои ставки
│   ├── Login.jsx        # Вход
│   └── Register.jsx     # Регистрация
├── store/           # Zustand stores
│   ├── authStore.js     # Аутентификация
│   ├── itemsStore.js    # Товары
│   └── bidsStore.js     # Ставки
└── styles/          # CSS файлы
```

## Функционал

- Просмотр списка товаров
- Детальная информация о товаре
- Создание товаров (для авторизованных)
- Размещение ставок на товары
- Просмотр своих ставок
- Регистрация и авторизация
- PWA поддержка (работает офлайн)

## Bruno API Collection

В папке `bruno-collection` находится коллекция API запросов для тестирования бэкенда.

### Использование

1. Установите [Bruno](https://www.usebruno.com/)
2. Откройте коллекцию из папки `bruno-collection`
3. Настройте переменную `authToken` после логина/регистрации
4. Используйте запросы для тестирования API

## API

Backend API: `https://kitek.ktkv.dev/marketplace`

Документация API находится в корневом README.md проекта.
