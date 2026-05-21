export function initWelcomeScreen(onSuccess) {
  const form = document.getElementById('welcome-form');
  const nameInput = document.getElementById('user-name');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const userName = nameInput.value.trim();

    if (userName) {
      localStorage.setItem('userName', userName);

      const greetingSpan = document.getElementById('greeting-name');
      if (greetingSpan) {
        greetingSpan.textContent = userName;
      }

      if (onSuccess) {
        onSuccess(userName);
      }
    }
  });
}
