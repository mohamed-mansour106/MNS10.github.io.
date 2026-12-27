// Product data by category
// Prices, sizes and condition wording come from the shop's own Facebook posts (Dec 2026).
// Anything the shop did not price shows "اسأل عن السعر" instead of a made-up number.
const productsByCategory = {
    electronics: {
        title: "موبايلات",
        products: {
            1: {
                title: "هونر 17 mini - رام 3 / ذاكرة 32",
                price: "4650 ج.م",
                image: "img/product/fb-honor17mini.jpg",
                description: "جديد من هونر 17 mini، رام 3 وذاكرة 32 جيجا.",
                specs: ["رام 3 جيجا", "ذاكرة 32 جيجا", "جديد"]
            },
            2: {
                title: "هونر 17 mini - رام 2 / ذاكرة 16",
                price: "4150 ج.م",
                image: "img/product/fb-honor17mini.jpg",
                description: "جديد من هونر 17 mini، رام 2 وذاكرة 16 جيجا.",
                specs: ["رام 2 جيجا", "ذاكرة 16 جيجا", "جديد"]
            },
            3: {
                title: "ايفون xs",
                price: "اسأل عن السعر",
                image: "img/product/iphonexls1.png",
                description: "ايفون xs مساحة 256 بطارية 73.",
                specs: ["مساحة 256", "بطارية 73", "نموذج M", "شريحة", "وتر بروف", "كسر زيرو عليه ضريبه", "الموبايل وارد من الخارج", "لا يوجد شاحن نهائي"]
            },
            4: {
                title: "هواوي نوفا Y61",
                price: "4000 ج.م",
                image: "img/product/phone2.png",
                description: "تليفون هواوي نوفا Y61 رامات 4 جيجا وذاكرة 64 جيجا.",
                specs: ["رامات 4 جيجا", "ذاكرة 64 جيجا", "بالكرتونه بجميع مشتملاته", "استعمال حريمي 3 شهور", "يدعم مستشعر البصمة"]
            },
            5: {
                title: "شاحن سامسونج adapter",
                price: "150 ج.م",
                image: "img/product/charger1.png",
                description: "شاحن سامسونج adapter موجود بكميات.",
                specs: ["شاحن سريع", "حالة ممتازة", "adapter", "متوفر بكميات"]
            },
            6: {
                title: "سماعات رياضية بلوتوث",
                price: "299 ج.م",
                image: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=600",
                description: "سماعات لاسلكية للرياضة والاستخدام اليومي.",
                specs: ["بلوتوث 5.3", "إلغاء الضوضاء النشط", "مقاومة للماء IPX7", "عمر البطارية 24 ساعة"]
            }
        }
    },
    fashion: {
        title: "أثاث منزلي",
        products: {
            7: {
                title: "2 سرير عمولة",
                price: "6500 ج.م",
                image: "img/product/bed2.jpg",
                description: "اتنين سرير عمولة.",
                specs: ["سريرين عمولة", "خشب زان", "حالة جيده"]
            }
        }
    },
    home: {
        title: "أجهزة منزلية",
        products: {
            8: {
                title: "ثلاجة يونيون اير 320 لتر",
                price: "11500 ج.م",
                image: "img/product/fb-unionair.jpg",
                description: "ثلاجة يونيون اير سعة 320 لتر، ديفروست، ضمان 10 سنين.",
                specs: ["السعة 320 لتر", "التحكم والتبريد ديفروست", "ضمان 10 سنين"]
            },
            9: {
                title: "ديب فريزر ستار فيجن",
                price: "اسأل عن السعر",
                image: "img/product/fb-deepfreezer.jpg",
                description: "ديب فريزر ستار فيجن أفقي فرز تاني بالكرتونة، ضمان سنة من المعرض، متوفر 450 و350 و250 لتر.",
                specs: ["450 لتر", "350 لتر", "250 لتر", "ماتور ال جي", "سلفر / أسود / أبيض", "استنلس داخلي", "باب زجاجي جرار", "يمكن تشغيله كثلاجة", "لوحة تحكم أمامية", "إضاءة داخلية", "قفل ومفتاح", "عجل متحرك", "تجميد سريع"]
            },
            10: {
                title: "ثلاجة ميني بار فرز تاني",
                price: "5888 ج.م",
                image: "img/product/fb-minibar.jpg",
                description: "تلاجات ميني بار فرز تاني، باب واحد.",
                specs: ["باب واحد", "فرز تاني"]
            },
            11: {
                title: "شاشة توشيبا 43 بوصة",
                price: "اسأل عن السعر",
                image: "img/product/fb-toshiba43.jpg",
                description: "شاشة توشيبا 43 بوصة.",
                specs: ["43 بوصة", "توشيبا"]
            },
            12: {
                title: "شاشة 32 فرز تاني",
                price: "3750 ج.م",
                image: "img/product/fb-screens.jpg",
                description: "شاشة 32 عادية فرز تاني بالكرتونة والضمان 6 شهور.",
                specs: ["32 بوصة", "عادية", "فرز تاني", "بالكرتونة", "ضمان 6 شهور"]
            },
            13: {
                title: "شاشة 43 سمارت فرز تاني",
                price: "8350 ج.م",
                image: "img/product/fb-screens.jpg",
                description: "شاشة 43 سمارت فرز تاني بالكرتونة والضمان 6 شهور.",
                specs: ["43 بوصة", "سمارت", "فرز تاني", "بالكرتونة", "ضمان 6 شهور"]
            },
            14: {
                title: "شاشة 50 سمارت فرز تاني",
                price: "11750 ج.م",
                image: "img/product/fb-screens.jpg",
                description: "شاشة 50 سمارت فرز تاني بالكرتونة والضمان 6 شهور.",
                specs: ["50 بوصة", "سمارت", "فرز تاني", "بالكرتونة", "ضمان 6 شهور"]
            },
            15: {
                title: "غسالة فريش فوق اتوماتيك 10 كيلو",
                price: "اسأل عن السعر",
                image: "img/product/fb-washer.jpg",
                description: "غسالة فريش فوق اتوماتيك 10 كيلو، باب هيدروليك، 600 لفة في الدقيقة.",
                specs: ["10 كيلو", "فوق اتوماتيك", "باب هيدروليك", "600 لفة في الدقيقة"]
            },
            16: {
                title: "سخان ستار فيجن",
                price: "2500 ج.م",
                image: "img/product/fb-heater.jpg",
                description: "سخان ستار فيجن، ضمان سنة من الشركة.",
                specs: ["ضمان سنة من الشركة"]
            },
            17: {
                title: "ثلاجة 18 قدم",
                price: "15000 ج.م",
                image: "img/product/fridge.png",
                description: "تلاجه تمنتاشر قدم.",
                specs: ["18 قدم", "الكومبو 500", "الباب الزجاج", "عرض الجمله"]
            },
            18: {
                title: "تلاجة اليكتروستار فرز تاني",
                price: "اسأل عن السعر",
                image: "img/product/FRIDE4.jpg",
                description: "تلاجة اليكتروستار فرز تاني.",
                specs: ["340 لتر", "12 قدم مكعب", "فرز تاني"]
            },
            19: {
                title: "فريزر سب فرز تاني",
                price: "اسأل عن السعر",
                image: "img/product/fridge3.png",
                description: "فريزر سب فرز تاني، ماتور LG، السعة 341 لتر.",
                specs: ["فريزر فرز تاني", "غريزر سب", "ماتور LG", "السعة 341 لتر"]
            },
            20: {
                title: "شاشة LG 42 بوصة",
                price: "اسأل عن السعر",
                image: "img/product/tv.jpg",
                description: "شاشة ال جي 42 بوصه LCD، استعمال خفيف.",
                specs: ["42 بوصه", "LCD", "استعمال خفيف"]
            }
        }
    },
    sports: {
        title: "أخري",
        products: {
            21: {
                title: "محضر طعام كينوود",
                price: "2150 ج.م",
                image: "img/product/fb-kenwood.jpg",
                description: "محضر طعام كينوود + خلاط + كبة مفرمة لحمة + مضرب بيض.",
                specs: ["محضر طعام كينوود", "خلاط", "كبة مفرمة لحمة", "مضرب بيض"]
            },
            22: {
                title: "مكواة أرشيا 2000 وات",
                price: "899 ج.م",
                image: "img/product/fb-iron.jpg",
                description: "مكواة أرشيا 2000 وات.",
                specs: ["2000 وات", "أرشيا"]
            },
            23: {
                title: "خلاط تورنيدو 1.5 لتر",
                price: "799 ج.م",
                image: "img/product/fb-blender.jpg",
                description: "خلاط تورنيدو سعة 1.5 لتر.",
                specs: ["1.5 لتر", "تورنيدو"]
            },
            24: {
                title: "مقلاة هوائية",
                price: "اسأل عن السعر",
                image: "img/product/fb-airfryer.jpg",
                description: "مقلاة هوائية بدون زيت، أكل صحي ومقرمش.",
                specs: ["بدون زيت", "تحضير أسرع", "دهون أقل"]
            }
        }
    }
};

// Keep old products object for backward compatibility
const products = productsByCategory.electronics.products;

// Get modal elements
const modal = document.getElementById('productModal');
const closeBtn = document.getElementsByClassName('close')[0];

// Get navigation elements
const navLinks = document.querySelectorAll('.nav-link');
const productsGrid = document.getElementById('productsGrid');
const sectionTitle = document.getElementById('sectionTitle');

// Current category
let currentCategory = 'electronics';

// Add click event to nav links for tab switching
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Get category and load products
        currentCategory = this.getAttribute('data-category');
        loadProducts(currentCategory);
    });
});

// Function to load products by category
// Keep the existing catalog values. Only substitute missing, placeholder, zero, or conflicting prices.
function displayCatalogPrice(product) {
    const fallback = 'اسأل عن السعر';
    const label = String(product.title ?? '').toLowerCase().replace(/[أإآ]/g, 'ا');
    if (/(?:ايفون|iphone)\s*xs\b/i.test(label)) return fallback;
    const value = String(product.price ?? '').trim();
    const normalized = value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15));
    const amount = normalized.match(/^(\d+(?:[٬, ]\d{3})*(?:[.٫]\d{1,2})?)\s*(ج\s*\.?\s*م\.?|جنيه(?: مصري)?|EGP)?$/i);
    if (!amount || Number(amount[1].replace(/[٬, ]/g, '').replace('٫', '.')) <= 0) return fallback;
    return amount[2] ? value : value + ' ج.م';
}

function loadProducts(category) {
    const categoryData = productsByCategory[category];
    
    // Update title
    sectionTitle.textContent = categoryData.title;
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    // Add hardcoded products
    Object.keys(categoryData.products).forEach(productId => {
        const product = categoryData.products[productId];
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-product', productId);
        productCard.setAttribute('data-category', category);
        
        productCard.innerHTML = `
            <div class="product-badge">${displayCatalogPrice(product)}</div>
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                <dl class="card-facts">
                    <div><dt>الحالة</dt><dd>${catalogCondition(product)}</dd></div>
                    <div><dt>التوفر</dt><dd>اسأل عن التوفر</dd></div>
                    <div><dt>الضمان</dt><dd>اسأل عن الضمان</dd></div>
                </dl>
                <button class="btn-buy" type="button">شوف التفاصيل</button>
            </div>
        `;
        
        // Add click event
        productCard.addEventListener('click', function() {
            const prodId = this.getAttribute('data-product');
            const cat = this.getAttribute('data-category');
            showProductDetails(prodId, cat);
        });
        
        productsGrid.appendChild(productCard);
    });

    // Add Firestore products from this category
    if (window.firestoreProducts) {
        Object.entries(window.firestoreProducts).forEach(([docId, product]) => {
            if (product.category === category) {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.setAttribute('data-product', docId);
                productCard.setAttribute('data-category', category);
                productCard.setAttribute('data-firestore', 'true');
                
                productCard.innerHTML = `
                    <div class="product-badge">${displayCatalogPrice(product)}</div>
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.title}</h3>
                        <p class="product-desc">${product.description}</p>
                        <dl class="card-facts">
                            <div><dt>الحالة</dt><dd>${catalogCondition(product)}</dd></div>
                            <div><dt>التوفر</dt><dd>اسأل عن التوفر</dd></div>
                            <div><dt>الضمان</dt><dd>اسأل عن الضمان</dd></div>
                        </dl>
                        <button class="btn-buy" type="button">شوف التفاصيل</button>
                    </div>
                `;
                
                // Add click event for Firestore product
                productCard.addEventListener('click', function() {
                    showFirestoreProductDetails(docId);
                });
                
                productsGrid.appendChild(productCard);
            }
        });
    }
    
    console.log(`📦 Loaded ${productsGrid.querySelectorAll('.product-card').length} products for category: ${category}`);
}

// Function to show product details in modal
function showProductDetails(productId, category) {
    const product = productsByCategory[category].products[productId];

    if (product) {
        // Set modal content
        document.getElementById('modalTitle').textContent = product.title;
        document.getElementById('modalPrice').textContent = displayCatalogPrice(product);
        document.getElementById('modalImage').src = product.image;
        document.getElementById('modalDescription').textContent = product.description;
        setInquiryProduct(product);

        // Set specs
        const specsList = document.getElementById('modalSpecs');
        specsList.innerHTML = '';
        product.specs.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });

        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Function to show Firestore product details in modal
function showFirestoreProductDetails(docId) {
    const product = window.firestoreProducts && window.firestoreProducts[docId];

    if (product) {
        // Set modal content
        document.getElementById('modalTitle').textContent = product.title;
        document.getElementById('modalPrice').textContent = displayCatalogPrice(product);
        document.getElementById('modalImage').src = product.image;
        document.getElementById('modalDescription').textContent = product.description;
        setInquiryProduct(product);

        // Set specs
        const specsList = document.getElementById('modalSpecs');
        specsList.innerHTML = '';
        
        // Handle specs as string or array
        const specsArray = typeof product.specs === 'string' 
            ? product.specs.split('\n').filter(s => s.trim())
            : (Array.isArray(product.specs) ? product.specs : []);
        
        specsArray.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });

        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal when clicking on X
closeBtn.onclick = function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Ask the store on WhatsApp about the product the shopper is looking at.
// The button only opens WhatsApp with a ready message; nothing is sent from the site.
const SHOP_WHATSAPP = '201062929804';
let currentProductTitle = '';

function inquiryMessage(title) {
    const clean = String(title || '').replace(/\s+/g, ' ').trim() || 'المنتج اللي في الصفحة';
    return 'مساء الخير، هل ' + clean + ' متوفر؟ ممكن أعرف السعر وحالة المنتج والضمان وتكلفة الشحن؟';
}

// Show the shop's own wording when the catalog states a condition; otherwise ask.
function catalogCondition(product) {
    const specs = Array.isArray(product.specs) ? product.specs.join(' ') : (product.specs || '');
    const text = [product.description || '', specs].join(' ');
    const match = text.match(/كسر\s*زيرو|فرز\s*تاني|مستعمل|جديد|زيرو/);
    return match ? match[0] : 'اسأل المتجر';
}

function setInquiryProduct(product) {
    currentProductTitle = product && product.title ? product.title : '';
    const condition = document.getElementById('factCondition');
    if (condition) condition.textContent = product ? catalogCondition(product) : 'اسأل المتجر';
}

document.getElementById('storeContactButton').addEventListener('click', function() {
    const url = 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(inquiryMessage(currentProductTitle));
    window.open(url, '_blank', 'noopener');
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Load initial products on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM loaded, initializing app...');
    loadProducts(currentCategory);
    
    // Initialize Firebase with a small delay to ensure SDK is loaded
    setTimeout(function() {
        console.log('🔧 Initializing Firebase...');
        initializeFirebase();
    }, 100);
    
    // Setup add product modal
    setTimeout(function() {
        console.log('🔧 Setting up product modal...');
        setupAddProductModal();
    }, 200);
});

// ==================== Firebase Configuration ====================
let db;
let firebaseInitialized = false;

// اختبار سريع - هل Firebase SDK موجود؟
console.log('🔍 Script.js loaded. Checking firebase availability...');
console.log('window.firebase:', typeof window.firebase);

// تم تحديثها ببيانات مشروعك من Firebase Console
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBWInOFMkiyis2C2267tZD8_uVRkIo0h0g",
    authDomain: "samygroupy.firebaseapp.com",
    projectId: "samygroupy",
    storageBucket: "samygroupy.firebasestorage.app",
    messagingSenderId: "906841923235",
    appId: "1:906841923235:web:de757131a48d9e07f36916"
};

// Initialize Firebase
function initializeFirebase() {
    try {
        console.log('🔍 Checking Firebase SDK...');
        console.log('window.firebase:', window.firebase);
        
        // Initialize Firebase
        if (!window.firebase) {
            console.error('🔴 Firebase SDK not loaded. Make sure Firebase scripts are in HTML.');
            console.error('Checking for firebase in window:', Object.keys(window).filter(k => k.includes('fire')));
            firebaseInitialized = false;
            return;
        }

        console.log('✅ Firebase SDK loaded');
        console.log('📊 FIREBASE_CONFIG:', FIREBASE_CONFIG);
        console.log('📊 firebase.apps:', firebase.apps);
        console.log('📊 firebase.apps.length:', firebase.apps.length);

        // Try to initialize if not already initialized
        if (firebase.apps.length === 0) {
            console.log('🚀 Initializing Firebase app...');
            const app = firebase.initializeApp(FIREBASE_CONFIG);
            console.log('✅ Firebase app initialized:', app.name);
        } else {
            console.log('✅ Firebase app already initialized');
        }
        
        console.log('🚀 Getting Firestore instance...');
        db = firebase.firestore();
        firebaseInitialized = true;
        
        console.log('✅ Firebase initialized successfully!');
        console.log('✅ Firestore is ready to save products');
        console.log('💾 Database reference:', db);
        console.log('📍 firebaseInitialized is now:', firebaseInitialized);
    } catch (error) {
        console.error('❌ Firebase initialization failed:', error);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error name:', error.name);
        console.error('❌ Stack:', error.stack);
        console.warn('📝 App will work in DEMO MODE (localStorage only)');
        firebaseInitialized = false;
    }
}

// ==================== Add Product Modal ====================
function setupAddProductModal() {
    // Get elements - MUST be inside function after DOM loads
    const addProductModal = document.getElementById('addProductModal');
    const btnAddProduct = document.getElementById('btnAddProduct');
    const addProductForm = document.getElementById('addProductForm');
    
    // Check if elements exist
    if (!addProductModal || !btnAddProduct || !addProductForm) {
        console.error('Modal elements not found!');
        return;
    }
    
    // Get all close buttons
    const closeButtons = document.querySelectorAll('.close');
    
    // Open add product modal
    btnAddProduct.addEventListener('click', function() {
        console.log('Add product button clicked');
        addProductModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    // Close modals
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            addProductModal.style.display = 'none';
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close with outside click
    window.addEventListener('click', function(event) {
        if (event.target == addProductModal) {
            addProductModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Handle form submission
    addProductForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('📝 Form submitted!');
        console.log('✏️ firebaseInitialized:', firebaseInitialized, 'db:', db ? 'exists' : 'null');
        
        // Get form values
        const title = document.getElementById('productTitle').value;
        const category = document.getElementById('productCategory').value;
        const price = document.getElementById('productPrice').value;
        const image = document.getElementById('productImage').value;
        const description = document.getElementById('productDescription').value;
        const specsText = document.getElementById('productSpecs').value;
        
        console.log('📋 Form values:', { title, category, price });
        
        // Convert specs from text to array
        const specs = specsText.split(',').map(spec => spec.trim());
        
        // Validate
        if (!title || !category || !price || !image || !description || !specsText) {
            alert('يرجى ملء جميع الحقول');
            return;
        }
        
        try {
            // Show loading state
            const submitBtn = addProductForm.querySelector('.btn-submit');
            submitBtn.disabled = true;
            submitBtn.textContent = 'جاري الحفظ...';
            
            // Create product object
            const newProduct = {
                id: Date.now().toString(),
                title: title,
                price: price + ' ج.م',
                image: image,
                description: description,
                specs: specs
            };
            
            // If Firebase is available, save to database
            if (firebaseInitialized && db) {
                try {
                    console.log('🚀 Attempting to save to Firestore...');
                    console.log('📊 Product data:', {
                        title: title,
                        category: category,
                        price: price + ' ج.م',
                        image: image,
                        description: description,
                        specs: specs
                    });
                    
                    const docRef = await db.collection('products').add({
                        title: title,
                        category: category,
                        price: price + ' ج.م',
                        image: image,
                        description: description,
                        specs: specs,
                        createdAt: new Date(),
                        id: newProduct.id
                    });
                    
                    newProduct.id = docRef.id;
                    console.log('✅ Product saved to Firebase with ID:', docRef.id);
                    console.log('✅ Check Firestore Console: https://console.firebase.google.com/');
                    submitBtn.textContent = 'تم الحفظ في Firebase! ✅';
                    submitBtn.style.backgroundColor = '#4CAF50';
                } catch (firebaseError) {
                    console.error('❌ Firebase save failed:', firebaseError);
                    console.error('❌ Error message:', firebaseError.message);
                    console.error('❌ Error code:', firebaseError.code);
                    console.warn('ℹ️ Saving to localStorage instead');
                    // Continue anyway - save locally
                }
            } else {
                console.warn('⚠️ Firebase not available.');
                console.warn('firebaseInitialized:', firebaseInitialized);
                console.warn('db:', db);
                console.warn('Saving to localStorage only.');
            }
            
            // Add to current category locally
            productsByCategory[category].products[newProduct.id] = newProduct;
            
            // Save to localStorage as backup
            try {
                const allProducts = JSON.parse(localStorage.getItem('matjariProducts') || '{}');
                if (!allProducts[category]) {
                    allProducts[category] = {};
                }
                allProducts[category][newProduct.id] = newProduct;
                localStorage.setItem('matjariProducts', JSON.stringify(allProducts));
                console.log('✅ Product saved to localStorage');
            } catch (storageError) {
                console.warn('localStorage save failed:', storageError);
            }
            
            // Reload products if current category matches
            if (currentCategory === category) {
                loadProducts(currentCategory);
            }
            
            // Reset form
            addProductForm.reset();
            
            // Close modal
            addProductModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Success message - both console and alert
            console.log('🎉 SUCCESS: Product added successfully!');
            console.log('📍 Product:', newProduct);
            alert('تم إضافة المنتج بنجاح! ✓');
            
            // Restore button
            submitBtn.disabled = false;
            submitBtn.textContent = 'حفظ المنتج';
            submitBtn.style.backgroundColor = '';
            
        } catch (error) {
            console.error('Error adding product:', error);
            alert('حدث خطأ في إضافة المنتج: ' + error.message);
            
            // Restore button
            const submitBtn = addProductForm.querySelector('.btn-submit');
            submitBtn.disabled = false;
            submitBtn.textContent = 'حفظ المنتج';
        }
    });
    
    // Handle cancel button
    const cancelBtn = document.querySelector('.btn-cancel');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            addProductForm.reset();
            addProductModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
}

// ===== SEARCH FUNCTIONALITY =====
function getAllProducts() {
    let allProducts = [];
    
    // جمع المنتجات من جميع الفئات
    Object.keys(productsByCategory).forEach(category => {
        const categoryProducts = productsByCategory[category].products;
        Object.keys(categoryProducts).forEach(productId => {
            const product = categoryProducts[productId];
            allProducts.push({
                id: productId,
                category: category,
                title: product.title,
                price: displayCatalogPrice(product),
                image: product.image,
                description: product.description,
                fromFirestore: false
            });
        });
    });
    
    // إضافة منتجات Firestore
    if (window.firestoreProducts && Object.keys(window.firestoreProducts).length > 0) {
        Object.keys(window.firestoreProducts).forEach(docId => {
            const product = window.firestoreProducts[docId];
            allProducts.push({
                id: docId,
                category: product.category,
                title: product.title,
                price: displayCatalogPrice(product),
                image: product.image,
                description: product.description,
                fromFirestore: true
            });
        });
    }
    
    return allProducts;
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query.length === 0) {
        document.getElementById('searchResults').style.display = 'none';
        return;
    }
    
    const allProducts = getAllProducts();
    const results = allProducts.filter(product => {
        const searchTerm = query.toLowerCase();
        return product.title.toLowerCase().includes(searchTerm) || 
               product.description.toLowerCase().includes(searchTerm) ||
               product.price.toLowerCase().includes(searchTerm);
    });
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    const resultsList = document.getElementById('resultsList');
    const resultsCount = document.getElementById('resultsCount');
    
    resultsCount.textContent = results.length;
    
    if (results.length === 0) {
        resultsList.innerHTML = '<div class="no-results"><div class="no-results-icon">🔍</div><p>لم نعثر على منتجات مطابقة</p></div>';
    } else {
        resultsList.innerHTML = results.map(product => `
            <div class="result-item" onclick="goToProduct('${product.id}', '${product.category}')">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/50'">
                <div class="result-info">
                    <div class="result-title">${product.title}</div>
                    <div class="result-price">${displayCatalogPrice(product)}</div>
                </div>
            </div>
        `).join('');
    }
    
    searchResults.style.display = 'block';
}

function goToProduct(productId, category) {
    // غلق نتائج البحث
    document.getElementById('searchResults').style.display = 'none';
    document.getElementById('searchInput').value = '';
    
    // إذا كان من Firestore
    if (window.firestoreProducts && window.firestoreProducts[productId]) {
        showFirestoreProductDetails(productId);
    } else {
        // البحث عن المنتج وعرضه
        showProductDetails(productId, category);
    }
}

// إغلاق نتائج البحث عند الضغط خارجها
document.addEventListener('click', function(event) {
    const searchResults = document.getElementById('searchResults');
    const searchWrapper = document.querySelector('.search-wrapper');
    
    if (searchResults && !searchWrapper.contains(event.target)) {
        searchResults.style.display = 'none';
    }
});

// إضافة حدث البحث عند الكتابة
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        } else {
            performSearch();
        }
    });
}
