const themeToggleBtn = document.getElementById('themeToggle');
const switchHandle = themeToggleBtn.querySelector('.switch-handle');

themeToggleBtn.addEventListener('click', toggleTheme);

function toggleTheme() {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
  themeToggleBtn.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    switchHandle.textContent = '🌙';
  } else {
    switchHandle.textContent = '🌞';
  }
}
s