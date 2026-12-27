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

