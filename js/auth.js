/**
 * Authentication Module
 * Handles Login, Register, Logout, and Session Management
 * Depends on DataStore from data.js
 */

const SESSION_KEY = 'ts_session';
const THEME_KEY = 'ts_theme';

const Auth = {
    SESSION_KEY: SESSION_KEY,
    
    // Login
    login: (email, password) => {
        const user = DataStore.findUserByEmail(email);
        if (user && user.password === password) {
            // Remove sensitive data before storing in session
            const sessionUser = { ...user };
            delete sessionUser.password;
            
            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
            return { success: true, user: sessionUser };
        }
        return { success: false, message: 'Invalid email or password' };
    },

    // Register
    register: (name, email, password, role = 'user') => {
        if (DataStore.findUserByEmail(email)) {
            return { success: false, message: 'Email already exists' };
        }
        
        const newUser = { name, email, password, role };
        DataStore.saveUser(newUser);
        
        // Auto login after register
        return Auth.login(email, password);
    },

    // Logout
    logout: () => {
        localStorage.removeItem(SESSION_KEY);
        window.location.href = 'login.html';
    },

    // Get Current User
    getUser: () => {
        const session = localStorage.getItem(SESSION_KEY);
        return session ? JSON.parse(session) : null;
    },

    // Check if user is admin
    isAdmin: () => {
        const user = Auth.getUser();
        return user && user.role === 'admin';
    },

    // Check Auth Middleware
    requireAuth: (allowedRoles = []) => {
        const user = Auth.getUser();
        if (!user) {
            window.location.href = 'login.html';
            return null;
        }
        
        if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
            alert('Access Denied: You do not have permission to view this page.');
            window.location.href = 'index.html';
            return null;
        }
        
        return user;
    },

    // Update UI based on auth state
    updateHeaderUI: () => {
        const user = Auth.getUser();
        const iconContainer = document.querySelector('.header-icons');
        
        if (!iconContainer) return;

        // Find existing user icon link
        const userLink = iconContainer.querySelector('a[href="login.html"]');
        
        if (user) {
            // Logged in
            if (userLink) {
                // Change User Icon link to Profile or Admin Dashboard
                const targetUrl = user.role === 'admin' ? 'admin.html' : 'profile.html';
                userLink.href = targetUrl;
                userLink.title = `Logged in as ${user.name}`;
                
                // Add Notification Bell
                if (!document.getElementById('notif-btn')) {
                    const notifBtn = document.createElement('div');
                    notifBtn.className = 'icon-item';
                    notifBtn.id = 'notif-btn';
                    notifBtn.style.cursor = 'pointer';
                    notifBtn.onclick = () => window.location.href = 'profile.html'; // Go to profile/orders
                    
                    // Count active orders
                    let activeCount = 0;
                    if (typeof DataStore !== 'undefined' && DataStore.getOrdersByUserId) {
                        const orders = DataStore.getOrdersByUserId(user.id);
                        activeCount = orders.filter(o => o.status !== 'Selesai' && o.status !== 'Dibatalkan').length;
                    }
                    
                    let badgeHtml = '';
                    if (activeCount > 0) {
                        badgeHtml = `<span class="badge" style="background: #ff9800;">${activeCount}</span>`;
                    }
                    
                    notifBtn.innerHTML = `<i class="far fa-bell"></i>${badgeHtml}`;
                    notifBtn.title = 'Notifikasi Pesanan';
                    
                    // Insert before User Icon
                    iconContainer.insertBefore(notifBtn, userLink);
                }

                // Add Logout Button
                if (!document.getElementById('logout-btn')) {
                    const logoutBtn = document.createElement('div');
                    logoutBtn.className = 'icon-item';
                    logoutBtn.id = 'logout-btn';
                    logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i>';
                    logoutBtn.title = 'Keluar';
                    logoutBtn.onclick = Auth.logout;
                    iconContainer.appendChild(logoutBtn);
                }
            }
        }
    }
};

function getStoredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
}

function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
        if (theme === 'dark') {
            toggle.innerHTML = '<i class="fas fa-sun"></i>';
            toggle.title = 'Mode terang';
        } else {
            toggle.innerHTML = '<i class="fas fa-moon"></i>';
            toggle.title = 'Mode gelap';
        }
    }
}

function initThemeToggle() {
    const current = getStoredTheme();
    setTheme(current);

    const iconContainer = document.querySelector('.header-icons');
    if (!iconContainer) return;

    if (document.getElementById('theme-toggle')) {
        return;
    }

    const btn = document.createElement('div');
    btn.className = 'icon-item';
    btn.id = 'theme-toggle';
    btn.style.cursor = 'pointer';
    btn.onclick = function () {
        const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next);
    };

    iconContainer.insertBefore(btn, iconContainer.firstChild);
    setTheme(current);
}

document.addEventListener('DOMContentLoaded', () => {
    setTheme(getStoredTheme());
    initThemeToggle();
    Auth.updateHeaderUI();
});
