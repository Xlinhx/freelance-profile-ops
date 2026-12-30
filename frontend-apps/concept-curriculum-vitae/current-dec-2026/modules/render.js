/**
 * Dựng CV một cột từ window.cvData. Chỉ một bố cục dùng chung cho web và bản in,
 * để PDF và trang web luôn trùng nội dung và thứ tự đọc (quan trọng cho ATS).
 */
(function () {
  'use strict';

  var LANGS = ['vi', 'en'];
  var STORAGE_KEY = 'cv_lang';

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Dữ liệu là của chính dự án; chỉ cho phép thẻ <strong> do nội dung kiểm soát.
  function richText(text) {
    return escapeHtml(text)
      .replace(/&lt;strong&gt;/g, '<strong>')
      .replace(/&lt;\/strong&gt;/g, '</strong>');
  }

  function link(item) {
    if (!item.url) return '<span>' + richText(item.text) + '</span>';
    return '<a href="' + escapeHtml(item.url) + '">' + escapeHtml(item.text) + '</a>';
  }

  function section(id, title, body) {
    return '<section class="cv-section" aria-labelledby="' + id + '-heading">' +
      '<h2 class="cv-section__title" id="' + id + '-heading">' + escapeHtml(title) + '</h2>' +
      body +
    '</section>';
  }

  function entry(item) {
    var links = item.links && item.links.length
      ? '<p class="cv-entry__links">' + item.links.map(link).join(' · ') + '</p>'
      : '';
    var meta = item.meta ? '<p class="cv-entry__meta">' + richText(item.meta) + '</p>' : '';
    return (
      '<article class="cv-entry">' +
        '<header class="cv-entry__head">' +
          '<h3 class="cv-entry__title">' + richText(item.title) + '</h3>' +
          '<time class="cv-entry__period">' + richText(item.period) + '</time>' +
        '</header>' +
        meta + links +
        '<p class="cv-entry__scope">' + escapeHtml(item.scope) + '</p>' +
        '<ul class="cv-entry__bullets">' +
          item.bullets.map(function (b) { return '<li>' + richText(b) + '</li>'; }).join('') +
        '</ul>' +
      '</article>'
    );
  }

  function render(lang) {
    var d = window.cvData[lang];
    var L = d.labels;
    document.documentElement.lang = lang;
    document.title = d.meta.title;
    document.querySelector('meta[name="description"]').setAttribute('content', d.meta.description);

    var header =
      '<header class="cv-header">' +
        '<h1 class="cv-header__name">' + escapeHtml(d.name) + '</h1>' +
        '<p class="cv-header__headline">' + escapeHtml(d.headline) + '</p>' +
        '<p class="cv-header__contact">' + d.contact.map(function (row) {
          return '<span class="cv-contact-row">' + row.map(link).join('<span class="sep"> | </span>') + '</span>';
        }).join('') + '</p>' +
      '</header>';

    var exp = d.experience;
    var experience =
      '<div class="cv-role">' +
        '<p class="cv-role__title"><strong>' + escapeHtml(exp.role) + '</strong> · ' + escapeHtml(exp.org) + '</p>' +
        '<time class="cv-entry__period">' + escapeHtml(exp.period) + '</time>' +
      '</div>' +
      (exp.collaboration ? '<p class="cv-collaboration">' + escapeHtml(exp.collaboration) + '</p>' : '') +
      exp.entries.map(entry).join('');

    var skills =
      '<ul class="cv-skills">' +
        d.skills.map(function (s) {
          return '<li><strong>' + escapeHtml(s.group) + ':</strong> ' + escapeHtml(s.items) + '</li>';
        }).join('') +
      '</ul>';

    var ed = d.education;
    var education =
      '<article class="cv-entry cv-education">' +
        '<header class="cv-edu">' +
          '<h3 class="cv-edu__major">' + escapeHtml(ed.major) + '</h3>' +
          '<time class="cv-edu__period">' + escapeHtml(ed.period) + '</time>' +
          '<p class="cv-edu__school">' + escapeHtml(ed.school) + '</p>' +
        '</header>' +
      '</article>';

    document.getElementById('cv').innerHTML =
      header +
      section('summary', L.summary, '<p class="cv-summary">' + richText(d.summary) + '</p>') +
      section('experience', L.experience, experience) +
      section('projects', L.projects, d.projects.map(entry).join('')) +
      section('skills', L.skills, skills) +
      section('education', L.education, education) +
      '<footer class="cv-footer">' + escapeHtml(d.meta.updated) + '</footer>';

    document.getElementById('print-label').textContent = L.print;
    document.getElementById('download-label').textContent = L.download;
    document.getElementById('download-btn').href = 'cv-2026-12-' + lang + '.pdf';
    document.getElementById('nav-versions').textContent = L.versions;
    document.getElementById('nav-versions').href = '../?lang=' + lang;
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });
  }

  function pickLang() {
    var fromQuery = new URLSearchParams(window.location.search).get('lang');
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* bỏ qua chế độ riêng tư */ }
    var lang = fromQuery || saved || 'en';
    return LANGS.indexOf(lang) === -1 ? 'en' : lang;
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* bỏ qua */ }
    var url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);
    render(lang);
  }

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
  });
  document.getElementById('print-btn').addEventListener('click', function () { window.print(); });

  render(pickLang());
})();
