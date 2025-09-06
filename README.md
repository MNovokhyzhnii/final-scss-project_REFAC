# Final SCSS Project

Респонсивний сайт на Vite + SCSS + Vanilla JS (гамбургер, таби, слайдер).

## Запуск
```bash
npm i
npm run dev
```

## Білд
```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages
1. У `vite.config.js` вистави `base: '/<repo-name>/'` (точно як назва репо).
2. Запусти:
```bash
npm run deploy
```
URL: `https://<username>.github.io/<repo-name>/`

## Структура SCSS
- `src/scss/_variables.scss` — змінні
- `src/scss/_mixins.scss` — міксини
- `src/scss/_base.scss` — базові стилі/reset
- `src/scss/_layout.scss` — кнопки/контейнер/утиліті
- `src/components/*` — компоненти інтерфейсу
- `src/scss/main.scss` — агрегує всі partials
```
