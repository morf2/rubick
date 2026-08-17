# Agent Skills для проекта

## Установленный рабочий набор

| Категория             | Skill                                       | Назначение                                                                               | Статус проверки                                                                              |
| --------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| UI / UX Design        | `impeccable` 4.1.1                          | typography, spacing, responsive design, accessibility, UX states, polish                 | README и полный SKILL.md проверены; Apache-2.0; commit от 2026-08-16                         |
| Visual Taste          | `taste` 0.1.0                               | art direction, visual direction, layout, композиция, иерархия, отсечение лишнего         | README, SKILL.md и все 3 references проверены; instruction-only; commit от 2026-03-15        |
| Motion / Animation    | `motion-design` 1.0.0                       | осмысленная анимация, timing, easing, choreography, reduced motion                       | LottieFiles; README, SKILL.md и a11y/quality references проверены; MIT; commit от 2026-05-18 |
| React / Next.js       | `vercel-react-best-practices` 1.0.0         | App Router/React rendering, data flow, Server/Client boundaries, hooks, performance      | уже был установлен; совпадает с проверенным upstream Vercel                                  |
| TypeScript            | `vercel-react-best-practices` + `AGENTS.md` | strict typing, typed boundaries, RSC safety, Zod inference                               | отдельный сомнительный TS skill не устанавливался; правила зафиксированы локально            |
| Frontend Architecture | `vercel-composition-patterns` 1.0.0         | composition, state ownership, reusable APIs, борьба с boolean-prop proliferation         | SKILL.md проверен; Vercel; MIT; upstream от 2026-08-12                                       |
| Accessibility         | `impeccable` + `AGENTS.md`                  | WCAG 2.2 AA, responsive, focus, forms, reduced motion                                    | правила проекта имеют приоритет над эстетикой                                                |
| Testing               | `playwright`                                | browser smoke tests, critical flows, responsive and visual verification                  | официальный curated skill OpenAI; SKILL.md и references проверены                            |
| Code Review           | `security-review`                           | high-confidence review с трассировкой пользовательского ввода и проверкой exploitability | уже был установлен; полный SKILL.md проверен                                                 |
| Security              | `security-best-practices`                   | secure-by-default Next.js/React/TypeScript и формальный security report                  | официальный curated skill OpenAI; SKILL.md и ссылки проверены                                |

Новые user-wide skills установлены в `C:\Users\kate1\.codex\skills`. Они доступны Codex после обновления списка навыков/в следующей задаче. Проектные правила находятся в корневом `AGENTS.md`.

## Проверка целостности

Для всех шести новых навыков:

- установленный `SKILL.md` текстово совпадает с проверенной копией источника;
- присутствуют обязательные `name` и `description`;
- все относительные ссылки из `SKILL.md` существуют;
- имена папок корректны; `composition-patterns` использует upstream name `vercel-composition-patterns`;
- scripts из сторонних skills не запускались во время аудита.

Штатный `quick_validate.py` не удалось использовать из-за отсутствующего `PyYAML` в bundled Python. Вместо установки лишней зависимости выполнена эквивалентная проверка frontmatter, имени и ссылок.

## Проверенные и отклоненные варианты

- `Leonxlnx/taste-skill` v2 отклонен: upstream прямо помечает его как experimental, а основной SKILL.md слишком велик для надежного совместного контекста.
- Его v1 отклонен: требует perpetual animations, glassmorphism, Bento-паттерны и активное использование эффектов, что конфликтует с ТЗ.
- `anthropics/skills/webapp-testing` не установлен: skill ориентирован на Python Playwright и имеет открытый вопрос к декларации shell/file-write capabilities. Для этого проекта безопаснее официальный OpenAI `playwright` плюс репозиторные тесты.
- Предустановленные `hyperframes-animation`, `review-animations`, `ui-ux-pro-max` и `frontend-design` не входят в основной маршрут. Их можно вызывать явно для узкой задачи, но они не должны конкурировать с Taste → Impeccable → Motion.

## Конфликты и правила совместного использования

### Taste и Impeccable

Пересекаются в layout и hierarchy. Порядок: Taste задает визуальную идею и композиционный spine; Impeccable проверяет typography, spacing, responsive behavior, accessibility, states и polish. Impeccable не меняет утвержденную art direction без явного запроса.

### Impeccable и Motion Design

Impeccable содержит команду animate, а Motion Design — отдельную motion-систему. Источник решений по timing/easing/choreography — Motion Design; Impeccable может находить UX, a11y и performance дефекты. Команды `overdrive`, `bolder`, `delight` не запускаются автоматически.

### Motion Design и ТЗ

Upstream предлагает три слоя motion и ambient layer. Для этого проекта это рекомендация, а не обязательство. Анимация должна иметь функцию. Ambient/continuous motion выключен по умолчанию; при reduced motion удаляются spatial movement, autoplay, parallax и loops.

### React Best Practices и Composition Patterns

React Best Practices отвечает за rendering/data/performance, Composition Patterns — за API компонентов и ownership state. Не вводить Provider, compound component или memoization без реальной сложности или измеримой пользы.

### Security Best Practices и Security Review

`security-best-practices` применяется при проектировании secure-by-default и подготовке полного отчета. `security-review` используется для аудита существующего кода и сообщает только подтвержденные high-confidence уязвимости. Перед коммитом/релизом использовать оба последовательно: guidance, затем exploitability review.

### Playwright

Установленный skill управляет браузером и smoke-flow, но сам не заменяет `@playwright/test`. После scaffold проекта E2E-спеки хранятся в репозитории и запускаются CI; skill используется для разведки, визуальной проверки и отладки.

## Приоритет правил

1. Текущий запрос пользователя и согласованные решения проекта.
2. Accessibility, security, privacy, data integrity, `prefers-reduced-motion`.
3. Корневой `AGENTS.md`.
4. Узкопрофильный skill для текущей задачи.
5. Общие эстетические рекомендации.

Design skills не применяются к backend/business logic. Ни один skill не может самовольно добавить CMS, библиотеку, анимационный runtime, публичное утверждение или новую архитектурную прослойку.

## Источники

- Impeccable: https://github.com/pbakaus/impeccable
- Taste: https://github.com/Hmbown/taste
- Motion Design: https://github.com/LottieFiles/motion-design-skill
- Vercel Agent Skills: https://github.com/vercel-labs/agent-skills
- OpenAI Skills: https://github.com/openai/skills
