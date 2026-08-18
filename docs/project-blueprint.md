# Blueprint сайта двух НКО

> Статус: архитектурное предложение, не утвержденная спецификация. Канонические статусы решений находятся в `DECISIONS.md`, требования ТЗ — в `REQUIREMENTS.md`.

## 1. Что следует из ТЗ

Платформа должна одновременно решать четыре задачи: ясно развести две НКО, регулярно публиковать деятельность и результаты, вовлекать молодую аудиторию интерактивами и распространять методические материалы. Рабочие названия организаций в ТЗ — «Муза» и «Просто»; официальные названия, реквизиты, бренд-материалы и окончательный состав команд нужно подтвердить до наполнения.

В исходной «структуре сайта» смешаны разделы навигации, темы, услуги и форматы контента. Их нельзя переносить в меню один к одному: «квесты», «викторины», «краеведение», «спорт и ЗОЖ», «театр и кино» — это таксономии или форматы; аренда помещения, ростовых кукол и печать на текстиле — услуги; отчеты, события и документы — типы публикаций.

## 2. Референсы

В ТЗ указан `https://blagosfera.ru/team/` и отмечены дизайн, структура, анимация и отдельные элементы. Прямой просмотр страницы был заблокирован политикой безопасной навигации, поэтому выводы ниже — не визуальный аудит страницы, а осторожная интерпретация намерения ТЗ:

- команда и реальные люди должны быть главным носителем доверия;
- структура должна быть редакционной и человеческой, а не корпоративно-продуктовой;
- анимация должна помогать раскрывать людей и деятельность, не превращаясь в шоу;
- разделение двух организаций должно оставаться очевидным на любой странице.

Для точного референс-аудита нужны скриншоты ключевых состояний страницы или другой доступный URL.

Дополнительно пользователь передал старый сайт `https://nkoprosto.ru/` и девять его скриншотов. Их полный разбор находится в `LEGACY_SITE_AUDIT.md`. Из legacy-сайта сохраняются только сильные продуктовые принципы: общая площадка двух НКО, заметное различие их идентичностей, реальные фотографии проектов и чередование редакционных композиций. Stock-art, пустые поля, старая типографика, формы и реквизиты не переносятся автоматически.

## 3. Предлагаемая архитектура

Один Next.js App Router проект, а не два сайта. Обе НКО — сущности контентной модели с собственными страницами, командами, проектами, публикациями, услугами и цветовыми токенами. Общими остаются навигация, библиотека, интерактивная зона, доступность, компоненты и инфраструктура.

```text
src/
  app/                         маршруты, layouts, metadata, route handlers
  modules/
    organizations/            НКО и их представление
    people/                   команды и роли
    projects/                 проекты, фильтры, связи
    publications/             новости, анонсы, отчеты
    events/                   события и календарные данные
    library/                  материалы, категории, файлы
    interactives/             quiz/test/quest/game engines
    services/                 аренда и производство
    forms/                    заявки, обратная связь, согласия
  components/
    ui/                       доступные примитивы
    layout/                   header, footer, navigation, containers
    content/                  rich text, media, download, metadata
  lib/
    cms/                      интерфейс репозитория и CMS adapter
    validation/               Zod schemas
    files/                    URL, metadata, download policy
    analytics/                consent-aware events
  styles/                     tokens, themes, typography, motion
```

По умолчанию использовать Server Components. Client Components нужны только для фильтров, форм, игровых механик, локального состояния и motion. Компоненты не должны получать сырые ответы CMS: CMS adapter возвращает типизированные view models.

## 4. Sitemap

```text
/
├── /organizations
│   ├── /organizations/muza
│   │   ├── /team
│   │   ├── /projects
│   │   └── /documents
│   └── /organizations/prosto
│       ├── /team
│       ├── /projects
│       └── /documents
├── /projects
│   └── /projects/[slug]
├── /news
│   └── /news/[slug]
├── /events
│   └── /events/[slug]
├── /reports
│   └── /reports/[slug]
├── /play
│   ├── /play/quizzes/[slug]
│   │   ├── /register
│   │   ├── /rules
│   │   ├── /rounds/[roundSlug]
│   │   ├── /results
│   │   └── /certificates
│   ├── /play/tests/[slug]
│   ├── /play/quests/[slug]
│   └── /play/games/[slug]
├── /library
│   └── /library/[slug]
├── /services
│   └── /services/[slug]
├── /partners
├── /reviews
├── /contact
├── /apply/[formSlug]
└── /legal/{privacy,consent,cookies}
```

Админские маршруты не входят в публичный sitemap. Рабочее разделение: editorial Studio/CMS для новостей и медиа и `/admin/quiz` для защищённых операций конкретного квиза.

В основном меню оставить 6–7 пунктов: «Организации», «Проекты», «События», «Играть», «Библиотека», «Услуги», «Контакты». Новости и отчеты можно объединить в «Публикации» на уровне навигации, сохранив отдельные индексируемые URL.

## 5. Структура компонентов

- **Foundation:** `Button`, `Link`, `Field`, `Select`, `Dialog`, `Disclosure`, `Tabs`, `Pagination`, `Tag`, `FileBadge`, `VisuallyHidden`.
- **Layout:** `SiteHeader`, `OrganizationSwitcher`, `MobileMenu`, `Breadcrumbs`, `Section`, `EditorialGrid`, `SiteFooter`.
- **Domain:** `OrganizationIdentity`, `PersonProfile`, `ProjectTeaser`, `ProjectFilters`, `PublicationRow`, `EventSummary`, `MaterialRow`, `DownloadAction`, `ServiceOverview`.
- **Interactive:** `QuizPlayer`, `QuestionRenderer`, `ProgressIndicator`, `QuestMap`, `ResultSummary`, `RestartAction`. Движок отделен от конкретного контента.
- **Team quiz:** `TeamRegistrationForm`, `ParticipantFields`, `QuizGate`, `RoundIndex`, `AnswerComposer`, `FinalSubmitDialog`, `SubmissionReceipt`, `Leaderboard`, `CertificateAccess`.
- **Admin:** CMS-native editorial screens для публикаций/медиа; custom `QuizEditionEditor`, `TeamReview`, `RoundControl`, `AnswerReview`, `ScoreAdjustment`, `ResultPublisher`, `CertificateBatch`. Это не публичные UI-компоненты.
- **Forms:** `ContactForm`, `ApplicationForm`, `ConsentField`, `FormStatus`, `FileRequirements`. React Hook Form управляет состоянием, Zod — общей схемой клиента и сервера.
- **Editorial:** `RichText`, `PullQuote`, `MediaFigure`, `FactBlock`, `Timeline`, `RelatedContent`.

Не создавать универсальный «Card» как основной строительный блок. Объектные карточки допустимы для проектов и интерактивов; новости, команды, отчеты и библиотеку лучше показывать редакционными списками, индексами и разворотами.

## 6. Design direction

Направление: **«живой общественный журнал + локальный культурный плакат»**.

- Основа — светлый теплый фон, чернильный текст, документальная фотография, реальные лица и следы деятельности.
- У двух НКО разные акцентные палитры и графические жесты, но общий ритм, сетка, типографика и UI-состояния.
- Для кириллицы рассмотреть `Golos Text` как функциональный шрифт и один характерный display-акцент после проверки айдентики; не выбирать окончательную пару без логотипов и бренд-материалов.
- Использовать асимметричные редакционные сетки, крупные подписи, горизонтальные индексы, временные линии и плакатные композиции.
- Не использовать SaaS hero, три одинаковые feature cards, стеклянные панели, постоянные градиенты, чрезмерные скругления и glow.
- Мобильная версия не «схлопывает десктоп», а получает собственный вертикальный ритм, компактную навигацию и приоритетные действия.

## 7. Animation direction

Общий motion-профиль — сдержанный и тактильный; интерактивная зона может быть живее контентных страниц.

- UI feedback: 120–180 мс; меню и раскрытия: 180–280 мс; переходы контекста: 240–400 мс.
- Допустимы малые изменения `transform` и `opacity`, направленные переходы между списком и материалом, ограниченные scroll reveals и конечные celebratory-состояния квиза.
- Не применять scroll hijacking, крупный параллакс, бесконечные фоны, «магнитные» кнопки и каскады на каждом экране.
- Игровая анимация должна объяснять прогресс, выбор, ошибку или результат. Она не должна задерживать следующий шаг.
- Для `prefers-reduced-motion` убрать пространственное движение, autoplay, parallax, spring и loops; сохранить мгновенные или короткие opacity/state-переходы.

## 8. Контент и хранение

Предлагаемые типы:

- `Organization`: идентичность, миссия, контакты, документы, theme tokens.
- `Person`: ФИО, роль, фото, биография, связи с одной или обеими НКО.
- `Project`: организация, темы, аудитории, статус, даты, результаты, публикации, материалы.
- `Publication`: `news | announcement | report`, организация, проект, дата, авторы.
- `Event`: время, место, регистрация, вместимость, статус, связанный проект.
- `LibraryMaterial`: тип файла, размер, язык, категории, аудитории, версия, дата обновления, права использования.
- `Interactive`: `quiz | test | quest | game`, версия схемы, возраст, темы, оценивание, вопросы/шаги.
- `Service`, `Partner`, `Testimonial`, `Page`, `FormDefinition`.

Файлы хранить в object storage/CDN, а в CMS — метаданные и ссылки. Скачивание должно иметь понятные имя, формат и размер; закрытые материалы — отдельную authorization policy. Контент простых квизов и квестов хранить как версионированный JSON, проверяемый Zod; сложные игровые механики реализовывать кодом, оставляя CMS только тексты и настройки.

## 9. Нужен ли CMS

**Да.** Новости, события, отчеты, проекты, команды и библиотека будут регулярно меняться, поэтому хранить их в Git/MDX как основной процесс неудобно для редакторов.

Выбран self-hosted Payload CMS 3.88.0 со structured content, drafts/versions, защищённым preview, native auth и PostgreSQL. Локальная БД работает в Docker; production hosting/data locality и object storage остаются отдельными release gates.

До production-развёртывания нужно подтвердить:

1. кто и сколько человек редактирует контент;
2. где разрешено хранить данные и файлы;
3. требования 152-ФЗ и политика обработки заявок;
4. нужен ли черновик/согласование/плановая публикация;
5. бюджет и готовность поддерживать self-hosted backend.

Заявки и персональные данные не следует складывать в публичную CMS. Для них нужен отдельный server-side flow, минимальный набор полей, согласие, rate limiting, журналирование без содержимого формы и утвержденный срок хранения.

Пользователь подтвердил обязательный минимум админки: сотрудники публикуют новости и фотографии. В M2.2 реализованы Payload-коллекции `Organizations`, `Media`, `Publications` и один native-auth контур `Users`. Для квиза CMS недостаточно: регистрация 15 участников, неизменяемые ответы, серверное время, scoring, санкции и сертификаты требуют отдельного custom admin/data flow. Подробная спецификация: `QUIZ.md`.

## 10. Архитектура первого квиза

Предлагается разделить четыре слоя:

1. **Versioned quiz content:** три тура, вопросы, медиа, правила ответа и максимальные баллы.
2. **Transactional runtime:** выпуск квиза, команда, session, server timestamps, идемпотентные неизменяемые submissions.
3. **Restricted operations:** допуск команд, ручная проверка, score adjustments, санкции, публикация и сертификаты с audit trail.
4. **Public projection:** правила, безопасный статус выпуска и опубликованные результаты без контактов/дат рождения.

Время устройства не используется для победителя. Client Component отвечает только за взаимодействие; сервер проверяет доступ команды, окно тура, версию вопроса и отсутствие принятого ответа. Все mutation endpoints получают runtime validation, authorization, CSRF/origin protection при cookie auth и rate limits.

## 11. План реализации

1. **Discovery:** подтвердить официальные названия, контент-владельцев, бренды, аудитории, KPI, юридические требования и CMS constraints.
2. **Foundation:** инициализировать Git и Next.js, зафиксировать Node/pnpm, strict TypeScript, ESLint, Tailwind, Vitest, Testing Library, Playwright и CI.
3. **Content platform:** утвердить CMS, схемы, preview, image/file pipeline и typed adapter.
4. **Design system:** токены двух НКО, typography, responsive grid, accessible primitives, content patterns и motion tokens.
5. **Core pages:** главная, две НКО, команды, проекты, публикации, события, услуги и контакты.
6. **Catalogs:** URL-based filters, pagination, библиотека, file viewer/download, related content.
7. **Forms:** заявки, обратная связь, consent, spam protection, rate limiting, notifications и retention.
8. **Interactive MVP:** общий quiz/test engine, затем один quest pilot; сложные игры — отдельными вертикальными срезами.
9. **Quality:** unit/component/E2E, keyboard, WCAG 2.2 AA, reduced motion, Core Web Vitals, security review и content QA.
10. **Launch:** redirects, sitemap/robots, structured data, analytics consent, backups, monitoring, editor training и runbook.

Следующий безопасный шаг после согласования blueprint — инициализировать только foundation и CMS adapter contract, не наполняя сайт страницами-заглушками.
