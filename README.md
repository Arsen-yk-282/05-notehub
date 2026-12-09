# NoteHub — React + TypeScript

Застосунок для створення, пошуку, перегляду та видалення нотаток через публічний GoIT API.

## Запуск локально

1. Встановіть Node.js 18 або новіший.
2. Відкрийте термінал у папці проєкту та виконайте `npm install`.
3. Скопіюйте `.env.example` у `.env`.
4. Створіть персональний токен у [документації API](https://notehub-public.goit.study/api/docs) та вставте його у `.env`:

   ```env
   VITE_NOTEHUB_TOKEN=ваш_персональний_токен
   ```

5. Запустіть `npm run dev` та відкрийте адресу, яку покаже Vite.
6. Для перевірки production-збірки виконайте `npm run build`.

## Реалізовано

- React, TypeScript, Vite та CSS Modules.
- Axios-сервіс `fetchNotes`, `createNote`, `deleteNote`.
- TanStack Query для отримання даних, мутацій та інвалідації кешу.
- Пошук із затримкою 400 мс та пагінація через React Paginate.
- Модальне вікно через `createPortal`, закриття кнопкою Escape та кліком по фону.
- Форма Formik + Yup: заголовок 3–50 символів, зміст до 500 символів, обов'язковий тег.
- Адаптивна сітка нотаток, стани завантаження, помилки та порожньої колекції.

## Важливо

Не додавайте персональний токен до Git. Файл `.env` вже внесений до `.gitignore`. Після деплою на Vercel додайте `VITE_NOTEHUB_TOKEN` у Project Settings → Environment Variables та повторно запустіть Deploy.
