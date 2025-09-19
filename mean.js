(() => {
  const VALID_ID = '1234';
  const VALID_PASSWORD = '777';
  const REDIRECT_URL = 'http://127.0.0.1:5500/home.html'; 

  const userIdInput = document.getElementById('userId');
  const passwordInput = document.getElementById('password');
  const loginForm = document.getElementById('loginForm');

  function validateCredentials(id, pwd) {
    return id === VALID_ID && pwd === VALID_PASSWORD;
  }

  function handleLoginSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();

    const id = (userIdInput && userIdInput.value || '').trim();
    const pwd = (passwordInput && passwordInput.value || '').trim();

    if (!id || !pwd) return; 

    if (validateCredentials(id, pwd)) {
      window.location.href = REDIRECT_URL;
    } else {
      alert('Ошибка пароля');
    }
  }

  function init() {
    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (document.activeElement && 
            (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'BUTTON')) {
          handleLoginSubmit(e);
        }
      }
    });
  }

  init();
})();
