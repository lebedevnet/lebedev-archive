# Andrey Lebedev — GitHub Pages Portfolio Template

Это простой статический шаблон портфолио без сборки и без npm.

## Что внутри

- `index.html` — главная страница
- `photo.html` — шаблон для фоторабот
- `music.html` — шаблон для музыки
- `about.html` — страница About / CV
- `styles.css` — весь дизайн сайта
- `content.js` — все основные тексты, ссылки и пути к изображениям
- `assets/img/` — картинки и заглушки

## Самое важное

Если хочешь менять тексты, начни с файла `content.js`.

Там лежит объект `window.CONTENT`:
- `site` — общие данные сайта
- `home` — тексты главной страницы
- `photo` — заголовки и изображения фотостраницы
- `music` — карточки музыкальной страницы
- `about` — опыт, навыки, языки и образование

## Как заменить аватарку

1. Положи свою картинку в папку `assets/img/`
2. Например, назови файл `avatar.jpg`
3. Открой `content.js`
4. Найди строку:
   ```js
   avatar: 'assets/img/avatar.svg'
   ```
5. Замени на:
   ```js
   avatar: 'assets/img/avatar.jpg'
   ```

## Как заменить фотографии

1. Положи свои изображения в `assets/img/`
2. В `content.js` найди раздел `photo`
3. Замени пути `photo-featured.svg`, `photo-1.svg` и так далее на свои файлы

Пример:
```js
featured: {
  title: 'Berlin Nights',
  year: '2026',
  description: 'Ночная серия о городе и свете.',
  image: 'assets/img/berlin-featured.jpg'
}
```

## Как заменить музыку

В `content.js` найди раздел `music.releases`.

Там можно менять:
- `title`
- `subtitle`
- `cover`
- `linkText`
- `linkUrl`
- `note`

## Как открыть локально

Самый простой вариант:
- открой папку проекта
- дважды кликни `index.html`
- сайт откроется в браузере

## Как опубликовать на GitHub Pages

1. Создай новый публичный репозиторий на GitHub, например `portfolio`
2. Скопируй все файлы шаблона в папку этого репозитория
3. Закоммить и отправь изменения в GitHub
4. На GitHub открой `Settings` → `Pages`
5. В `Build and deployment` выбери:
   - `Source` → `Deploy from a branch`
   - `Branch` → `main`
   - `Folder` → `/ (root)`
6. Нажми `Save`
7. Подожди 1–3 минуты, потом открой ссылку сайта

## Как обновлять сайт после публикации

1. Меняешь тексты в `content.js`
2. Меняешь картинки в `assets/img/`
3. Commit
4. Push
5. GitHub Pages сам обновит сайт

## Быстрый сценарий редактирования

- текст → `content.js`
- цвета и внешний вид → `styles.css`
- структура страниц → `index.html`, `photo.html`, `music.html`, `about.html`
- фото и обложки → `assets/img/`
