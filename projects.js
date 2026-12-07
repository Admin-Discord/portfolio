const projects = [
  {
    slug: "anna-style", featured: true, category: "Школа стиля",
    title: "Анна Важенина",
    description: "Сайт стилиста и эксперта по личному бренду. Программа школы, индивидуальные консультации и женское сообщество собраны на одной странице."
  },
  {
    slug: "tomsk-cottage", featured: true, category: "Аренда и отдых",
    title: "Коттедж под Томском",
    description: "Лендинг для аренды коттеджа. Показывает дом, тёплый бассейн и площадку для мероприятий, чтобы гости могли оценить место перед бронированием."
  },
  {
    slug: "kristina-gorbunova", featured: true, category: "Музыка и UGC",
    title: "Кристина Горбунова",
    description: "Онлайн-визитка певицы и создательницы контента. Объединяет музыку, личный блог, UGC-портфолио и контакты для сотрудничества."
  },
  {
    slug: "gayane-margaryan", featured: true, category: "Наставничество",
    title: "Гаяне Маргарян",
    description: "Персональный сайт бизнес-наставника. Представляет Гаяне и её подход к работе с предпринимателями."
  },
  {
    slug: "nataliya-site", featured: true, category: "Персональный сайт",
    title: "Наталья Щёголева",
    description: "Сайт для трёх направлений работы: консультаций, фотографии и вокала для детей. Каждому направлению выделили свой раздел."
  },
  {
    slug: "halve-menu", featured: true, category: "Онлайн-меню",
    title: "Halve",
    description: "Цифровое меню с отдельным экраном приветствия и навигацией по категориям."
  },
  {
    slug: "margo-avanesyan", category: "Персональный сайт",
    title: "Марго Аванесян",
    description: "Страница специалиста по диагностике личности. Знакомит посетителей с Марго и её работой."
  },
  {
    slug: "vrezh-card", category: "Онлайн-визитка",
    title: "Вреж Маргарян",
    description: "Личная страница с проектами, соцсетями и контактами. Все ссылки можно открыть с телефона по одному адресу."
  }
];

const pagesBase = "https://admin-discord.github.io/";
const template = document.querySelector("#project");
const featured = document.querySelector("#featured");
const additional = document.querySelector("#additional");

for (const [index, project] of projects.entries()) {
  const card = template.content.cloneNode(true);
  const title = card.querySelector("h3");
  const preview = card.querySelector(".preview");
  const image = preview.querySelector("img");
  const link = card.querySelector(".site-link");
  const url = new URL(project.slug + "/", pagesBase);

  title.textContent = project.title;
  card.querySelector(".category").textContent = project.category;
  card.querySelector(".description").textContent = project.description;
  image.alt = "Первый экран сайта «" + project.title + "»";
  image.src = project.slug + ".jpg";
  if (index === 0) {
    image.loading = "eager";
    image.fetchPriority = "high";
  }
  preview.href = url.href;
  link.href = url.href;
  link.setAttribute("aria-label", "Открыть сайт «" + project.title + "»");
  (project.featured ? featured : additional).append(card);
}

document.querySelector("#more").hidden = !additional.children.length;
const contact = document.querySelector("#contact-link");
contact.href = "https://t.me/boss_arme";
document.querySelector("#contact").hidden = false;


