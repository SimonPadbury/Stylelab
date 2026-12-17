// Theme toggler – light / dark / auto (system preference)
// Uses color-scheme + localStorage + accessible toggle buttons

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const lightSwitch = document.querySelector('#lightSwitch');
  const darkSwitch = document.querySelector('#darkSwitch');
  const autoSwitch = document.querySelector('#autoSwitch');

  if (!lightSwitch || !darkSwitch || !autoSwitch) {
    console.warn('Theme toggle buttons not found in DOM');
    return;
  }

  function updateButtons(mode) {
    lightSwitch.setAttribute('aria-pressed', mode === 'light' ? 'true' : 'false');
    darkSwitch.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
    autoSwitch.setAttribute('aria-pressed', mode === 'auto' ? 'true' : 'false');
  }

  function setMode(mode) {
    if (mode === 'auto') {
      html.removeAttribute('data-theme');
      localStorage.removeItem('mode');
      updateButtons('auto');
    } else if (mode === 'light') {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('mode', 'light');
      updateButtons('light');
    } else if (mode === 'dark') {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('mode', 'dark');
      updateButtons('dark');
    }
  }

  const savedMode = localStorage.getItem('mode');

  if (savedMode === 'light') {
    setMode('light');
  } else if (savedMode === 'dark') {
    setMode('dark');
  } else {
    setMode('auto');
  }

  lightSwitch.addEventListener('click', () => setMode('light'));
  darkSwitch.addEventListener('click', () => setMode('dark'));
  autoSwitch.addEventListener('click', () => setMode('auto'));
});

// Copy code to clipboard functionality

function copyCode(btn) {
  const code = btn.nextElementSibling.querySelector('code').innerText;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 2000);
  });
}