export function initWelcomeScreen(onSuccess) {
  const form = document.getElementById('welcome-form');
  const nameInput = document.getElementById('user-name');

  const savedName = localStorage.getItem('userName');
  if (savedName && onSuccess) {
    onSuccess(savedName);
    return;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const userName = nameInput.value.trim();
      if (userName) {
        localStorage.setItem('userName', userName);
        if (onSuccess) onSuccess(userName);
      }
    });
  }
}
