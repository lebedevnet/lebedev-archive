function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }

function injectBase() {
  const site = window.CONTENT.site;
  document.querySelectorAll('[data-site-title]').forEach(el => el.textContent = site.title);
  document.querySelectorAll('[data-site-role]').forEach(el => el.textContent = site.role);
}

function fillHome() {
  const { site, home } = window.CONTENT;
  qs('[data-hero-label]').textContent = home.heroLabel;
  qs('[data-hero-title]').textContent = home.heroTitle;
  qs('[data-hero-text]').textContent = home.heroText;
  qs('[data-avatar]').src = site.avatar;
  qs('[data-hello-poster]').src = site.helloPoster;
  qs('[data-id-sticker]').src = site.idSticker;
  qs('[data-email]').textContent = site.email;
  qs('[data-telegram]').textContent = site.telegram;
  qs('[data-location]').textContent = site.location;

  const badges = qs('[data-badges]');
  home.badges.forEach(item => {
    const span = document.createElement('span');
    span.className = 'badge';
    span.textContent = item;
    badges.appendChild(span);
  });

  const posters = qsa('[data-poster]');
  posters.forEach((slot, i) => {
    const item = home.posters[i];
    if (!item) return;
    slot.querySelector('[data-poster-title]').textContent = item.title;
    slot.querySelector('[data-poster-text]').textContent = item.text;
    if (item.color === 'poster-rainbow') slot.classList.add('card-rainbow');
    if (item.color === 'poster-paper') slot.classList.add('card-paper');
  });

  qs('[data-expertise-intro]').textContent = home.expertiseIntro;
  const expertiseWrap = qs('[data-expertise-cards]');
  home.expertiseCards.forEach((item, idx) => {
    const colors = ['card-orange', 'card-green', 'card-paper', 'card-dark'];
    const article = document.createElement('article');
    article.className = `skill-card card ${colors[idx % colors.length]}`;
    article.innerHTML = `
      <div class="section-block">
        <span class="label">${item.subtitle}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    expertiseWrap.appendChild(article);
  });

  const statsWrap = qs('[data-stats]');
  const statColors = ['card-yellow', 'card-paper', 'card-dark', 'card-pink'];
  home.profileStats.forEach((item, idx) => {
    const article = document.createElement('article');
    article.className = `stat-card card ${statColors[idx % statColors.length]}`;
    article.innerHTML = `
      <div class="section-block">
        <div class="stat-value">${item.value}</div>
        <div class="stat-label">${item.label}</div>
      </div>
    `;
    statsWrap.appendChild(article);
  });

  qs('[data-profile-title]').textContent = home.profileCard.title;
  qs('[data-profile-text]').textContent = home.profileCard.text;

  const toolsWrap = qs('[data-tools]');
  home.toolbox.forEach((item, idx) => {
    const div = document.createElement('div');
    const colors = ['card-orange', 'card-green', 'card-paper', 'card-yellow'];
    div.className = `tool-chip card ${colors[idx % colors.length]}`;
    div.innerHTML = `<div class="section-block"><strong>${item}</strong></div>`;
    toolsWrap.appendChild(div);
  });

  qs('[data-cta-title]').textContent = home.ctaTitle;
  qs('[data-cta-text]').textContent = home.ctaText;
}

function fillPhoto() {
  const { photo } = window.CONTENT;
  qs('[data-page-title]').textContent = photo.title;
  qs('[data-page-intro]').textContent = photo.intro;
  qs('[data-feature-title]').textContent = photo.featured.title;
  qs('[data-feature-year]').textContent = photo.featured.year;
  qs('[data-feature-description]').textContent = photo.featured.description;
  qs('[data-feature-image]').src = photo.featured.image;

  const gallery = qs('[data-gallery]');
  const colors = ['card-paper', 'card-orange', 'card-green', 'card-yellow', 'card-pink', 'card-dark'];
  photo.grid.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = `photo-card card ${colors[idx % colors.length]}`;
    card.innerHTML = `
      <div class="section-block stack-space">
        <div class="image-slot"><img src="${item.image}" alt="${item.title}"></div>
        <div>
          <span class="label">Photo slot</span>
          <h3>${item.title}</h3>
        </div>
      </div>
    `;
    gallery.appendChild(card);
  });
}

function fillMusic() {
  const { music } = window.CONTENT;
  qs('[data-page-title]').textContent = music.title;
  qs('[data-page-intro]').textContent = music.intro;
  const wrap = qs('[data-releases]');
  const colors = ['card-paper', 'card-orange', 'card-green'];
  music.releases.forEach((item, idx) => {
    const article = document.createElement('article');
    article.className = `release-card card ${colors[idx % colors.length]}`;
    article.innerHTML = `
      <div class="section-block stack-space">
        <div class="image-slot"><img src="${item.cover}" alt="${item.title}"></div>
        <div>
          <span class="label">${item.subtitle}</span>
          <h3>${item.title}</h3>
          <p>${item.note}</p>
          <a class="link-btn" href="${item.linkUrl}">${item.linkText}</a>
        </div>
      </div>
    `;
    wrap.appendChild(article);
  });
}

function fillAbout() {
  const { about } = window.CONTENT;
  qs('[data-page-title]').textContent = about.title;
  qs('[data-page-intro]').textContent = about.intro;
  qs('[data-company]').textContent = about.experience.company;
  qs('[data-role]').textContent = about.experience.role;
  qs('[data-period]').textContent = about.experience.period;

  const points = qs('[data-points]');
  about.experience.points.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    points.appendChild(li);
  });

  const education = qs('[data-education]');
  about.education.forEach((item, idx) => {
    const card = document.createElement('article');
    const colors = ['card-yellow', 'card-paper'];
    card.className = `card ${colors[idx % colors.length]}`;
    card.innerHTML = `
      <div class="section-block">
        <span class="label">Education</span>
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
        <p class="mini-note">${item.period}</p>
      </div>
    `;
    education.appendChild(card);
  });

  const langs = qs('[data-languages]');
  about.languages.forEach((item, idx) => {
    const colors = ['card-green', 'card-paper', 'card-orange'];
    const div = document.createElement('div');
    div.className = `card ${colors[idx % colors.length]}`;
    div.innerHTML = `<div class="section-block"><strong>${item}</strong></div>`;
    langs.appendChild(div);
  });

  const skills = qs('[data-skills]');
  about.skills.forEach((item, idx) => {
    const colors = ['card-paper', 'card-yellow', 'card-pink', 'card-dark'];
    const div = document.createElement('div');
    div.className = `card ${colors[idx % colors.length]}`;
    div.innerHTML = `<div class="section-block"><strong>${item}</strong></div>`;
    skills.appendChild(div);
  });
}

function init() {
  injectBase();
  const page = document.body.dataset.page;
  if (page === 'home') fillHome();
  if (page === 'photo') fillPhoto();
  if (page === 'music') fillMusic();
  if (page === 'about') fillAbout();
}

document.addEventListener('DOMContentLoaded', init);
