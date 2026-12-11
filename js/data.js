/* ============================================================
   ROMINSA MENU — Data Configuration
   صور من الإنترنت (Unsplash / Pexels) — تظهر مباشرة
   ============================================================ */

/* 1) روابط السوشيال ميديا — ✏️ استبدليها بروابطك الحقيقية */
const SOCIAL_LINKS = {
  instagram: "https://instagram.com/rominsa",
  facebook:  "https://facebook.com/rominsa"
};

/* 2) بيانات المنيو مع صور من الإنترنت */
const menuData = [
  {
    num: "1",
    title: "بوظة وكورنيه",
    items: [
      { name: "بوظة مشكل 1 كيلو",           price: 1000, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
      { name: "بوظة مشكل نصف كيلو",         price: 500,  image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80" },
      { name: "كورنيه / كاسة كبير",         price: 200,  image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&q=80" },
      { name: "كورنيه / كاسة وسط",          price: 150,  image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600&q=80" },
      { name: "كورنيه / كاسة صغير",         price: 100,  image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80" },
      { name: "كورنيه طابة",                price: 50,   image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&q=80" },
      { name: "عربي دق اكسترا 1 كيلو",      price: 1750, image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=600&q=80" },
      { name: "بوظة عربي كاسة",             price: 350,  image: "https://images.unsplash.com/photo-1629385701021-fcd568a743e8?w=600&q=80" },
      { name: "قوس فستق",                   price: 1300, image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=600&q=80" },
      { name: "قوس كروكان",                 price: 1150, image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600&q=80" },
      { name: "قوس شوكولا",                 price: 1150, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" },
      { name: "قطعة كاسيتا كروكان - شوكولا", price: 150,  image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
      { name: "قطعة كاسيتا فستق",           price: 200,  image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=600&q=80" },
      { name: "كورنيه فارغ",                price: 10,   image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600&q=80" }
    ]
  },
  {
    num: "2",
    title: "بوظة فريش",
    items: [
      { name: "كيندر",  price: 400, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
      { name: "تويكس",  price: 400, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" },
      { name: "سنيكرز", price: 400, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80" },
      { name: "أوريو",  price: 400, image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600&q=80" },
      { name: "بابلي",  price: 400, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&q=80" },
      { name: "مارس",   price: 400, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80" },
      { name: "كرانش",  price: 400, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&q=80" },
      { name: "نوتيلا", price: 400, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" },
      { name: "لوتس",   price: 400, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
      { name: "رومبا",  price: 400, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80" },
      { name: "سادة",   price: 400, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80" }
    ]
  },
  {
    num: "3",
    title: "حلويات وكاتو وكنافة",
    items: [
      { name: "كشكة",              price: 250, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" },
      { name: "كريب بارد",         price: 150, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "كلير",              price: 150, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80" },
      { name: "كاتو بول",          price: 50,  image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80" },
      { name: "كاتو اكسترا قطعة",  price: 200, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" },
      { name: "كاتو سبيشال",       price: 250, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80" },
      { name: "ليالي",             price: 550, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80" },
      { name: "هافانا",            price: 600, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80" },
      { name: "بيتفور اكسترا",     price: 700, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80" },
      { name: "بيتفور سبيشال",     price: 700, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80" },
      { name: "كنافة جبنة / جوز",  price: 450, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80" },
      { name: "كنافة قشطة",        price: 450, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80" },
      { name: "كنافة رومينزا",     price: 300, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80" }
    ]
  },
  {
    num: "4",
    title: "سلاش وسحلب",
    items: [
      { name: "سلاش وسط",         price: 100, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80" },
      { name: "سلاش كبير",        price: 150, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80" },
      { name: "سلاش شوكولا وسط",  price: 150, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "سلاش شوكولا كبير", price: 200, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "سلاش موكا وسط",    price: 150, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80" },
      { name: "سلاش موكا كبير",   price: 200, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80" },
      { name: "سحلب مع كعك",      price: 200, image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&q=80" },
      { name: "سحلب",             price: 150, image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&q=80" },
      { name: "سحلب مع نوتيلا",   price: 200, image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&q=80" }
    ]
  },
  {
    num: "5",
    title: "سلطة فواكه",
    items: [
      { name: "نوتيلا",     price: 500, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "كيندر",      price: 650, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "تويكس",      price: 650, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "بابلي",      price: 650, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "رومينزا",    price: 750, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "توتي فروتي", price: 450, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "شوكولا مو",  price: 400, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" }
    ]
  },
  {
    num: "6",
    title: "ميلك شيك ومياه",
    items: [
      { name: "ميلك شيك شوكولا", price: 400, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "ميلك شيك فانيل",  price: 400, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=600&q=80" },
      { name: "ميلك شيك فريز",   price: 400, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=600&q=80" },
      { name: "ميلك شيك أوريو",  price: 500, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "ميلك شيك تويكس",  price: 500, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "مياه صغيرة",      price: 50,  image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80" },
      { name: "مياه كبيرة",      price: 100, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80" }
    ]
  },
  {
    num: "7",
    title: "كوكتيلات",
    items: [
      { name: "كوكتيل فواكه",        price: 400, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80" },
      { name: "حليب + موز",          price: 400, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=600&q=80" },
      { name: "حليب + موز + فريز",   price: 400, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=600&q=80" },
      { name: "حليب + موز + شوكولا", price: 400, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
      { name: "فريش عصير فريز",      price: 400, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80" }
    ]
  },
  {
    num: "8",
    title: "كوفر",
    items: [
      { name: "كوفر نوتيلا",  price: 500, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" },
      { name: "كوفر فواكه",   price: 600, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80" },
      { name: "كوفر لوتس",    price: 500, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80" },
      { name: "كوفر مع بوظة", price: 600, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" }
    ]
  },
  {
    num: "9",
    title: "كريب",
    items: [
      { name: "كريب نوتيلا",    price: 500, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "كريب فواكه",     price: 600, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "كريب مع بوظة",   price: 600, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "كريب محشي",      price: 700, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "كريب رومينزا",   price: 750, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" },
      { name: "فوتوتشيني كريب", price: 750, image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80" }
    ]
  }
];