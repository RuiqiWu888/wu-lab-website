const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.topbar nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const archive = document.querySelector('#publication-archive');
const publications = window.wuLabPublications || [];
if (archive) {
  const isChinese = document.documentElement.lang === 'zh-CN';
  const byYear = publications.reduce((groups, paper) => {
    (groups[paper[0]] ||= []).push(paper);
    return groups;
  }, {});
  const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  archive.innerHTML = years.map((year, i) => `
    <details class="year-group" ${i === 0 ? 'open' : ''}>
      <summary><span>${year}</span><small>${byYear[year].length} ${isChinese ? '篇' : 'papers'}</small><b>＋</b></summary>
      <div class="year-papers">${byYear[year].map(([pubYear, title, journal, doi, authorsEn = '', authorsZh = '', titleZh = '']) => {
        const shownTitle = isChinese && titleZh ? titleZh : title;
        const authorLine = isChinese && authorsZh ? authorsZh : authorsEn;
        const href = /^https?:/.test(doi) ? doi : `https://doi.org/${doi}`;
        return `<a class="pub" href="${esc(href)}" target="_blank" rel="noreferrer">
          <span class="pub-year">${esc(pubYear)}</span><div><h3>${esc(shownTitle)}</h3>${isChinese && titleZh ? `<p class="pub-original">${esc(title)}</p>` : ''}<p><i>${esc(journal)}</i>${/^https?:/.test(doi) ? '' : ` · DOI: ${esc(doi)}`}</p><p class="pub-authors"><b>${isChinese ? '作者' : 'Authors'}:</b> ${esc(authorLine || 'Author list unavailable')}</p></div><span class="arrow">↗</span>
        </a>`;
      }).join('')}</div>
    </details>`).join('');
}
