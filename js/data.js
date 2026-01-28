/**
 * Data Management Module
 * Handles persistence to localStorage and CRUD operations
 */

const DB_KEYS = {
    USERS: 'ks_users_v2', // Changed key to force re-seeding
    PRODUCTS: 'ks_products_veg_v2', // Changed key to force re-seeding
    BLOGS: 'ks_blogs_v2', // Changed key to force re-seeding
    ORDERS: 'ks_orders_v2', // Changed key to force re-seeding
    SETTINGS: 'ks_settings'
};

// Initial Data Seeding
function initDB() {
    if (!localStorage.getItem(DB_KEYS.BLOGS)) {
        const initialBlogs = [
            {
                id: 'b1',
                title: '5 Manfaat Bayam untuk Kesehatan',
                excerpt: 'Bayam kaya akan zat besi dan vitamin yang baik untuk tubuh...',
                content: 'Bayam adalah superfood yang...',
                image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                date: new Date().toISOString(),
                category: 'Tips Kesehatan'
            },
            {
                id: 'b2',
                title: 'Resep Sup Sayur Sehat',
                excerpt: 'Cara membuat sup sayur lezat dan bergizi dalam 15 menit...',
                content: 'Bahan-bahan: Wortel, Kentang, Brokoli...',
                image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                date: new Date().toISOString(),
                category: 'Resep'
            }
        ];
        localStorage.setItem(DB_KEYS.BLOGS, JSON.stringify(initialBlogs));
    }

    if (!localStorage.getItem(DB_KEYS.USERS)) {
        const initialUsers = [
            {
                id: 'u1',
                name: 'Administrator',
                email: 'admin@kipangshop.com',
                password: 'admin', // In real app, hash this!
                role: 'admin',
                joinedAt: new Date().toISOString()
            },
            {
                id: 'u2',
                name: 'John Doe',
                email: 'user@kipangshop.com',
                password: 'user',
                role: 'user',
                joinedAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(initialUsers));
    }

    if (!localStorage.getItem(DB_KEYS.PRODUCTS)) {
        const initialProducts = [
            {
                id: 'p1',
                name: 'Bayam Hijau Segar (Ikat)',
                price: 5000,
                oldPrice: 7000,
                category: 'Sayuran Daun',
                image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 50,
                description: 'Bayam hijau segar langsung dari petani. Kaya akan zat besi dan vitamin.'
            },
            {
                id: 'p2',
                name: 'Wortel Brastagi (1kg)',
                price: 15000,
                oldPrice: 18000,
                category: 'Umbi-umbian',
                image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 30,
                description: 'Wortel manis dan renyah, cocok untuk jus atau sup.'
            },
            {
                id: 'p3',
                name: 'Tomat Merah Segar (1kg)',
                price: 12000,
                oldPrice: 15000,
                category: 'Buah Sayur',
                image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 40,
                description: 'Tomat merah matang sempurna, kaya likopen.'
            },
            {
                id: 'p4',
                name: 'Brokoli Hijau (Per Bonggol)',
                price: 18000,
                oldPrice: 22000,
                category: 'Bunga Sayur',
                image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 25,
                description: 'Brokoli segar bebas pestisida, sumber serat yang baik.'
            },
            {
                id: 'p5',
                name: 'Kentang Dieng (1kg)',
                price: 20000,
                oldPrice: 24000,
                category: 'Umbi-umbian',
                image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 60,
                description: 'Kentang kualitas premium, cocok untuk goreng atau rebus.'
            },
            {
                id: 'p6',
                name: 'Selada Keriting (Ikat)',
                price: 8000,
                oldPrice: 10000,
                category: 'Sayuran Daun',
                image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 35,
                description: 'Selada segar dan renyah untuk salad atau lalapan.'
            },
             {
                id: 'p7',
                name: 'Cabai Merah Keriting (250g)',
                price: 15000,
                oldPrice: 20000,
                category: 'Bumbu Dapur',
                image: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 45,
                description: 'Cabai merah pedas segar, penambah selera makan.'
            },
             {
                id: 'p8',
                name: 'Bawang Merah Brebes (500g)',
                price: 25000,
                oldPrice: 30000,
                category: 'Bumbu Dapur',
                image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 55,
                description: 'Bawang merah harum, bumbu wajib masakan nusantara.'
            },
            {
                id: 'p9',
                name: 'Paket Sayur Asem',
                price: 10000,
                oldPrice: 12000,
                category: 'Paket Hemat',
                image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 20,
                description: 'Paket lengkap sayur asem: jagung, labu, kacang panjang, dll.'
            },
            {
                id: 'p10',
                name: 'Kale Organik (250g)',
                price: 25000,
                oldPrice: 30000,
                category: 'Organik',
                image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                stock: 15,
                description: 'Kale organik segar, superfood untuk smoothie atau salad.'
            }
        ];
        localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(initialProducts));
    }
}

// Data Access Object
const DataStore = {
    // Users
    getUsers: () => JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]'),
    
    saveUser: (user) => {
        const users = DataStore.getUsers();
        if (user.id) {
            // Update
            const index = users.findIndex(u => u.id === user.id);
            if (index !== -1) users[index] = { ...users[index], ...user };
        } else {
            // Create
            user.id = 'u' + Date.now();
            user.joinedAt = new Date().toISOString();
            users.push(user);
        }
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
        return user;
    },

    deleteUser: (id) => {
        let users = DataStore.getUsers();
        users = users.filter(u => u.id !== id);
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
    },

    findUserByEmail: (email) => {
        const users = DataStore.getUsers();
        return users.find(u => u.email === email);
    },

    // Products
    getProducts: () => JSON.parse(localStorage.getItem(DB_KEYS.PRODUCTS) || '[]'),
    
    saveProduct: (product) => {
        const products = DataStore.getProducts();
        if (product.id) {
            const index = products.findIndex(p => p.id === product.id);
            if (index !== -1) products[index] = { ...products[index], ...product };
        } else {
            product.id = 'p' + Date.now();
            products.push(product);
        }
        localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
        return product;
    },

    deleteProduct: (id) => {
        let products = DataStore.getProducts();
        products = products.filter(p => p.id !== id);
        localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
    },

    getProductById: (id) => {
        const products = DataStore.getProducts();
        return products.find(p => p.id === id);
    },

    // Blogs
    getBlogs: () => JSON.parse(localStorage.getItem(DB_KEYS.BLOGS) || '[]'),

    getBlogById: (id) => {
        const blogs = DataStore.getBlogs();
        return blogs.find(b => b.id === id);
    },

    // Orders
    getOrders: () => JSON.parse(localStorage.getItem(DB_KEYS.ORDERS) || '[]'),

    getOrdersByUserId: (userId) => {
        const orders = DataStore.getOrders();
        return orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    saveOrder: (order) => {
        const orders = DataStore.getOrders();
        order.id = 'ord-' + Date.now();
        order.date = new Date().toISOString();
        orders.push(order);
        localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify(orders));
        return order;
    }
};

// Initialize DB on load
initDB();
