import { siteContentSchema } from "@/domain/content/schemas";

export const siteContent = siteContentSchema.parse({
  navigation: [
    { label: "Организации", href: "/#organizations" },
    { label: "Проекты", href: "/#projects" },
    { label: "Квиз", href: "/quiz" },
    { label: "Контакты", href: "/#contacts" },
  ],
  organizations: [
    {
      id: "muza",
      slug: "muza",
      name: "АНО ТР «Муза»",
      shortName: "«Муза»",
      focus: "Творческое развитие молодёжи",
      description:
        "Помогает молодым людям раскрывать творческий потенциал через сцену, медиа, совместные проекты и культурные события.",
      themes: ["театр", "кино", "медиа", "творчество"],
      contacts: {
        phone: "+7 952 862-09-12",
        phoneHref: "+79528620912",
        email: "korchagina.ia@mail.ru",
        address: "Рубцовск, ул. Ленина, 206",
      },
      dataStatus: "legacy-placeholder",
    },
    {
      id: "prosto",
      slug: "prosto",
      name: "АНО «ЦРСИ «пРОСТо»»",
      shortName: "ЦРСИ «пРОСТо»",
      focus: "Социальные инициативы и проектная практика",
      description:
        "Развивает общественные инициативы, помогает идеям становиться работающими проектами и объединяет людей вокруг полезных изменений.",
      themes: ["социальные проекты", "краеведение", "спорт", "обучение"],
      contacts: {
        phone: "+7 913 270-04-99",
        phoneHref: "+79132700499",
        email: "nkopro@yandex.ru",
        address: "Рубцовск, ул. Ленина, 206",
      },
      dataStatus: "legacy-placeholder",
    },
  ],
  projects: [
    {
      id: "crooked-mirror",
      slug: "crooked-mirror",
      title: "Кривое ЗеркАло",
      organizationIds: ["muza"],
      summary:
        "Образовательно-творческий проект о медиаграмотности и распознавании манипуляций в молодёжной информационной среде.",
      format: "образование + театр",
      imageStatus: "awaiting-current-photo",
      dataStatus: "legacy-placeholder",
    },
    {
      id: "double-first",
      slug: "double-first",
      title: "Дубль первый",
      organizationIds: ["muza"],
      summary:
        "Городская школа, в которой школьники и студенты осваивают фото, видео и создание собственного кино.",
      format: "медиа-школа",
      imageStatus: "awaiting-current-photo",
      dataStatus: "legacy-placeholder",
    },
    {
      id: "idea-bank",
      slug: "idea-bank",
      title: "Копилка идей",
      organizationIds: ["prosto"],
      summary:
        "Пространство проектного арт-креатива, где участники учатся превращать общественно значимую идею в совместное действие.",
      format: "проектная мастерская",
      imageStatus: "awaiting-current-photo",
      dataStatus: "legacy-placeholder",
    },
  ],
  quiz: {
    title: "Три тайника",
    teamSize: 15,
    rounds: 3,
    questions: 30,
    rules: [
      {
        title: "Состав и регистрация",
        text: "Команда состоит из 15 участников. До старта каждый участник указывает фамилию, имя, дату рождения и один контакт.",
      },
      {
        title: "Три тура",
        text: "Квиз состоит из трёх тайников и 30 вопросов: текстовых, фото- и видеоформатов.",
      },
      {
        title: "Один ответ команды",
        text: "Участники обсуждают вопрос вместе, затем команда отправляет общий ответ. После отправки исправить его нельзя.",
      },
      {
        title: "Победитель",
        text: "Сначала учитывается сумма баллов, а при равенстве — меньшее суммарное время ответа, зафиксированное сервером.",
      },
    ],
  },
});
