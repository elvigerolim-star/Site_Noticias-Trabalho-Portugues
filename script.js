// JS mínimo para interatividade: tema, busca, filtro e newsletter
(function(){
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const searchInput = document.getElementById('searchInput');
  const newsGrid = document.getElementById('newsGrid');
  const yearSpan = document.getElementById('year');

  // set year
  yearSpan.textContent = new Date().getFullYear();

  // theme toggle with persisted preference
  const currentTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if(currentTheme === 'dark') document.documentElement.setAttribute('data-theme','dark'), themeToggle.textContent='🌙';
  else document.documentElement.removeAttribute('data-theme'), themeToggle.textContent='🌞';

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if(isDark){
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme','light');
      themeToggle.textContent='🌞';
      themeToggle.setAttribute('aria-pressed','false');
    } else {
      document.documentElement.setAttribute('data-theme','dark');
      localStorage.setItem('theme','dark');
      themeToggle.textContent='🌙';
      // header>a>title,header>a>p>{color:rgba(1,1,1,1)}
      themeToggle.setAttribute('aria-pressed','true');
    }
  });

  // search: simple client-side filter for titles and descriptions
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const cards = Array.from(newsGrid.querySelectorAll('.card'));
    if(q === ''){
      cards.forEach(c => c.style.display = '');
      return;
    }
    cards.forEach(c => {
      const title = (c.querySelector('h3')?.textContent || '').toLowerCase();
      const desc = (c.querySelector('p')?.textContent || '').toLowerCase();
      if(title.includes(q) || desc.includes(q)) c.style.display = '';
      else c.style.display = 'none';
    });
  });

  // filter by category (simulated)
  window.filterCategory = function(cat){
    const cards = Array.from(newsGrid.querySelectorAll('.card'));
    // show all then hide non-matching by reading data-kicker or inner text
    cards.forEach(c => {
      const kicker = (c.querySelector('.kicker')?.textContent || '').toLowerCase();
      if(kicker.includes(cat.toLowerCase())) c.style.display = '';
      else c.style.display = 'none';
    });
    // scroll to grid
    newsGrid.scrollIntoView({behavior:'smooth'});
  };

  // subscribe (fake)
  window.subscribe = function(e){
    e.preventDefault();
    const email = document.getElementById('email').value;
    if(!email) return alert('Insira um e-mail válido.');
    alert('Obrigado! E-mail cadastrado: ' + email);
    e.target.reset();
  };

  // make cards clickable — open simulated article
  document.querySelectorAll('.card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const link = card.getAttribute('data-link');
      if (link) {
        window.location.href = link;
      } else {
        const title = card.getAttribute('data-title') || card.querySelector('h3')?.textContent;
        alert('Abrir notícia: ' + title + '\n(Em uma app real abriríamos a página da notícia aqui.)');
      }
    });
    // keyboard accessibility
    card.addEventListener('keydown', (ev) => {
      if(ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); card.click(); }
    });
  });

})();
