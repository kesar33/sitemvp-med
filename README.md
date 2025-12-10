# SiteMVP MED

Простой стартовый шаблон сайта (MVP) на React + Vite + TypeScript + TailwindCSS.

## Быстрый старт

1) Установите Node.js LTS (если ещё не установлен).
2) В корне проекта выполните:

```bash
npm install
npm run dev
```

Проект откроется по адресу http://localhost:5173

## Структура

- `index.html` — корневой HTML, здесь монтируется React.
- `src/main.tsx` — точка входа в приложение.
- `src/App.tsx` — маршруты и общие обёртки (Header/Footer).
- `src/pages/*` — страницы сайта (можно добавлять свои).
- `src/components/*` — переиспользуемые компоненты.
- `src/index.css` — Tailwind и глобальные стили.
- `tailwind.config.ts` — конфигурация Tailwind.
- `vite.config.ts` — конфигурация сборки Vite.
- `tsconfig.json` — настройка TypeScript.

## Настройка под себя

- Текст и контент меняйте напрямую в компонентах/страницах.
- Стили добавляйте классами Tailwind или своими классами в `src/index.css`.
- Новые страницы: создайте файл в `src/pages` и добавьте маршрут в `src/App.tsx`.
- Для отправки формы подключите свой бэкенд (fetch/axios) в `src/pages/Contact.tsx`.

## Сборка и деплой

```bash
npm run build
npm run preview
```

Выходные файлы появятся в `dist/`. Их можно загрузить на любой статический хостинг (Netlify, Vercel, GitHub Pages).
