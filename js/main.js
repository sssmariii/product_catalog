import { initWelcomeScreen } from './modules/welcome.js';

function onWelcomeSuccess(userName) {
  console.log('Добро пожаловать,', userName);

  document.getElementById('welcome-screen').style.display = 'none';

  document.getElementById('catalog-screen').style.display = 'block';
}

initWelcomeScreen(onWelcomeSuccess);
