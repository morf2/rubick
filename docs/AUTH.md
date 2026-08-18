# Архитектура авторизации администратора

> Статус: editorial foundation реализован на Payload native auth. Production hardening и отдельный quiz-admin auth остаются release gates.

## 1. Границы MVP

- Пользователь — один назначенный двумя НКО администратор.
- Каналы — редакционная админка для новостей/фотографий и позднее отдельный защищённый контур квиза.
- Публичной регистрации, самостоятельного создания аккаунта и клиентского личного кабинета в MVP нет.
- Конкретного администратора выбирают организации. Разработчик не определяет владельца доступа и не хранит его пароль.
- Скрытая ссылка или отсутствие кнопки не считаются защитой: каждый admin route, Server Action и Route Handler проверяет права на сервере.

## 2. Реализованный editorial auth

Payload CMS является владельцем редакционной авторизации:

1. `/admin/create-first-user` доступен только пока таблица пользователей пуста; первый аккаунт создаётся до публичного запуска.
2. После bootstrap создание, чтение, изменение и удаление пользователей требует действующей admin-сессии; публичного постоянного sign-up нет.
3. Cookie использует `SameSite=Lax`, `Secure` в production; token действует 4 часа, после 5 неудачных попыток аккаунт блокируется на 10 минут.
4. Пароль и `PAYLOAD_SECRET` не находятся в Git; локальный `.env` игнорируется.

Квиз по-прежнему требует отдельного transactional store, server authorization, shared rate limiting и audit trail. Способ входа в custom quiz admin утверждается вместе с его БД; CMS-сессия не расширяется на quiz runtime автоматически.

## 3. Бизнес-правила

- Аккаунт создаётся только через закрытую операционную процедуру; endpoint `sign-up` отсутствует.
- Роль MVP одна — `admin`. Архитектура не должна мешать позднее разделить `content-editor` и `quiz-manager`.
- Вход принимает идентификатор и пароль, но возвращает одинаковую ошибку для неверного логина, пароля и несуществующего аккаунта.
- После серии неуспешных попыток действует server-side rate limit. In-memory limiter не считается production-защитой.
- Сессия ограничена по времени; выход, смена секрета и повышение версии сессии отзывают старый доступ.
- Изменения публикаций, медиа, баллов, санкций и результатов получают actor, UTC timestamp, operation и reason там, где он обязателен.
- Логи не содержат пароль, hash, cookie, session token, CMS token, контакты участников и полные ответы квиза.

## 4. UX входа

Будущая страница `/admin/login` должна иметь:

- видимые подписи полей «Логин» и «Пароль»;
- состояния idle, submitting, invalid credentials, rate limited, session expired и service unavailable;
- одну нейтральную ошибку «Не удалось войти. Проверьте данные или повторите позже» без раскрытия существования аккаунта;
- блокировку повторной отправки на время запроса;
- восстановление фокуса на сообщении ошибки и доступную live-region;
- ссылку только на согласованный закрытый процесс восстановления доступа;
- корректную работу с клавиатуры, password manager и на экране 320 px.

Админские страницы не входят в публичный sitemap и не индексируются.

## 5. Секреты и пароль

- В Git разрешены только названия переменных в `.env.example`; реальные значения хранятся в secret storage окружения.
- Пароль никогда не хранится и не логируется открытым текстом, не передаётся через URL, `NEXT_PUBLIC_*`, issue или чат с разработчиком.
- Payload server-side validation требует от административного пароля 16–128 символов и отклоняет повторяющиеся и типовые предсказуемые варианты. Длинные парольные фразы, вставка из password manager и любые Unicode-символы разрешены; обязательной композиции из регистра/цифр/символов нет.
- Политика применяется при создании первого администратора, создании следующего пользователя, смене и восстановлении пароля. Клиентская подсказка не считается защитой и не заменяет server-side validation.
- Для нового custom auth используется Argon2id с уникальной солью. Минимальный профиль — не слабее OWASP: 19 MiB памяти, 2 итерации, parallelism 1; параметры уточняются нагрузочным тестом hosting-среды.
- `AUTH_SECRET`/эквивалент генерируется криптографически случайно отдельно для dev, staging и production.
- Первичная установка и смена пароля выполняются локальным/серверным CLI после выбора библиотеки; публичного endpoint смены пароля до подключения защищённой доставки нет.
- Ротация session secret или увеличение версии сессии должна принудительно завершать ранее выданные сессии.

## 6. Сессия и cookies

Production cookie:

- `HttpOnly`;
- `Secure` только через HTTPS;
- `SameSite=Lax` или строже после проверки CMS-интеграции;
- `Path=/` либо более узкий путь, если библиотека поддерживает его без нарушения callbacks;
- явные `Max-Age`/`Expires` и короткая административная сессия;
- непрозрачное имя без роли или персональных данных.

Stateless cookie допустима только для короткого foundation без чувствительных операций. Для quiz admin предпочтительна серверная сессия с возможностью немедленного отзыва. Proxy выполняет только ранний optimistic redirect; окончательная проверка располагается в DAL рядом с данными и повторяется в каждой mutation.

## 7. Авторизация и серверные границы

Будущая структура:

```text
src/
  modules/auth/
    domain/          login/session result types and policies
    server/          verifySession, requireAdmin, credential adapter
    schemas/         Zod input validation
  app/admin/login/   public login surface
  app/admin/...      protected surfaces
  app/api/auth/...   library-owned handlers only when required
proxy.ts             optimistic cookie check, never the only guard
```

- Untrusted input сначала проходит Zod.
- `requireAdmin()` возвращает минимальную DTO: stable user id, role и session id; hash и tokens никогда не покидают server-only модуль.
- Cookie-authenticated mutations проверяют Origin/CSRF-модель библиотеки и не используют GET для изменения состояния.
- Redirect принимается только из allowlist внутренних admin-paths; произвольный callback URL запрещён.
- Ошибки наружу не содержат stack trace, filesystem paths и причины отказа credential provider.

## 8. Rate limiting и аудит

- Ключ лимита не строится только по логину: используются нормализованный идентификатор и privacy-safe network signal.
- Production limiter должен работать между инстансами через выбранное shared storage; сбой limiter обрабатывается fail-closed для admin login.
- Порог и окно утверждаются перед deployment; ответ `429` не сообщает, существует ли аккаунт.
- Успешный вход, неуспешная попытка, logout, отзыв сессии и смена credential записываются без секретов.
- IP/user-agent хранятся только при подтверждённой цели, retention и правовом основании.

## 9. Decision gate перед кодом

Нужно утвердить:

1. CMS и способ её размещения.
2. Будет ли CMS-native auth единственным входом для новостей/фото.
3. Нужен ли отдельный custom login для quiz admin или безопасная SSO-интеграция.
4. Hosting/data locality, shared rate-limit storage и session store.
5. Срок административной сессии и процедура срочного отзыва доступа.
6. Канал первичной передачи и восстановления доступа без участия публичной формы.

До закрытия gate нельзя добавлять рабочие credentials, фиктивный «защищённый» `/admin`, публичную регистрацию или production session cookie.

## 10. Проверки реализации

- Unit: нормализация identifier, Zod-схема, generic error mapping, redirect allowlist и session expiry.
- Component: labels, pending, generic error, rate-limit и keyboard/focus flow.
- Integration: correct/incorrect password, cookie attributes, logout/revocation, Origin/CSRF и server-side authorization каждой mutation.
- E2E: anonymous redirect, successful login, expired session, logout, 320 px и keyboard.
- Security: credential stuffing/rate limit, timing leakage, session fixation, open redirect, secret scanning и dependency audit.

## Источники решений

- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication)
- [Next.js async cookies API](https://nextjs.org/docs/app/api-reference/functions/cookies)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Payload Collection Hooks](https://payloadcms.com/docs/hooks/collections)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Better Auth session management](https://better-auth.com/docs/concepts/session-management)
