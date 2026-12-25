function renderUser() {
    const user = getCurrentUser();
    if (!user) return;

    const nameEl = document.querySelector('[data-testid="user-name"]');
    const roleEl = document.querySelector('[data-testid="user-role"]');

    if (nameEl) nameEl.textContent = user.username;

    if (roleEl) {
        const roleLabels = {
            tester: 'Тестировщик',
            guest: 'Гость'
        };
        roleEl.textContent = roleLabels[user.role] || user.role;
    }
}

function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    const empty = document.getElementById('leaderboard-empty');
    if (!list || !empty) return;

    let results = [];

    try {
        const raw = localStorage.getItem('leaderboard');
        results = raw ? JSON.parse(raw) : [];
    } catch (e) {
        results = [];
    }

    if (!Array.isArray(results) || results.length === 0) {
        list.hidden = true;
        empty.hidden = false;
        return;
    }

    results.sort((a, b) => (b.score || 0) - (a.score || 0));

    list.innerHTML = '';
    results.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} — ${item.score} багов (${item.role || '—'})`;
        list.appendChild(li);
    });

    list.hidden = false;
    empty.hidden = true;
}

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;

    renderUser();
    renderLeaderboard();

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
});
