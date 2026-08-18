# Changelog

Формат основан на Keep a Changelog. Версии появятся после инициализации приложения.

## Unreleased

### Added

- Server-side политика административных паролей (16–128 символов, блокировка повторяющихся и типовых вариантов) с unit-тестами и Payload field error.
- Self-hosted Payload CMS 3.88.0 с русской админкой на `/admin` и PostgreSQL adapter.
- Docker Compose окружение PostgreSQL 17 с healthcheck и постоянным локальным volume.
- Payload-коллекции `Users`, `Organizations`, `Media` и `Publications` с server-side access control.
- Черновики, история версий, публикация/снятие публикаций и защищённый frontend-предпросмотр новостей и анонсов.
- Медиатека изображений с обязательными alt, правами, связью с НКО, focal point, форматами и лимитом 10 МБ.
- Начальная версионируемая PostgreSQL migration и сгенерированные строгие Payload types.
- `docs/CMS.md` с локальным runbook, first-admin bootstrap и production gates.
- Security overrides для исправленных DOMPurify 3.4.13 и esbuild 0.25.12; повторный production audit не находит известных уязвимостей.
- Локальный PostgreSQL опубликован только на loopback `127.0.0.1:5435`, чтобы dev-пароль не открывал базу в локальную сеть.
- CI build environment для генерации Payload import map/types без подключения к рабочей базе или production-секретам.
- Git/Node/pnpm foundation с зафиксированным lockfile и allowlist для native dependency build.
- Next.js 16 App Router приложение с React 19, TypeScript strict, Tailwind CSS 4, ESLint и Prettier.
- Self-hosted кириллические variable fonts Golos Text и Unbounded (OFL-1.1).
- Zod-схемы, статический typed content repository и единый заменяемый конфиг двух НКО, проектов и квиза.
- Design tokens, responsive site header, mobile navigation, footer и layout container.
- Первая адаптивная главная: hero, две НКО, legacy-проекты и вход в квиз.
- Информационная страница `/quiz` с подтверждёнными правилами без игрового runtime.
- Проверочные production screenshots для desktop 1440 px и mobile 320 px.
- `DESIGN.md` и `.impeccable/design.json` с системой «Карта участия», токенами и компонентными правилами.
- Архитектурный blueprint сайта двух НКО.
- Реестр установленных Agent Skills и правил их совместного использования.
- Корневой `AGENTS.md` с engineering, accessibility, motion и security rules.
- `PROJECT_CONTEXT.md` как стабильный контекст продукта.
- `PROJECT_STATUS.md` с текущей фазой, блокерами и следующим шагом.
- `docs/REQUIREMENTS.md` с трассировкой требований ТЗ.
- `docs/BUILD_PLAN.md` с вехами M0–M9 и журналом прогресса.
- `docs/DECISIONS.md` для proposed/accepted/rejected решений.
- `docs/README.md` с картой документации.
- `PRODUCT.md` как паспорт продукта для будущих UX/design-задач.
- `docs/LEGACY_SITE_AUDIT.md` с визуальным разбором старого сайта и списком неподтверждённых legacy-данных.
- `docs/QUIZ.md` с правилами командного квиза, UX-состояниями, моделью данных, админкой и security/privacy gates.
- Девять скриншотов старого сайта в `docs/references/legacy-site/`.
- `docs/TZ_SOURCE_AUDIT.md` с полной контрольной картой исходного Word-ТЗ.
- Vitest, jsdom и Testing Library с unit/component-тестами схем контента и мобильной навигации.
- Playwright Test и Axe с E2E-проверками главной и `/quiz` на desktop, 320 px и в reduced-motion режиме.
- Скрипты `test`, `test:watch`, `test:coverage` и `test:e2e`; отчёты coverage/Playwright исключены из Git.
- GitHub Actions workflow с минимальными permissions, frozen lockfile и автоматическими format/lint/typecheck/test/build gates.
- `docs/AUTH.md` с бизнес-правилами единственного admin-аккаунта, UX-состояниями, Argon2id/cookie/rate-limit/audit требованиями и decision gate.
- Доменная Zod 4 content model для организаций, людей, проектов, публикаций, событий, материалов, интерактивов и услуг.
- Discriminated unions публикаций, форматов событий, способов выдачи материалов и игровых механик; 8 model-тестов runtime-контрактов.

### Changed

- Админка получила переключение между светлой, тёмной и системной темами; обе палитры контрастны, используют Golos Text и сигнальный оранжевый для действий, active state и focus.
- D-007, D-008, D-031, D-034 и D-035 приняты: Payload + PostgreSQL + native auth для editorial CMS; quiz PII/runtime остаётся отдельно.
- Публичные маршруты перенесены в route group `(frontend)`, а Payload admin/API изолированы в `(payload)` без изменения URL `/` и `/quiz`.
- M2.2 закрыт; маркер начала не перенесён, M2.3 ожидает отдельного подтверждения пользователя.
- Активная разработка переведена из M0 в M1 по прямому разрешению пользователя; незакрытые внешние вопросы M0 остаются release gates.
- D-005 и D-006 приняты: одна App Router платформа, Server Components по умолчанию и минимальный Client leaf для мобильного меню.
- Точные версии стека и runtime зафиксированы в `PRODUCT.md` и `docs/DECISIONS.md`.
- Первый визуальный foundation следует направлению «локальная карта участия»: редакционная сетка, две цветовые идентичности и плакатная типографика без SaaS-паттернов.
- По независимому finish review квиз-блок переведён на контрастную пару `#18211d` / `#f05a38` (4.89:1), лишняя подпись над заголовком удалена; оба замечания повторно оценены как resolved.
- Процесс работы теперь требует обновлять status, build plan и changelog после содержательных изменений.
- Реестр требований дополнен небольшой админкой и конкретными правилами командного квиза.
- Build plan уточнён для editorial CMS, регистрации 15 участников, server timing, scoring, результатов и сертификатов.
- Blueprint разделяет публичный CMS-контент и защищённый custom quiz runtime/admin.
- `AGENTS.md` теперь требует читать `PRODUCT.md`, а для квиза — отдельную спецификацию и правила transactional/PII boundaries.
- Подтверждено, что организаций ровно две; legacy-названия и контакты разрешены как временные placeholders до получения актуальных данных.
- Зафиксирована одна пароль-защищённая admin-учётная запись MVP, назначаемая организациями; общий администратор контента и квиза остаётся рабочим предположением.
- Активный шаг перенесён на M0.8; ожидание официальных реквизитов и новых бренд-материалов отмечено как внешний input, не блокирующий продуктовый анализ.
- Для мелкого оранжевого текста и hover-состояний добавлен доступный токен `signal-ink` с контрастом выше WCAG AA на светлой бумаге; насыщенный `signal` сохранён для крупных заливок и линий.
- Активный foundation-шаг перенесён с M1.5 на M1.6 после успешного прогона 5 unit/component и 6 E2E-тестов.
- PostCSS обновлён с уязвимой версии 8.5.6 до 8.5.26; повторный `pnpm audit` не находит известных уязвимостей.
- M1.6 закрыт после локального quality/security gate; следующим шагом отмечен отдельный auth-design M1.9.
- M1.9 переведён в ожидающий статус: auth-архитектура готова, код не создаётся до выбора CMS и владельца сессии; активный шаг перенесён на M2.1.
- Три legacy-проекта переведены на массив связей `organizationIds`, чтобы поддержать совместные проекты двух НКО без UI-условий.
- M2.1 закрыт после расширения content contract и 13 успешно пройденных unit/component-тестов; активный шаг перенесён на выбор CMS M2.2.

### Removed

- Временные клоны репозиториев skills и незаполненный project-local skill template после аудита.
