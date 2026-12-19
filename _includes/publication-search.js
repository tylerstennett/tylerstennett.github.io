const search = document.querySelector('.pub-search input');
search.closest('label').hidden = false;
const years = document.querySelectorAll('.year-group');
const papers = Array.from(document.querySelectorAll('.pub-info'), info => ({
  article: info.closest('article'),
  text: info.textContent.toLowerCase()
}));
const status = document.querySelector('.search-status');

function filterPapers() {
  const query = search.value.toLowerCase().trim();
  const words = query.split(/\s+/);
  let matches = 0;
  for (const paper of papers) {
    paper.article.hidden = !words.every(word => paper.text.includes(word));
    if (!paper.article.hidden) matches++;
  }
  for (const year of years) year.hidden = !year.querySelector('.pub:not([hidden])');
  const count = matches === 1 ? '1 publication' : matches + ' publications';
  status.textContent = query ? count : '';
  if (!matches) status.textContent = 'No matching publications. Try another title, author, venue, or year.';
}

search.addEventListener('input', filterPapers);
window.addEventListener('pageshow', filterPapers);
