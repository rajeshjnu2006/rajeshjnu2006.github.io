
// basic SPA-style nav for static hosting
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[data-page]');
  links.forEach(a => a.addEventListener('click', (e) => {
    const page = a.getAttribute('data-page');
    const target = document.querySelector(`#page-${page}`);
    if (target) {
      e.preventDefault();
      // hide all pages
      document.querySelectorAll('[data-pageview]').forEach(el => el.style.display='none');
      target.style.display = 'block';
      history.pushState({}, '', '#' + page);
      window.scrollTo({top:0, behavior:'instant'});
    }
  }));
  // deep-link support
  const hash = location.hash.replace('#','');
  if (hash) {
    const el = document.querySelector(`#page-${hash}`);
    if (el) {
      document.querySelectorAll('[data-pageview]').forEach(x => x.style.display='none');
      el.style.display='block';
    }
  }
});
