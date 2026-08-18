# Payload CMS: локальный runbook

## Что подключено

- Payload CMS 3.88.0 внутри общего Next.js 16 приложения.
- PostgreSQL 17 в `docker-compose.dev.yml`.
- Русская админка: `http://localhost:3001/admin`.
- REST API: `/api/[...slug]`; GraphQL намеренно не открыт.
- Коллекции: `Users`, `Organizations`, `Media`, `Publications`.
- Черновики, autosave, история до 50 версий, publish/unpublish и защищённый preview публикаций.

Персональные данные участников, ответы, scoring, санкции и сертификаты квиза в Payload не хранятся.

## Первый локальный запуск

1. Установить зависимости: `pnpm install --frozen-lockfile`.
2. Скопировать `.env.example` в `.env`.
3. Сгенерировать случайный секрет минимум 32 байта:
   `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
4. Вставить результат в `PAYLOAD_SECRET`; `.env` не коммитить.
5. Запустить БД: `docker compose -f docker-compose.dev.yml up -d`.
6. Запустить приложение: `pnpm dev -- --port 3001`.
7. Открыть `http://localhost:3001/admin`.

Пока пользователей нет, Payload показывает одноразовую форму создания первого администратора. Email, пароль и имя назначенного редактора задают организации. После создания первого пользователя этот bootstrap закрывается, а дальнейшие аккаунты создаёт только действующий администратор.

## Редакционный процесс

1. Создать или проверить обе организации.
2. Загрузить фото в «Медиатеку»: заполнить alt, автора/источник, права и организацию.
3. Создать публикацию как черновик.
4. Проверить поля, версии и защищённый frontend preview.
5. Нажать «Опубликовать». Анонимный API возвращает только записи `_status=published`.
6. При необходимости снять публикацию; предыдущие версии сохраняются.

## База и миграции

- Dev использует schema push, чтобы быстро обновлять локальную пустую базу.
- Начальная migration находится в `src/migrations/`.
- Production запускается с `NODE_ENV=production`, где schema push отключён; применять только `pnpm db:migrate` после backup.
- Остановить локальную БД: `docker compose -f docker-compose.dev.yml stop`.
- Volume не удалять без отдельного решения: в нём находятся локальные данные редактора.

## До production

- Утвердить российский hosting/data locality, backup/restore и мониторинг.
- Подключить S3-compatible object storage вместо локальной папки `media/`.
- Поставить TLS/reverse proxy, shared edge rate limit и security headers, проверить Origin/CSRF.
- Настроить email adapter или закрытую процедуру восстановления доступа.
- Создать production-администратора до открытия сайта и передать доступ вне Git/чата.
- Провести отдельный security review и аудит файлового pipeline.
