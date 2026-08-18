# Пошаговый план разработки

> Работаем последовательно. Первый незакрытый пункт с маркером `◀ НАЧИНАЕМ ЗДЕСЬ` — текущий шаг. Не перескакивать в следующую веху без согласования.

`[~]` означает ожидание внешних данных; такой пункт остаётся обязательным до release, но не блокирует следующий проектный шаг.

## M0 — Discovery и утверждение основы

- [x] M0.1 Извлечь и изучить исходное ТЗ.
- [x] M0.2 Разделить цели, разделы, темы, услуги и форматы контента.
- [x] M0.3 Предложить архитектуру, sitemap и структуру компонентов.
- [x] M0.4 Предложить design/motion direction, content model и CMS options.
- [x] M0.5 Установить Agent Skills и создать систему проектной памяти.
- [x] M0.6.1 Зафиксировать legacy-названия и контакты старого сайта как неподтверждённые.
- [~] M0.6.2 Перед production-наполнением получить официальные названия и контакты; до этого использовать централизованные legacy-placeholders.
- [x] M0.6.3 Зафиксировать ownership: организации назначают одного администратора MVP; предварительно он ведёт контент и квиз.
- [x] M0.7.1 Сохранить и разобрать screenshots старого сайта.
- [~] M0.7.2 Получить и разобрать актуальные логотипы, бренд-материалы и фотографии.
- [~] M0.7.3 При необходимости получить screenshots дополнительного референса `blagosfera.ru/team`.
- [~] M0.8 Утвердить аудитории, пользовательские пути и KPI; пользователь разрешил вести foundation параллельно.
- [~] M0.9 Утвердить требования к персональным данным, файлам, согласиям и срокам хранения.
- [~] M0.10 Payload CMS + PostgreSQL и редакционный workflow утверждены; production hosting, data locality и object storage остаются release gates.
- [x] M0.11.1 Выбрать первый интерактивный пилот и зафиксировать базовые правила командного квиза.
- [~] M0.11.2 Уточнить таймер, scoring, вход команды, несовершеннолетних, результаты и сертификаты.
- [~] M0.11.3 Утвердить критерии готовности квиза из `QUIZ.md` и границы MVP.
- [~] M0.12 Перевести оставшиеся ключевые решения из `Proposed` в `Accepted`.

**Выход M0:** согласованный scope, контент-владельцы, CMS, data policy, identity двух НКО и утвержденный MVP.

## M1 — Foundation

- [x] M1.1 Инициализировать Git и зафиксировать package manager/runtime.
- [x] M1.2 Создать Next.js App Router проект с TypeScript strict и Tailwind.
- [x] M1.3 Настроить ESLint, formatter, path aliases и environment validation.
- [x] M1.4 Добавить React Hook Form, Zod и Motion в утвержденных версиях.
- [x] M1.5 Настроить Vitest, Testing Library, Playwright Test и accessibility tooling.
- [x] M1.6 Настроить CI: lint, typecheck, unit tests, build.
- [x] M1.7 Создать базовую структуру `app/modules/components/lib/styles`.
- [x] M1.8 Создать typed content repository interfaces без привязки к CMS SDK.
- [x] M1.9 Подготовить безопасный auth foundation для одной admin-учётной записи без hardcoded/shared secrets: Payload native auth, server-side access rules и закрытое создание последующих пользователей.

**Выход M1:** проверяемый production foundation и первый вертикальный срез без БД, админки и runtime квиза; временный контент явно помечен и заменяется из одного источника.

## M2 — Content platform

- [x] M2.1 Описать Zod schemas: Organization, Person, Project, Publication, Event, Material, Interactive, Service.
- [x] **M2.2 Настроить CMS schemas, роли, preview и publication workflow для новостей/фотографий. ◀ НАЧИНАЕМ ЗДЕСЬ**
- [ ] M2.3 Реализовать CMS adapter и view-model mapping.
- [ ] M2.4 Настроить изображения, документы, file metadata и download policy.
- [ ] M2.5 Подготовить seed/import только из утвержденного контента.
- [ ] M2.6 Добавить contract tests для схем и мапперов.
- [ ] M2.7 Настроить media library: alt, caption, source/rights, focal point, type/size policy и «где используется».

**Выход M2:** редакторы могут безопасно управлять основными сущностями, UI не зависит от SDK CMS.

## M3 — Design system

- [ ] M3.1 Утвердить общий visual spine и различия двух НКО.
- [ ] M3.2 Создать color, typography, spacing, radius, layer и motion tokens.
- [ ] M3.3 Реализовать доступные UI primitives и focus states.
- [ ] M3.4 Реализовать layout primitives и organization theming.
- [ ] M3.5 Реализовать editorial/content patterns без card-by-default.
- [ ] M3.6 Проверить mobile 320+, zoom, длинный русский текст и reduced motion.

**Выход M3:** документированная и протестированная система компонентов для обеих идентичностей.

## M4 — Основные страницы

- [ ] M4.1 Главная: две НКО, ключевые направления, актуальные проекты/события, входы в игру и библиотеку.
- [ ] M4.2 Страницы двух организаций.
- [ ] M4.3 Команды и профили участников.
- [ ] M4.4 Проекты и детальная страница.
- [ ] M4.5 Публикации: новости, анонсы, отчеты.
- [ ] M4.6 События.
- [ ] M4.7 Услуги, партнеры, отзывы и контакты.
- [ ] M4.8 Metadata, breadcrumbs, related content и structured data.

**Выход M4:** публичное ядро сайта работает с реальным утвержденным контентом.

## M5 — Каталоги и библиотека

- [ ] M5.1 URL-based фильтры проектов.
- [ ] M5.2 URL-based фильтры публикаций и событий.
- [ ] M5.3 Каталог библиотеки с категориями, аудиториями и форматами.
- [ ] M5.4 Детальная страница материала и безопасный preview/fallback.
- [ ] M5.5 Скачивание с корректным именем, форматом и размером.
- [ ] M5.6 Empty, loading, error, pagination и no-JS behavior.

**Выход M5:** проекты и материалы находятся, пересылаются и скачиваются на desktop/mobile.

## M6 — Формы и персональные данные

- [ ] M6.1 Утвердить минимальные поля и тексты согласий.
- [ ] M6.2 Реализовать contact/application forms с общей Zod-валидацией.
- [ ] M6.3 Добавить server-side delivery/storage flow.
- [ ] M6.4 Добавить rate limiting, spam protection и безопасное логирование.
- [ ] M6.5 Реализовать retention/delete process и privacy pages.
- [ ] M6.6 Провести security review и E2E forms tests.
- [ ] M6.7 Реализовать отдельные consent/retention/delete rules для участников квиза, включая подтверждённый сценарий несовершеннолетних.

**Выход M6:** заявки принимаются доступно, безопасно и в соответствии с утвержденной data policy.

## M7 — Интерактивный MVP

- [ ] M7.1 Утвердить открытые business rules из `QUIZ.md` и state machine выпуска/тура/ответа.
- [ ] M7.2 Реализовать регистрацию команды из 15 участников и server-side допуск.
- [ ] M7.3 Реализовать versioned quiz schema: 3 тура, 30 вопросов, text/photo/video.
- [ ] M7.4 Реализовать team session, server-authoritative timing и идемпотентную неизменяемую отправку.
- [ ] M7.5 Реализовать scoring, тай-брейк, ручные корректировки/санкции и audit log.
- [ ] M7.6 Реализовать custom quiz admin, публикацию результатов и защищённую выдачу сертификатов.
- [ ] M7.7 Добавить responsive, keyboard, media fallback и reduced-motion режим.
- [ ] M7.8 Добавить unit/component/E2E/security tests полного командного сценария.
- [ ] M7.9 Оценить quiz engine до включения quest pilot в следующую версию.

**Выход M7:** минимум один полностью работающий интерактив и проверенная база для расширения.

## M8 — Quality и release candidate

- [ ] M8.1 Unit/component/E2E regression suite.
- [ ] M8.2 WCAG 2.2 AA audit и manual keyboard pass.
- [ ] M8.3 Responsive/device matrix и reduced-motion checks.
- [ ] M8.4 Performance audit, images/files, Core Web Vitals budget.
- [ ] M8.5 SEO, sitemap, robots, canonical, redirects и social previews.
- [ ] M8.6 Dependency, security и privacy review.
- [ ] M8.7 Контентная и юридическая приемка двумя НКО.

**Выход M8:** подписанный release candidate без блокирующих дефектов.

## M9 — Launch и сопровождение

- [ ] M9.1 Настроить production hosting, domains, TLS и environment secrets.
- [ ] M9.2 Настроить backups, monitoring, error reporting и incident contacts.
- [ ] M9.3 Выполнить migration/seed и smoke test production.
- [ ] M9.4 Обучить редакторов и передать publishing runbook.
- [ ] M9.5 Запустить аналитику с утвержденным consent model.
- [ ] M9.6 Провести post-launch review и сформировать backlog следующей версии.

## Журнал прогресса

| Дата       | Шаг                     | Результат                                                                                                                                                                                                           |
| ---------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-08-17 | M0.1–M0.4               | ТЗ изучено; подготовлены blueprint, sitemap, architecture, design/motion и CMS proposal                                                                                                                             |
| 2026-08-17 | M0.5                    | Установлены skills; созданы PROJECT_CONTEXT, STATUS, REQUIREMENTS, DECISIONS, BUILD_PLAN и CHANGELOG                                                                                                                |
| 2026-08-17 | M0.6.1, M0.7.1, M0.11.1 | Зафиксированы legacy-данные, выполнен аудит 9 скриншотов, выбран и описан командный квиз                                                                                                                            |
| 2026-08-17 | M0.6.2–M0.6.3           | Подтверждены две НКО, временные legacy-placeholders и ownership одной admin-учётной записи; прямой текст ТЗ повторно сверен                                                                                         |
| 2026-08-17 | M1.1–M1.4, M1.7–M1.8    | Созданы Git/Next.js foundation, strict TypeScript, Tailwind, typed repository и responsive slice; mobile/desktop и review пройдены                                                                                  |
| 2026-08-17 | M1.5                    | Настроены Vitest/Testing Library и Playwright/Axe; 5 unit/component и 6 E2E-проверок проходят, включая 320 px и reduced motion                                                                                      |
| 2026-08-17 | M1.6                    | Добавлен GitHub Actions quality gate: frozen install, format, lint, typecheck, 5 unit/component-тестов и production build                                                                                           |
| 2026-08-17 | M1.9 foundation         | Зафиксированы admin-auth boundaries, UX, Argon2id/cookie/rate-limit/audit rules; код ожидает выбора CMS и session owner                                                                                             |
| 2026-08-17 | M2.1                    | Полная Zod 4 content model разделена по доменам; strict/discriminated schemas и 8 новых model-тестов проходят                                                                                                       |
| 2026-08-18 | M1.9, M2.2              | Payload CMS 3.88 + PostgreSQL 17 в Docker; native auth, Organizations/Media/Publications, drafts/versions, защищённый preview и начальная migration. Маркер не переносился: M2.3 ожидает подтверждения пользователя |
| 2026-08-18 | M2.2 follow-up          | Исправлена контрастность и цветовая система Payload admin; светлая тема закреплена независимо от системной темы. Маркер не переносился                                                                              |
| 2026-08-18 | M1.9 security follow-up | Payload server-side password policy усилена до 16–128 символов с блокировкой предсказуемых вариантов; добавлены unit-тесты. Маркер не переносился                                                                   |
| 2026-08-18 | M2.2 visual follow-up   | В Payload admin включён выбор светлой, тёмной и системной темы; тёмная палитра собрана на зелёно-графитовом фоне с оранжевыми action/selection/focus акцентами. Маркер не переносился                               |
| 2026-08-18 | M2.2 security follow-up | Перед коммитом PostgreSQL dev-port ограничен `127.0.0.1`; повторно проверены secrets, access rules, upload limits, preview auth, audit зависимостей и quality gates. Маркер не переносился                          |
