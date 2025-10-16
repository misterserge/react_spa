# React SPA

Базовое Single Page Application на React с роутингом.

## Технологии

- React 18
- React Router v6
- Vite
- CSS3

## Установка

```bash
npm install
```

## Запуск

```bash
npm run dev
```

Приложение откроется на `http://localhost:3000`

## Сборка

```bash
npm run build
```

## Структура

```
src/
├── components/
│   ├── Layout.jsx       # Основной layout с навигацией
│   └── Navigation.jsx   # Компонент навигации
├── pages/
│   ├── Home.jsx         # Главная страница
│   ├── About.jsx        # Страница "О нас"
│   ├── Contact.jsx      # Страница контактов
│   └── NotFound.jsx     # Страница 404
├── App.jsx              # Роутинг приложения
├── main.jsx             # Точка входа
└── index.css            # Глобальные стили
```

## Возможности

- ✅ Роутинг между страницами
- ✅ Адаптивная навигация
- ✅ Интерактивный счетчик на главной
- ✅ Форма обратной связи
- ✅ Страница 404
- ✅ Современный темный дизайн

