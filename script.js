"use strict";

const content = window.siteContent;
const main = document.querySelector("main");
const navigation = document.querySelector("#navigation");
const viewer = document.querySelector("#photo-viewer");
let lastPhotoButton;
const galleryCopyObserver = new ResizeObserver(entries => {
  for (const { target: copy, contentRect } of entries) {
    const toggle = copy.parentElement.nextElementSibling;
    const lineHeight = parseFloat(getComputedStyle(copy).lineHeight);
    toggle.hidden = contentRect.height <= lineHeight * 3 + 0.5;
  }
});

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label, url, className) {
  const node = element("a", className, label);
  // Only allow ordinary web links, email, and local paths in editable content.
  if (/^(https?:|mailto:)/i.test(url) || !/^[a-z][a-z\d+.-]*:|^\/\//i.test(url)) node.href = url;
  return node;
}

function paragraphs(parent, text) {
  if (!text) return;
  for (const paragraph of text.split(/\n\s*\n/)) parent.append(element("p", "", paragraph));
}

function linkRow(links) {
  const row = element("div", "text-links");
  for (const item of links || []) row.append(link(item.label, item.url));
  return row;
}

function section(title, subtitle) {
  const node = element("section", "home-section");
  const heading = element("div", "section-heading");
  heading.append(element("h2", "", title));
  if (subtitle) heading.append(element("span", "section-note", subtitle));
  node.append(heading);
  return node;
}

function renderHome() {
  const page = element("div", "home-page");
  const hero = element("section", "hero");
  const photoColumn = element("div", "photo-column");
  const photos = element("div", "portrait-pair");
  for (const photo of [
    { src: "assets/images/profile/portrait.jpg", alt: "Portrait of Nitin Kumar", className: "portrait" },
    { src: "assets/images/profile/full-body.jpg", alt: "Full-body photo of Nitin Kumar beside a river", className: "full-body" }
  ]) {
    const img = element("img", photo.className);
    img.src = photo.src;
    img.alt = photo.alt;
    img.width = photo.className === "portrait" ? 600 : 492;
    img.height = photo.className === "portrait" ? 769 : 1080;
    photos.append(img);
  }
  photoColumn.append(photos, linkRow(content.links));
  const bio = element("div", "bio");
  bio.append(element("p", "eyebrow", "Hello, I’m"), element("h1", "", content.name));
  paragraphs(bio, content.introduction);
  paragraphs(bio, content.about);
  const researchInterests = element("div", "interest-tags");
  for (const interest of ["Deep learning", "Multimodal AI", "AI applications", "AI evaluations"]) researchInterests.append(element("span", "", interest));
  bio.append(researchInterests);
  const education = element("aside", "education");
  education.setAttribute("aria-label", "Education");
  education.append(element("p", "eyebrow", "Education"), element("h2", "", content.education.institution), element("p", "degree", content.education.degree), element("p", "muted", content.education.dates), element("p", "gpa", content.education.detail));
  hero.append(photoColumn, bio, education);
  page.append(hero);

  const current = section("Ongoing projects & collaborations", "What I’m currently working on");
  const cards = element("div", "research-grid");
  content.currentProjects.forEach((project, index) => {
    const card = element("article", "research-card");
    card.append(element("span", "card-number", `0${index + 1}`), element("h3", "", project.title), element("p", "project-context", project.context), element("p", "", project.description));
    cards.append(card);
  });
  current.append(cards);
  page.append(current);

  const experience = section("Research experience", "People & places");
  for (const item of content.experience) {
    const row = element("article", "experience-row");
    const body = element("div");
    body.append(element("h3", "", item.title), element("p", "project-context", item.role), element("p", "", item.description));
    if (item.links) body.append(linkRow(item.links));
    row.append(element("p", "date", item.dates), body);
    experience.append(row);
  }
  page.append(experience);

  const publications = section("Publications", "Selected research");
  for (const paper of content.publications) {
    const article = element("article", "publication");
    const meta = element("div", "paper-meta");
    meta.append(element("span", "venue", paper.venue), element("span", "muted", paper.status));
    const title = element("h3");
    title.append(link(paper.title, paper.url));
    const authors = element("p", "authors");
    paper.authors.split(content.name).forEach((part, index) => {
      if (index) authors.append(element("strong", "", content.name));
      authors.append(document.createTextNode(part));
    });
    article.append(meta, title, authors, element("p", "", paper.description), link("Read paper ↗", paper.url, "paper-link"));
    publications.append(article);
  }
  page.append(publications);

  const teaching = section("Teaching", "Learning, together");
  for (const item of content.teaching) {
    const row = element("article", "teaching-row");
    const body = element("div");
    const title = element("h3");
    title.append(item.url ? link(item.title, item.url) : document.createTextNode(item.title));
    body.append(title, element("p", "muted", item.detail));
    row.append(body, element("span", "date", item.dates));
    teaching.append(row);
  }
  page.append(teaching);

  if (content.projects?.length) {
    const projects = section("Other things I’ve built", "Code & experiments");
    const projectGrid = element("div", "research-grid");
    for (const item of content.projects) {
      const card = element("article", "small-project");
      card.append(element("h3", "", item.title), element("p", "", item.description), linkRow([{ label: "Code ↗", url: item.url }, ...(item.website ? [{ label: "Website ↗", url: item.website }] : [])]));
      projectGrid.append(card);
    }
    projects.append(projectGrid);
    page.append(projects);
  }

  const highlights = section("A few other milestones");
  const list = element("ul", "highlights");
  for (const item of content.highlights) list.append(element("li", "", item));
  highlights.append(list);
  page.append(highlights);

  const contact = element("section", "contact");
  contact.append(element("p", "eyebrow", "Say hello"), element("h2", "", "Ideas are better shared."), link(content.email, `mailto:${content.email}`));
  page.append(contact);
  return page;
}

function pageIntro(eyebrow, title, note) {
  const header = element("header", "page-intro");
  header.append(element("p", "eyebrow", eyebrow), element("h1", "", title));
  const noteBlock = element("div", "note-block");
  paragraphs(noteBlock, note);
  header.append(noteBlock);
  return header;
}

function dateLabel(value) {
  const node = element("time", "date");
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const date = new Date(`${value}T00:00:00`);
    if (!Number.isNaN(date.getTime())) {
      node.dateTime = value;
      node.textContent = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      return node;
    }
  }
  node.textContent = value;
  return node;
}

function photoButton(entry) {
  const button = element("button", "image-button");
  button.type = "button";
  button.setAttribute("aria-label", `Enlarge image: ${entry.title || entry.alt}`);
  button.setAttribute("aria-haspopup", "dialog");
  const img = element("img");
  img.src = entry.image;
  img.alt = entry.alt;
  img.loading = "lazy";
  button.append(img, element("span", "enlarge-hint", "View photo ↗"));
  button.addEventListener("click", () => {
    lastPhotoButton = button;
    const enlarged = document.querySelector("#viewer-image");
    enlarged.src = entry.image;
    enlarged.alt = entry.alt;
    document.querySelector("#viewer-caption").textContent = entry.title || entry.alt;
    viewer.showModal();
  });
  return button;
}

function galleryDescription(text, id) {
  const description = element("div", "gallery-description");
  const excerpt = element("div", "gallery-excerpt");
  excerpt.id = id;
  const copy = element("p", "", text);
  excerpt.append(copy);
  const toggle = element("button", "gallery-copy-toggle", "...");
  toggle.type = "button";
  toggle.hidden = true;
  toggle.setAttribute("aria-controls", id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Expand description");
  toggle.addEventListener("click", () => {
    const expanded = excerpt.classList.toggle("is-expanded");
    toggle.textContent = expanded ? "Show less" : "...";
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Collapse description" : "Expand description");
  });
  description.append(excerpt, toggle);
  galleryCopyObserver.observe(copy);
  return description;
}

function renderGallery(data, { eyebrow = data.eyebrow, compact = false } = {}) {
  const page = element("div", "personal-page");
  page.append(pageIntro(eyebrow, data.title, data.note));
  if (!data.entries.length) {
    const empty = element("div", "empty-state");
    empty.append(element("span", "empty-mark", "✳"), element("p", "", data.empty || "There’s more to this story. Coming soon."));
    page.append(empty);
    return page;
  }
  const grid = element("div", compact ? "gallery-grid compact-grid" : "gallery-grid");
  for (const [index, entry] of data.entries.entries()) {
    const card = element("article", "gallery-card");
    if (entry.image) card.append(photoButton(entry));
    const caption = element("div", "gallery-caption");
    if (entry.date) caption.append(dateLabel(entry.date));
    if (entry.title) caption.append(element("h2", "", entry.title));
    if (compact) {
      const text = [entry.caption, entry.story].filter(Boolean).join("\n\n") || (!entry.title && entry.alt);
      if (text) caption.append(galleryDescription(text, `${data.id}-description-${index}`));
    } else {
      paragraphs(caption, entry.caption);
      if (entry.story) {
        const details = element("details");
        details.append(element("summary", "", "Read the story"));
        const story = element("div", "expanded-story");
        paragraphs(story, entry.story);
        details.append(story);
        caption.append(details);
      }
    }
    if (caption.childNodes.length) card.append(caption);
    grid.append(card);
  }
  page.append(grid);
  return page;
}

function renderQuotes() {
  const data = content.quoteBank;
  const page = element("div", "personal-page");
  page.append(pageIntro("Collected along the way", data.title, data.note));
  if (!data.entries.length) {
    page.append(element("p", "empty-state", "A quiet shelf, waiting for its first words."));
    return page;
  }
  const grid = element("div", "gallery-grid compact-grid");
  for (const entry of data.entries) {
    const figure = element("figure", "gallery-card quote-card");
    if (entry.image) figure.append(photoButton(entry));
    if (entry.text) figure.append(element("blockquote", "", entry.text));
    if (entry.author || entry.source) figure.append(element("figcaption", "", [entry.author, entry.source].filter(Boolean).join(" · ")));
    if (entry.date) figure.append(dateLabel(entry.date));
    grid.append(figure);
  }
  page.append(grid);
  return page;
}

const routes = [
  { id: "home", label: "Home", render: renderHome },
  ...content.galleries.map(gallery => ({ id: gallery.id, label: gallery.label, render: () => renderGallery(gallery, { compact: true }) })),
  { id: "quotes", label: content.quoteBank.label, render: renderQuotes },
  { id: "story", label: content.story.label, render: () => renderGallery(content.story, { eyebrow: "A work in progress" }) }
];

for (const route of routes) navigation.append(link(route.label, `#${route.id}`));

function renderRoute(moveFocus = false) {
  if (viewer.open) viewer.close();
  const route = routes.find(item => `#${item.id}` === location.hash) || routes[0];
  galleryCopyObserver.disconnect();
  main.replaceChildren(route.render());
  for (const anchor of navigation.querySelectorAll("a")) {
    if (anchor.hash === `#${route.id}`) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  }
  document.title = `${content.name} | ${route.id === "home" ? content.tagline : route.label}`;
  if (moveFocus) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.querySelector("#close-viewer").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => {
  if (event.target === viewer) {
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  }
});
viewer.addEventListener("close", () => {
  if (lastPhotoButton?.isConnected) lastPhotoButton.focus();
});
window.addEventListener("hashchange", () => renderRoute(true));
document.querySelector("#footer-name").textContent = content.name;
if (/^(?:https?:\/\/|assets\/\S)/i.test(content.cvUrl)) {
  const cvLink = document.querySelector("#cv-link");
  cvLink.href = content.cvUrl;
  cvLink.hidden = false;
}
renderRoute();
