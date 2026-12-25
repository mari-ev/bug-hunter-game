const STORAGE_KEYS = ['username', 'role', 'loginTime'];

function showError(message) {
    const errorDiv = document.getElementById('error');
    if (errorDiv) errorDiv.textContent = message;
}

function clearError() {
    showError('');
}

function login() {
    const usernameInput = document.getElementById('username');
    const roleSelect = document.getElementById('role');

    if (!usernameInput || !roleSelect) return;

    const username = usernameInput.value.trim();
    const role = roleSelect.value;

    if (username === '') {
        showError('⚠️ Введите имя');
        return;
    }

    if (username.length < 2) {
        showError('⚠️ Имя слишком короткое');
        return;
    }

    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
    localStorage.setItem('loginTime', new Date().toISOString());

    clearError();
    window.location.href = 'index.html';
}

function clearForm() {
    const usernameInput = document.getElementById('username');
    const roleSelect = document.getElementById('role');

    if (usernameInput) usernameInput.value = '';
    if (roleSelect) roleSelect.value = 'tester';

    clearError();
    STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
}

function logout() {
    STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    window.location.href = 'login.html';
}

function getCurrentUser() {
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');
    const loginTime = localStorage.getItem('loginTime');

    if (!username) return null;

    return { username, role, loginTime };
}

function requireAuth() {
    if (!getCurrentUser()) {
        window.location.replace('login.html');
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            login();
        });
    }

    const clearBtn = document.getElementById('clear-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearForm);
    }
});
