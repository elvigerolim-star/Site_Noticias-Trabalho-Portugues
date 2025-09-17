// JS mínimo para interatividade: tema, busca, filtro e newsletter
(function(){
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;
  // theme toggle with persisted preference
  const currentTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if(currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme','dark');
    themeToggle.textContent='🌙';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.textContent='🌞';
  }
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
      themeToggle.setAttribute('aria-pressed','true');
    }
  });
})();
