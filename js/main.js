
// Main JavaScript for Tamiai Shop

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLoader();
    initStickyHeader();
    initObserver();
    updateCartCount();
    initRipple();
    initSupabase();
});

// --- 1. Theme Management ---
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');
    
    // Apply saved theme
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }
    
    // Update button icon if exists
    updateThemeIcon(currentTheme);

    // Event listener
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';
    
    if (currentTheme === 'light') {
        newTheme = 'dark';
        document.documentElement.removeAttribute('data-theme'); // Remove to fallback to default (dark) or set explicitly
        // Since our CSS uses [data-theme="light"] for light and root for dark, removing it is enough if root is dark.
        // But to be explicit and persistent:
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;
    
    if (theme === 'light') {
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// --- 2. Loader ---
function initLoader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            // setTimeout(() => { preloader.style.display = 'none'; }, 500); // handled by CSS transition usually
        });
    } else {
        // Fallback if preloader doesn't exist on some pages
        document.body.classList.add('loaded');
    }
}

// --- 3. Sticky Header ---
function initStickyHeader() {
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// --- 4. Intersection Observer (Fade In Up) ---
function initObserver() {
    const elements = document.querySelectorAll('.fade-in-up');
    if (elements.length === 0) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elements.forEach(el => observer.observe(el));
}

// --- 5. Cart Count ---
function updateCartCount() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;

    const cart = JSON.parse(localStorage.getItem('ts_cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    
    // Optional: Hide badge if 0
    // if (count === 0) badge.style.display = 'none';
    // else badge.style.display = 'flex';
}

// Expose for other scripts
window.updateCartCount = updateCartCount; 

// --- 6. Ripple Effect ---
function initRipple() {
    const ripples = document.querySelectorAll('.ripple');
    ripples.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Simple ripple implementation or just class based
            // If CSS handles it, we might not need JS.
            // But let's add a simple coordinate-based ripple if needed.
            // For now, assuming CSS handles the animation trigger or basic active state.
            
            // Advanced JS Ripple:
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });
}

// --- 7. Supabase Client ---
let supabaseClient = null;
function initSupabase() {
    try {
        if (window.__SUPABASE && window.supabase) {
            supabaseClient = window.supabase.createClient(window.__SUPABASE.url, window.__SUPABASE.key);
        }
    } catch (e) {
        console.warn('Supabase init failed:', e);
    }
}

async function fetchProducts(category) {
    // Fallback to local DataStore when Supabase not available
    if (!supabaseClient) {
        if (window.DataStore && window.DataStore.getProducts) {
            let local = window.DataStore.getProducts();
            if (category && category !== 'Semua Produk') {
                local = local.filter(p => p.category === category);
            }
            return local;
        }
        return [];
    }
    let query = supabaseClient.from('products').select('*').order('id', { ascending: true });
    if (category && category !== 'Semua Produk') {
        query = query.eq('category', category);
    }
    const { data, error } = await query;
    if (error) {
        console.error('Supabase products error:', error);
        return [];
    }
    // Map to existing UI structure
    return (data || []).map(row => ({
        id: String(row.id),
        name: row.name,
        price: Number(row.price),
        oldPrice: row.old_price ? Number(row.old_price) : null,
        image: row.image_url || '',
        category: row.category || 'Lainnya'
    }));
}

// Expose
window.fetchProducts = fetchProducts;
