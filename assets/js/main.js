
// Theme toggle (light/dark)
(function(){
  const btn = document.getElementById('themeToggle');
  const root = document.body;
  // initialize from localStorage
  const saved = localStorage.getItem('theme') || 'light';
  root.classList.remove('light','dark');
  root.classList.add(saved);
  updateButton();

  btn.addEventListener('click', ()=>{
    const cur = root.classList.contains('dark') ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    root.classList.remove('dark','light');
    root.classList.add(next);
    localStorage.setItem('theme', next);
    updateButton();
  });

  function updateButton(){
    if(root.classList.contains('dark')){
      btn.textContent = '☀️ Light';
      btn.classList.remove('btn-outline-primary');
      btn.classList.add('btn-outline-light');
    } else {
      btn.textContent = '🌙 Dark';
      btn.classList.remove('btn-outline-light');
      btn.classList.add('btn-outline-primary');
    }
  }
})();
