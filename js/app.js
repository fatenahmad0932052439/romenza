/* ============================================================
   ROMINSA MENU — Application Logic (النسخة الكاملة)
   ============================================================ */

/* ===== أيقونات SVG ===== */
const ICONS = {
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2m0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.8-.8 1.2-.2.4-.3 1-.4 2.1C2.7 9.5 2.7 9.9 2.7 12s0 2.5.1 3.4c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.8.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.8.8-1.2.2-.4.3-1 .4-2.1.1-.9.1-1.3.1-3.4s0-2.5-.1-3.4c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.8-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1z"/><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4m0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z"/></svg>`,
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`
};

/* ============================================================
   1) بناء أزرار السوشيال ميديا (Header + Footer)
   ============================================================ */
function renderSocialButtons() {
  const headerEl = document.getElementById('headerSocial');
  const footerEl = document.getElementById('footerSocial');

  if (headerEl) {
    headerEl.innerHTML = `
      <a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener" class="social-btn">
        ${ICONS.instagram}<span>إنستغرام</span>
      </a>
      <a href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noopener" class="social-btn">
        ${ICONS.facebook}<span>فيسبوك</span>
      </a>
    `;
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener">
        ${ICONS.instagram} إنستغرام
      </a>
      <a href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noopener">
        ${ICONS.facebook} فيسبوك
      </a>
    `;
  }
}

/* ============================================================
   2) بناء أزرار التصنيفات (Category Nav)
   ============================================================ */
function renderCategoryNav() {
  const nav = document.getElementById('catNav');
  if (!nav) return;

  nav.innerHTML = menuData.map((cat, i) => `
    <button data-target="section-${i}" class="${i === 0 ? 'active' : ''}">
      ${cat.title}
    </button>
  `).join('');

  nav.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      nav.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ============================================================
   3) بناء بطاقة منتج واحدة
   ============================================================ */
function buildProductCard(item) {
  const imageHTML = item.image
    ? `<img src="${item.image}" alt="${item.name}" loading="lazy"
         onerror="this.parentElement.innerHTML='<div class=\\'img-placeholder\\'>${ICONS.image}<span>صورة المنتج</span></div>'">`
    : `<div class="img-placeholder">${ICONS.image}<span>صورة المنتج</span></div>`;

  return `
    <div class="card">
      <div class="card-img">${imageHTML}</div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-price">
          ${item.price.toLocaleString('ar-SY')}
          <span class="cur">ل.س</span>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   4) بناء كل الأقسام في الصفحة
   ============================================================ */
function renderMenu() {
  const container = document.getElementById('menuContainer');
  if (!container) return;

  container.innerHTML = menuData.map((cat, i) => `
    <section class="section" id="section-${i}">
      <div class="section-header">
        <div class="section-num">${cat.num}</div>
        <h2>${cat.title}</h2>
      </div>
      <div class="products">
        ${cat.items.map(buildProductCard).join('')}
      </div>
    </section>
  `).join('');
}

/* ============================================================
   5) البحث الفوري
   ============================================================ */
function setupSearch() {
  const searchBox = document.getElementById('searchBox');
  if (!searchBox) return;

  searchBox.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();

    document.querySelectorAll('.section').forEach((section, i) => {
      const cards = section.querySelectorAll('.card');
      let visibleCount = 0;

      cards.forEach(card => {
        const name = card.querySelector('.card-name').textContent.toLowerCase();
        const match = name.includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      section.style.display = visibleCount === 0 ? 'none' : '';
    });

    // إظهار/إخفاء رسالة "لا نتائج"
    let emptyMsg = document.getElementById('emptyState');
    const anyVisible = [...document.querySelectorAll('.section')]
      .some(s => s.style.display !== 'none');

    if (!anyVisible && query !== '') {
      if (!emptyMsg) {
        emptyMsg = document.createElement('div');
        emptyMsg.id = 'emptyState';
        emptyMsg.className = 'empty-state';
        emptyMsg.style.display = 'block';
        emptyMsg.textContent = '😔 لا توجد نتائج مطابقة للبحث';
        document.getElementById('menuContainer').appendChild(emptyMsg);
      }
      emptyMsg.style.display = 'block';
    } else if (emptyMsg) {
      emptyMsg.style.display = 'none';
    }
  });
}

/* ============================================================
   6) زر العودة للأعلى
   ============================================================ */
function setupTopButton() {
  const topBtn = document.getElementById('topBtn');
  if (!topBtn) return;

  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('show', window.scrollY > 400);
  });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   7) تفعيل التصنيف النشط أثناء التمرير
   ============================================================ */
function setupScrollSpy() {
  const sections = document.querySelectorAll('.section');
  const navButtons = document.querySelectorAll('#catNav button');
  if (!sections.length || !navButtons.length) return;

  window.addEventListener('scroll', () => {
    let current = 0;
    sections.forEach((section, i) => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) current = i;
    });

    navButtons.forEach((btn, i) => {
      btn.classList.toggle('active', i === current);
    });
  });
}

/* ============================================================
   🚀 نقطة البداية — تشغيل كل شيء عند تحميل الصفحة
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderSocialButtons();
  renderCategoryNav();
  renderMenu();
  setupSearch();
  setupTopButton();
  setupScrollSpy();
});