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


/* ---------- shop settings ---------- */
const SHOP_WHATSAPP = '201062929804';
const FAV_KEY = 'sg_favs_v1';
const CART_KEY = 'sg_cart_v1';

const state = {
    category: 'electronics',
    sort: 'default',
    brand: 'all',
    cap: 'all',
    favOnly: false,
    current: null
};

/* ---------- helpers ---------- */
const norm = (t) => String(t || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();

function priceNumber(price) {
    const v = String(price || '').replace(/[٠-٩۰-۹]/g, d => String(d.charCodeAt(0) & 15));
    const m = v.match(/(\d+(?:[٬, ]\d{3})*(?:[.٫]\d{1,2})?)/);
    if (!m) return null;
    const n = Number(m[1].replace(/[٬, ]/g, '').replace('٫', '.'));
    return n > 0 ? n : null;
}

// Prices the shop has not confirmed stay hidden even when an older entry carries a number.
const PRICE_UNCONFIRMED = ['غسالة فريش'];

function priceUnconfirmed(product) {
    const t = norm(product.title);
    return PRICE_UNCONFIRMED.some(x => t.includes(norm(x)));
}

function priceLabel(product) {
    if (priceUnconfirmed(product)) return 'اسأل عن السعر';
    const value = String(product.price || '').trim();
    return priceNumber(value) ? (/(ج\s*\.?\s*م|جنيه)/.test(value) ? value : value + ' ج.م') : 'اسأل عن السعر';
}

function effectivePrice(product) {
    return priceUnconfirmed(product) ? null : priceNumber(product.price);
}

function conditionOf(p) {
    const text = [p.description || '', Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || '')].join(' ');
    const m = text.match(/كسر\s*زيرو|فرز\s*تاني|فرز\s*تالت|فرز\s*اول|مستعمل|جديد|زيرو/);
    return m ? m[0] : 'اسأل المتجر';
}

function warrantyOf(p) {
    const text = [p.description || '', Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || '')].join(' ');
    const m = text.match(/ضمان\s*[^،.|]{0,22}/);
    return m ? m[0].trim() : 'اسأل عن الضمان';
}

function deliveryOf(p) {
    const text = [p.description || '', Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || '')].join(' ');
    const m = text.match(/(توصيل|شحن)[^،.|]{0,25}/);
    return m ? m[0].trim() : 'اسأل عن التوصيل';
}

const BRANDS = ['سامسونج','ايفون','ابل','هواوي','هونر','توشيبا','ال جي','LG','يونيون اير','اليكتروستار','ستار فيجن','فريش','كينوود','ارشيا','أرشيا','تورنيدو','سب','بوتجاز','توشيبا'];

function brandOf(p) {
    const text = norm(p.title + ' ' + (p.description || ''));
    for (const b of BRANDS) { if (text.includes(norm(b))) return b; }
    return '';
}

function capacityOf(p) {
    const text = norm(p.title + ' ' + (p.description || '') + ' ' + (Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || '')));
    const m = text.match(/(\d+)\s*(لتر|بوصه|بوصة|قدم|كيلو|وات|جيجا)/);
    return m ? m[1] + ' ' + m[2].replace('بوصه', 'بوصة') : '';
}

/* ---------- product list ---------- */
function allProducts() {
    const out = [];
    const cloud = window.firestoreProducts || {};
    // A product the shop added from the admin page wins over a built-in entry with the same name.
    const cloudTitles = new Set(Object.values(cloud).map(p => norm(p.title)));
    Object.entries(productsByCategory).forEach(([cat, group]) => {
        Object.entries(group.products).forEach(([id, p]) => {
            if (cloudTitles.has(norm(p.title))) return;
            out.push(Object.assign({}, p, {
                key: cat + ':' + id,
                cat,
                catTitle: group.title,
                id,
                images: Array.isArray(p.images) && p.images.length ? p.images : [p.image]
            }));
        });
    });
    Object.entries(cloud).forEach(([docId, p]) => {
        const cat = productsByCategory[p.category] ? p.category : 'sports';
        out.push(Object.assign({}, p, {
            key: 'cloud:' + docId,
            cat,
            catTitle: productsByCategory[cat].title,
            id: docId,
            images: Array.isArray(p.images) && p.images.length ? p.images : [p.image],
            specs: Array.isArray(p.specs) ? p.specs : String(p.specs || '').split('\n').filter(Boolean)
        }));
    });
    const overrides = window.stockOverrides || {};
    out.forEach(p => { p.sold = overrides[p.key] === 'sold'; });
    return out;
}

function favourites() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; }
}
function toggleFavourite(key) {
    const list = favourites();
    const i = list.indexOf(key);
    if (i >= 0) list.splice(i, 1); else list.push(key);
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) {}
    return list.includes(key);
}
function cart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { return []; }
}
function saveCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
    renderCartBadge();
}

/* ---------- rendering ---------- */
const IMG_PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#161616"/><rect x="150" y="215" width="300" height="170" rx="16" fill="none" stroke="#4a4a4a" stroke-width="6"/><circle cx="300" cy="300" r="42" fill="none" stroke="#4a4a4a" stroke-width="6"/><text x="300" y="450" fill="#8a8a8a" font-size="30" text-anchor="middle" font-family="Tahoma,sans-serif">الصورة مش متاحة</text></svg>');
document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; t.classList.add('img-missing'); t.src = IMG_PLACEHOLDER; }
}, true);

const el = (id) => document.getElementById(id);

function visibleProducts() {
    const favs = favourites();
    let list = allProducts().filter(p => p.cat === state.category);
    if (state.brand !== 'all') list = list.filter(p => brandOf(p) === state.brand);
    if (state.cap !== 'all') list = list.filter(p => capacityOf(p) === state.cap);
    if (state.favOnly) list = list.filter(p => favs.includes(p.key));
    if (state.sort === 'price-asc') list.sort((a, b) => (effectivePrice(a) || Infinity) - (effectivePrice(b) || Infinity));
    if (state.sort === 'price-desc') list.sort((a, b) => (effectivePrice(b) || 0) - (effectivePrice(a) || 0));
    if (state.sort === 'name') list.sort((a, b) => String(a.title).localeCompare(String(b.title), 'ar'));
    return list;
}

function renderFilters() {
    const catProducts = allProducts().filter(p => p.cat === state.category);
    const brands = [...new Set(catProducts.map(brandOf).filter(Boolean))];
    const caps = [...new Set(catProducts.map(capacityOf).filter(Boolean))];
    const brandSel = el('brandSelect');
    brandSel.innerHTML = '<option value="all">كل الماركات</option>' + brands.map(b => `<option value="${b}"${state.brand === b ? ' selected' : ''}>${b}</option>`).join('');
    const capSel = el('capSelect');
    capSel.innerHTML = '<option value="all">كل السعات</option>' + caps.map(c => `<option value="${c}"${state.cap === c ? ' selected' : ''}>${c}</option>`).join('');
    el('sortSelect').value = state.sort;
    el('favFilter').setAttribute('aria-pressed', String(state.favOnly));
    el('favFilter').classList.toggle('active', state.favOnly);
}

const AI_CARD = {
    'electronics:1': 'img/ai/honor17mini.jpg',
    'electronics:2': 'img/ai/honor17mini.jpg',
    'home:8': 'img/ai/unionair.jpg',
    'home:9': 'img/ai/deepfreezer.jpg',
    'home:11': 'img/ai/toshiba43.jpg',
    'home:12': 'img/ai/screens.jpg',
    'home:13': 'img/ai/screens.jpg',
    'home:14': 'img/ai/screens.jpg',
    'home:15': 'img/ai/washer.jpg',
    'home:16': 'img/ai/heater.jpg',
    'sports:21': 'img/ai/kenwood.jpg',
    'sports:22': 'img/ai/iron.jpg',
    'sports:23': 'img/ai/blender.jpg'
};
const cardImage = (p) => AI_CARD[p.key] || p.image;

function cardHtml(p) {
    const fav = favourites().includes(p.key);
    return `
        <div class="product-card${p.sold ? ' sold' : ''}" data-key="${p.key}" tabindex="0">
            <button class="fav-heart${fav ? ' active' : ''}" type="button" data-fav="${p.key}" aria-label="المفضلة" aria-pressed="${fav}"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.3-9A5.3 5.3 0 0 1 12 6.5 5.3 5.3 0 0 1 21.3 12c-1.8 4.4-9.3 9-9.3 9z"/></svg></button>
            ${p.sold ? '<div class="sold-badge">تم البيع</div>' : ''}
            <div class="product-image"><img src="${cardImage(p)}" alt="${String(p.title||'').trim()}" loading="lazy"></div>
            <div class="product-info">
                <div class="product-price">${priceLabel(p)}</div>
                <h3 class="product-title">${String(p.title || '').trim()}</h3>
                <button class="btn-buy" type="button">شوف التفاصيل</button>
            </div>
        </div>`;
}

function renderGrid() {
    const grid = el('productsGrid');
    const list = visibleProducts();
    grid.innerHTML = list.length ? list.map(cardHtml).join('') : '<p class="empty">مفيش منتجات في القسم ده بالفلاتر الحالية.</p>';
    el('filterCount').textContent = list.length + ' منتج';
    el('sectionTitle').textContent = productsByCategory[state.category].title;
}

function renderOffers() {
    const strip = el('offersStrip');
    const offers = allProducts().filter(p => p.offer && !p.sold);
    if (!offers.length) { strip.hidden = true; return; }
    strip.hidden = false;
    strip.innerHTML = offers.map(p => {
        const end = p.offerEnd ? ` · لحد ${p.offerEnd}` : '';
        return `<a href="?p=${encodeURIComponent(p.key)}" class="offer-chip">🔥 ${p.title}${end}</a>`;
    }).join('');
}

function renderAll() {
    renderFilters();
    renderGrid();
    renderOffers();
    renderCartBadge();
}

/* ---------- product detail ---------- */
function openProduct(key, push) {
    const p = allProducts().find(x => x.key === key);
    if (!p) return;
    state.current = p;
    el('modalTitle').textContent = String(p.title || '').trim();
    el('modalPrice').textContent = priceLabel(p);
    el('modalDescription').textContent = p.description || '';
    el('factCondition').textContent = conditionOf(p);
    el('factStock').textContent = p.sold ? 'تم البيع' : 'اسأل عن التوفر';
    el('factWarranty').textContent = warrantyOf(p);
    el('factDelivery').textContent = deliveryOf(p);

    const specs = Array.isArray(p.specs) ? p.specs : String(p.specs || '').split('\n');
    el('modalSpecs').innerHTML = specs.filter(s => String(s).trim()).map(s => `<li>${s}</li>`).join('');

    const img = el('modalImage');
    img.src = p.images[0] || p.image;
    img.alt = p.title;
    const thumbs = el('modalThumbs');
    if (p.images.length > 1) {
        thumbs.hidden = false;
        thumbs.innerHTML = p.images.map((src, i) => `<button type="button" class="thumb${i === 0 ? ' active' : ''}" data-src="${src}"><img src="${src}" alt=""></button>`).join('');
    } else {
        thumbs.hidden = true;
        thumbs.innerHTML = '';
    }

    const spinBox = el('modalSpin');
    if (spinBox) {
        const isWasher = /غسالة/.test(p.title) && /فريش/.test(p.title);
        if (isWasher) {
            const frame = el('modalSpinFrame');
            const want = 'preview/spin-washer.html?embed=1';
            if (frame.getAttribute('src') !== want) frame.src = want;
            spinBox.hidden = false;
            img.style.display = 'none';
            thumbs.hidden = true;
        } else {
            spinBox.hidden = true;
            img.style.display = '';
        }
    }

    el('favBtn').setAttribute('aria-pressed', String(favourites().includes(p.key)));
    el('favBtn').textContent = favourites().includes(p.key) ? 'شيل من المفضلة' : 'أضف للمفضلة';

    el('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    el('productModal').scrollTop = 0;
    document.querySelector('.modal-content').scrollTop = 0;

    if (push !== false) {
        const url = new URL(location.href);
        url.searchParams.set('p', p.key);
        history.replaceState({}, '', url);
    }
    if (window.goatcounter && window.goatcounter.count) {
        try { window.goatcounter.count({ path: '/samygroup/product/' + p.key, title: p.title, event: true }); } catch (e) {}
    }
}

function closeProduct() {
    el('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    state.current = null;
    const url = new URL(location.href);
    if (url.searchParams.has('p')) { url.searchParams.delete('p'); history.replaceState({}, '', url); }
}

function inquiryMessage(title) {
    const clean = String(title || '').replace(/\s+/g, ' ').trim() || 'المنتج اللي في الصفحة';
    return 'مساء الخير، هل ' + clean + ' متوفر؟ ممكن أعرف السعر وحالة المنتج والضمان وتكلفة الشحن؟';
}

/* ---------- cart ---------- */
function renderCartBadge() {
    const n = cart().reduce((s, i) => s + (i.qty || 1), 0);
    const badge = el('cartCount');
    badge.textContent = n;
    badge.hidden = n === 0;
}

function renderCart() {
    const items = cart();
    const body = el('cartBody');
    if (!items.length) { body.innerHTML = '<p class="empty">السلة فاضية. اضغط «أضف لسلة الطلب» على أي منتج.</p>'; return; }
    body.innerHTML = items.map(i => `
        <div class="cart-item" data-key="${i.key}">
            <div class="cart-item-title">${i.title}</div>
            <div class="cart-item-price">${i.price}</div>
            <div class="cart-item-actions">
                <button type="button" data-act="minus">−</button>
                <span>${i.qty || 1}</span>
                <button type="button" data-act="plus">+</button>
                <button type="button" data-act="remove">حذف</button>
            </div>
        </div>`).join('');
}

function openCart() { renderCart(); el('cartDrawer').hidden = false; }
function closeCart() { el('cartDrawer').hidden = true; }

/* ---------- search ---------- */
function performSearch() {
    const q = norm(el('searchInput').value);
    const box = el('searchResults');
    const list = el('resultsList');
    if (!q) { box.style.display = 'none'; return; }
    const results = allProducts().filter(p => norm(p.title + ' ' + (p.description || '') + ' ' + (Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || ''))).includes(q));
    el('resultsCount').textContent = results.length + ' نتيجة';
    list.innerHTML = results.length ? results.map(p => `
        <button type="button" class="result-item" data-key="${p.key}">
            <img src="${p.image}" alt="">
            <span class="result-title">${p.title}</span>
            <span class="result-price">${priceLabel(p)}</span>
        </button>`).join('') : '<p class="empty">مفيش نتائج. جرّب كلمة تانية.</p>';
    box.style.display = 'block';
}

/* ---------- wiring ---------- */
function wire() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            state.category = link.dataset.category;
            state.brand = 'all'; state.cap = 'all';
            renderAll();
        });
    });

    el('sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
    el('brandSelect').addEventListener('change', e => { state.brand = e.target.value; renderGrid(); });
    el('capSelect').addEventListener('change', e => { state.cap = e.target.value; renderGrid(); });
    el('favFilter').addEventListener('click', () => { state.favOnly = !state.favOnly; renderFilters(); renderGrid(); });

    el('productsGrid').addEventListener('click', (e) => {
        const fav = e.target.closest('[data-fav]');
        if (fav) {
            e.stopPropagation();
            const on = toggleFavourite(fav.dataset.fav);
            renderGrid();
            if (state.current && state.current.key === fav.dataset.fav) openProduct(state.current.key, false);
            return;
        }
        const card = e.target.closest('.product-card');
        if (card) openProduct(card.dataset.key);
    });
    el('productsGrid').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.product-card');
            if (card) { e.preventDefault(); openProduct(card.dataset.key); }
        }
    });

    el('modalClose').addEventListener('click', closeProduct);
    el('productModal').addEventListener('click', (e) => { if (e.target.id === 'productModal') closeProduct(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeProduct(); closeCart(); } });

    el('modalThumbs').addEventListener('click', (e) => {
        const t = e.target.closest('.thumb');
        if (!t) return;
        el('modalImage').src = t.dataset.src;
        el('modalThumbs').querySelectorAll('.thumb').forEach(x => x.classList.toggle('active', x === t));
    });

    el('storeContactButton').addEventListener('click', () => {
        const url = 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(inquiryMessage(state.current && state.current.title));
        window.open(url, '_blank', 'noopener');
    });

    el('addToCartBtn').addEventListener('click', () => {
        if (!state.current) return;
        const items = cart();
        const found = items.find(i => i.key === state.current.key);
        if (found) found.qty = (found.qty || 1) + 1;
        else items.push({ key: state.current.key, title: state.current.title, price: priceLabel(state.current), qty: 1 });
        saveCart(items);
        closeProduct();
        openCart();
    });

    el('favBtn').addEventListener('click', () => {
        if (!state.current) return;
        toggleFavourite(state.current.key);
        openProduct(state.current.key, false);
        renderGrid();
    });

    el('shareBtn').addEventListener('click', async () => {
        if (!state.current) return;
        const url = new URL(location.href);
        url.searchParams.set('p', state.current.key);
        const data = { title: state.current.title, text: state.current.title + ' - سامي جروب', url: url.toString() };
        if (navigator.share) { try { await navigator.share(data); return; } catch (e) {} }
        try { await navigator.clipboard.writeText(url.toString()); el('shareBtn').textContent = 'تم نسخ اللينك'; setTimeout(() => { el('shareBtn').textContent = 'شارك المنتج'; }, 1800); }
        catch (e) { window.prompt('انسخ اللينك:', url.toString()); }
    });

    el('cartBtn').addEventListener('click', openCart);
    el('cartClose').addEventListener('click', closeCart);
    el('cartClear').addEventListener('click', () => { saveCart([]); renderCart(); });
    el('cartBody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-act]');
        if (!btn) return;
        const row = btn.closest('.cart-item');
        const key = row.dataset.key;
        let items = cart();
        const item = items.find(i => i.key === key);
        if (!item) return;
        if (btn.dataset.act === 'plus') item.qty = (item.qty || 1) + 1;
        if (btn.dataset.act === 'minus') item.qty = Math.max(1, (item.qty || 1) - 1);
        if (btn.dataset.act === 'remove') items = items.filter(i => i.key !== key);
        saveCart(items); renderCart();
    });
    el('cartSend').addEventListener('click', () => {
        const items = cart();
        if (!items.length) return;
        const lines = items.map((i, n) => (n + 1) + ') ' + i.title + ' — ' + i.price + (i.qty > 1 ? ' (الكمية ' + i.qty + ')' : ''));
        const msg = 'مساء الخير، عايز أستفسر عن:\n' + lines.join('\n') + '\nممكن تأكدولي التوفر والسعر وتكلفة التوصيل؟';
        window.open('https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });

    el('searchBtn').addEventListener('click', performSearch);
    el('searchInput').addEventListener('keyup', (e) => { if (e.key === 'Enter') performSearch(); else if (!e.target.value.trim()) el('searchResults').style.display = 'none'; });
    el('resultsList').addEventListener('click', (e) => {
        const item = e.target.closest('.result-item');
        if (!item) return;
        el('searchResults').style.display = 'none';
        openProduct(item.dataset.key);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    wire();
    renderAll();
    const key = new URL(location.href).searchParams.get('p');
    if (key) openProductWhenReady(key, 0);

function openProductWhenReady(key, tries) {
    if (allProducts().some(x => x.key === key)) { openProduct(key, false); return; }
    if (tries > 15) return;
    setTimeout(() => openProductWhenReady(key, tries + 1), 400);
}
});
