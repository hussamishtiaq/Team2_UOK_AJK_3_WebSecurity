// Filters the directory while you type. Typed text is only compared, never inserted into the page as HTML.
const input = document.getElementById('q');
const items = [...document.querySelectorAll('#records li')];
const count = document.getElementById('count');
const empty = document.getElementById('empty');

// Every typed word must be the start of a word in the title or category.
function filter() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const item of items) {
    const terms = item.dataset.search.split(' ');
    item.hidden = !words.every((word) => terms.some((term) => term.startsWith(word)));
    if (!item.hidden) shown += 1;
  }
  count.textContent = words.length ? `${shown} of ${items.length} records` : `${items.length} records, A to Z`;
  empty.hidden = shown > 0;
}

input.value = new URLSearchParams(location.search).get('q') ?? '';
input.addEventListener('input', () => {
  const submitted = document.getElementById('submitted');
  if (submitted) submitted.hidden = true;
  filter();
});
filter();
