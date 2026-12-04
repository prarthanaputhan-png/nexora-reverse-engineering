'use strict';

const HERO_SLIDES = [
  {
    eyebrow: 'SMARTPHONES',
    titleStart: 'Pocket-sized',
    titleAccent: 'flagships',
    desc: 'Factory-sealed flagship phones with verified serials, 2-year Nexora coverage, and next-day dispatch.',
    cta: 'Shop smartphones',
    category: 'Smartphones',
    bg: 'linear-gradient(135deg, #dbeafe 0%, #c7d2fe 100%)',
    badge: 'iPhone 16 Pro Max · ₹1,44,900',
    icon: 'phone',
  },
  {
    eyebrow: 'LAPTOPS',
    titleStart: 'Silicon that',
    titleAccent: 'thinks faster',
    desc: 'Pro workstations calibrated for sustained creative and engineering workloads, shipped direct from brand.',
    cta: 'Shop laptops',
    category: 'Laptops',
    bg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
    badge: 'MacBook Pro 16" M4 Max · ₹3,49,900',
    icon: 'laptop',
  },
  {
    eyebrow: 'AUDIO',
    titleStart: 'Silence,',
    titleAccent: 'engineered',
    desc: 'Reference-grade ANC headphones and studio monitors tuned for clean detail without listening fatigue.',
    cta: 'Shop audio',
    category: 'Audio',
    bg: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)',
    badge: 'Sony WH-1000XM5 · ₹29,990',
    icon: 'headphones',
  },
  {
    eyebrow: 'SMARTWATCHES',
    titleStart: 'Time,',
    titleAccent: 're-imagined',
    desc: 'Sapphire crystal wearables with multi-day endurance, precision health sensors, and titanium cases.',
    cta: 'Shop smartwatches',
    category: 'Smartwatches',
    bg: 'linear-gradient(135deg, #e4e4e7 0%, #d4d4d8 100%)',
    badge: 'Watch Ultra 2 · ₹89,900',
    icon: 'watch',
  },
  {
    eyebrow: 'TABLETS',
    titleStart: 'Canvas meets',
    titleAccent: 'commute',
    desc: 'Tandem OLED slates thin enough for everyday carry with desktop-class silicon inside.',
    cta: 'Shop tablets',
    category: 'Tablets',
    bg: 'linear-gradient(135deg, #18181b 0%, #3730a3 100%)',
    badge: 'iPad Pro M4 13" · ₹1,29,900',
    icon: 'tablet',
  },
  {
    eyebrow: 'ACCESSORIES',
    titleStart: 'The details that',
    titleAccent: 'complete it',
    desc: 'GaN fast chargers, braided Thunderbolt cables, and precision desk gear built to outlast upgrades.',
    cta: 'Shop accessories',
    category: 'Accessories',
    bg: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
    badge: 'GaN 140W Dock · ₹7,490',
    icon: 'accessory',
  },
];

const AISLES = [
  { name: 'Smartphones', count: '4 models', icon: 'phone', wide: true },
  { name: 'Laptops', count: '3 models', icon: 'laptop' },
  { name: 'Audio', count: '3 models', icon: 'headphones' },
  { name: 'Smartwatches', count: '2 models', icon: 'watch' },
  { name: 'Tablets', count: '2 models', icon: 'tablet' },
  { name: 'Accessories', count: '2 models', icon: 'accessory' },
];

const PRODUCTS = [
  {
    id: 'p-iphone-16-pm',
    brand: 'APPLE',
    name: 'iPhone 16 Pro Max',
    category: 'Smartphones',
    specs: ['256 GB', 'A18 Pro', 'Titanium'],
    price: 144900,
    stock: 18,
    icon: 'phone',
    featured: true,
    subtitle: '6.9" Super Retina XDR · 5x Telephoto',
  },
  {
    id: 'p-mbp-16-m4',
    brand: 'APPLE',
    name: 'MacBook Pro 16" M4 Max',
    category: 'Laptops',
    specs: ['48 GB RAM', '1 TB SSD', '16-core'],
    price: 349900,
    stock: 9,
    icon: 'laptop',
    featured: true,
    subtitle: 'Liquid Retina XDR · 24-hour battery',
  },
  {
    id: 'p-ipad-pro-13',
    brand: 'APPLE',
    name: 'iPad Pro M4 13"',
    category: 'Tablets',
    specs: ['256 GB', 'Tandem OLED', '5.1 mm'],
    price: 129900,
    stock: 14,
    icon: 'tablet',
    featured: true,
    subtitle: 'Ultra Retina XDR · Pencil Pro ready',
  },
  {
    id: 'p-sony-xm5',
    brand: 'SONY',
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    specs: ['30h ANC', 'LDAC', 'Multipoint'],
    price: 29990,
    stock: 34,
    icon: 'headphones',
    featured: true,
    subtitle: '8-mic noise cancelling · Carbon driver',
  },
  {
    id: 'p-pixel-9-pro',
    brand: 'GOOGLE',
    name: 'Pixel 9 Pro XL',
    category: 'Smartphones',
    specs: ['256 GB', 'Tensor G4', 'LTPO OLED'],
    price: 124999,
    stock: 22,
    icon: 'phone',
  },
  {
    id: 'p-watch-ultra-2',
    brand: 'APPLE',
    name: 'Watch Ultra 2',
    category: 'Smartwatches',
    specs: ['49 mm', 'Titanium', '36h battery'],
    price: 89900,
    stock: 16,
    icon: 'watch',
    featured: true,
    subtitle: 'Dual-frequency GPS · 3000 nits',
  },
  {
    id: 'p-xps-14',
    brand: 'NEXBOOK',
    name: 'NexBook Studio 14',
    category: 'Laptops',
    specs: ['32 GB', 'OLED 120Hz', '1.3 kg'],
    price: 159900,
    stock: 11,
    icon: 'laptop',
  },
  {
    id: 'p-gan-140',
    brand: 'VOLTIX',
    name: 'Voltix GaN 140W Hub',
    category: 'Accessories',
    specs: ['3 × USB-C', 'PD 3.1', 'Braided'],
    price: 7490,
    stock: 52,
    icon: 'accessory',
  },
];

const QUOTES = [
  {
    html: 'My watch arrived sealed, with the brand\'s warranty card inside. <span class="quote-highlight">No marketplace guesswork — I didn\'t even have to check the serial twice.</span>',
    author: 'Aarav M. — Verified Watch Ultra 2 buyer, Bengaluru',
  },
  {
    html: 'Ordered a workstation laptop at 4 PM and <span class="quote-highlight">had it unboxed on my desk before noon the next day.</span> Zero bloatware, factory seal intact.',
    author: 'Rhea K. — Verified MacBook Pro buyer, Mumbai',
  },
  {
    html: 'The Nexora PC Builder matched every wattage and clearance spec cleanly. <span class="quote-highlight">Cleanest hardware buying flow I have used.</span>',
    author: 'Devansh S. — Custom PC Builder customer, Pune',
  },
];

const state = {
  slideIdx: 0,
  activeCategory: 'All',
  searchQuery: '',
  bagCount: 0,
  quoteIdx: 0,
  countdownSeconds: 37 * 86400 + 5 * 3600 + 2 * 60 + 58,
};

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function renderDeviceSvg(type, size = 120) {
  switch (type) {
    case 'phone':
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <rect x="38" y="14" width="44" height="92" rx="9" fill="#18181d" stroke="#4f46e5" stroke-width="2"/>
        <rect x="42" y="19" width="36" height="82" rx="6" fill="#272732"/>
        <rect x="52" y="22" width="16" height="4" rx="2" fill="#111114"/>
        <circle cx="60" cy="58" r="14" fill="#4f46e5" opacity="0.28"/>
      </svg>`;
    case 'laptop':
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <rect x="20" y="26" width="80" height="54" rx="6" fill="#18181d" stroke="#818cf8" stroke-width="2"/>
        <rect x="25" y="31" width="70" height="44" rx="3" fill="#272732"/>
        <path d="M12 84h96l-4 7H16l-4-7Z" fill="#a1a1aa"/>
      </svg>`;
    case 'headphones':
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <path d="M30 62a30 30 0 0 1 60 0" stroke="#18181d" stroke-width="6" stroke-linecap="round"/>
        <rect x="24" y="58" width="14" height="30" rx="7" fill="#18181d"/>
        <rect x="82" y="58" width="14" height="30" rx="7" fill="#18181d"/>
      </svg>`;
    case 'watch':
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <rect x="46" y="16" width="28" height="88" rx="6" fill="#3f3f46"/>
        <rect x="38" y="34" width="44" height="52" rx="11" fill="#18181d" stroke="#4f46e5" stroke-width="2"/>
        <circle cx="60" cy="60" r="10" stroke="#f59e0b" stroke-width="2.2"/>
      </svg>`;
    case 'tablet':
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <rect x="24" y="20" width="72" height="80" rx="8" fill="#18181d" stroke="#818cf8" stroke-width="2"/>
        <rect x="29" y="25" width="62" height="70" rx="4" fill="#272732"/>
      </svg>`;
    default:
      return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">
        <rect x="32" y="34" width="56" height="52" rx="10" fill="#18181d" stroke="#f97316" stroke-width="2"/>
        <rect x="44" y="48" width="12" height="5" rx="2" fill="#e4e4e7"/>
        <rect x="64" y="48" width="12" height="5" rx="2" fill="#e4e4e7"/>
        <circle cx="60" cy="68" r="5" fill="#4f46e5"/>
      </svg>`;
  }
}

function renderHero() {
  const slide = HERO_SLIDES[state.slideIdx];
  document.getElementById('heroEyebrow').textContent = slide.eyebrow;
  document.getElementById('heroTitle').innerHTML =
    `${slide.titleStart} <span class="hero-accent">${slide.titleAccent}</span>`;
  document.getElementById('heroDesc').textContent = slide.desc;
  document.getElementById('heroCtaText').textContent = slide.cta;

  const cta = document.getElementById('heroCta');
  cta.onclick = () => {
    state.activeCategory = slide.category;
    renderCategoryPills();
    renderStoreGrid();
  };

  const card = document.getElementById('heroCard');
  card.style.background = slide.bg;
  card.innerHTML = `
    ${renderDeviceSvg(slide.icon, 190)}
    <span class="hero-card-badge">${slide.badge}</span>
  `;

  const dotsWrap = document.getElementById('heroDots');
  dotsWrap.innerHTML = '';
  HERO_SLIDES.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `hero-dot-btn${idx === state.slideIdx ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      state.slideIdx = idx;
      renderHero();
    });
    dotsWrap.appendChild(dot);
  });
}

function renderBento() {
  const grid = document.getElementById('bentoGrid');
  grid.innerHTML = '';
  AISLES.forEach((aisle) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `bento-card${aisle.wide ? ' bento-card--wide' : ''}`;
    card.innerHTML = `
      <div>
        <span class="bento-tag">${aisle.count}</span>
        <h3 class="bento-name">${aisle.name}</h3>
      </div>
      <div class="bento-visual">${renderDeviceSvg(aisle.icon, aisle.wide ? 170 : 88)}</div>
    `;
    card.addEventListener('click', () => {
      state.activeCategory = aisle.name;
      renderCategoryPills();
      renderStoreGrid();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
    grid.appendChild(card);
  });
}

function renderCategoryPills() {
  const categories = ['All', ...AISLES.map((a) => a.name)];
  const wrap = document.getElementById('categoryPills');
  wrap.innerHTML = '';
  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill${state.activeCategory === cat ? ' is-active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.activeCategory = cat;
      renderCategoryPills();
      renderStoreGrid();
    });
    wrap.appendChild(btn);
  });
}

function renderStoreGrid() {
  const grid = document.getElementById('storeGrid');
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const catMatch = state.activeCategory === 'All' || p.category === state.activeCategory;
    if (!catMatch) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.specs.some((s) => s.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="parts-empty"><span>No matching devices found.</span></div>`;
    return;
  }

  grid.innerHTML = '';
  filtered.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'store-card';
    card.innerHTML = `
      <div>
        <div class="store-thumb">${renderDeviceSvg(product.icon, 110)}</div>
        <div class="store-meta" style="margin-top: 12px;">
          <span class="store-brand">${product.brand}</span>
          <span class="store-stock">${product.stock} left</span>
        </div>
        <h3 class="store-title">${product.name}</h3>
        <div class="part-specs">
          ${product.specs.map((s) => `<span class="spec-pill">${s}</span>`).join('')}
        </div>
      </div>
      <div class="store-bottom">
        <span class="store-price">${formatINR(product.price)}</span>
        <button type="button" class="store-add-btn">Add to bag</button>
      </div>
    `;
    card.querySelector('.store-add-btn').addEventListener('click', (e) => {
      state.bagCount += 1;
      const badge = document.getElementById('homeBagBadge');
      badge.textContent = String(state.bagCount);
      badge.hidden = false;
      e.currentTarget.textContent = 'Added ✓';
      setTimeout(() => {
        e.currentTarget.textContent = 'Add to bag';
      }, 1100);
    });
    grid.appendChild(card);
  });
}

function renderShowcase() {
  const track = document.getElementById('showcaseTrack');
  const featured = PRODUCTS.filter((p) => p.featured);
  track.innerHTML = featured
    .map(
      (item) => `
      <article class="showcase-card">
        <div class="showcase-visual">${renderDeviceSvg(item.icon, 118)}</div>
        <div>
          <h3 class="showcase-name">${item.name}</h3>
          <p class="showcase-sub">${item.subtitle} · ${formatINR(item.price)}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function renderQuote() {
  const q = QUOTES[state.quoteIdx];
  document.getElementById('quoteText').innerHTML = q.html;
  document.getElementById('quoteAuthor').textContent = q.author;
}

function tickCountdown() {
  if (state.countdownSeconds > 0) {
    state.countdownSeconds -= 1;
  }
  const s = state.countdownSeconds;
  const days = Math.floor(s / 86400);
  const hrs = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;

  document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
  document.getElementById('cdHours').textContent = String(hrs).padStart(2, '0');
  document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
}

function bindEvents() {
  document.getElementById('dismissAnnouncement').addEventListener('click', () => {
    document.getElementById('announcementBar').hidden = true;
  });

  const shopBtn = document.getElementById('shopDropdownBtn');
  const dropdown = document.getElementById('shopDropdown');
  shopBtn.addEventListener('click', () => {
    const open = dropdown.hidden;
    dropdown.hidden = !open;
    shopBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown-wrap')) {
      dropdown.hidden = true;
      shopBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('[data-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      state.activeCategory = link.getAttribute('data-cat');
      renderCategoryPills();
      renderStoreGrid();
      dropdown.hidden = true;
    });
  });

  const searchInput = document.getElementById('homeSearchInput');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderStoreGrid();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
    e.preventDefault();
    searchInput.focus();
  });

  document.getElementById('heroPrev').addEventListener('click', () => {
    state.slideIdx = (state.slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    renderHero();
  });

  document.getElementById('heroNext').addEventListener('click', () => {
    state.slideIdx = (state.slideIdx + 1) % HERO_SLIDES.length;
    renderHero();
  });

  document.getElementById('showcasePrev').addEventListener('click', () => {
    document.getElementById('showcaseTrack').scrollBy({ left: -320, behavior: 'smooth' });
  });

  document.getElementById('showcaseNext').addEventListener('click', () => {
    document.getElementById('showcaseTrack').scrollBy({ left: 320, behavior: 'smooth' });
  });

  document.getElementById('quotePrev').addEventListener('click', () => {
    state.quoteIdx = (state.quoteIdx - 1 + QUOTES.length) % QUOTES.length;
    renderQuote();
  });

  document.getElementById('quoteNext').addEventListener('click', () => {
    state.quoteIdx = (state.quoteIdx + 1) % QUOTES.length;
    renderQuote();
  });

  document.getElementById('wishlistBtn').addEventListener('click', (e) => {
    e.currentTarget.classList.toggle('is-liked');
  });

  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('newsletterBtn');
    btn.textContent = 'Subscribed ✓';
    document.getElementById('newsletterEmail').value = '';
  });
}

function init() {
  bindEvents();
  renderHero();
  renderBento();
  renderCategoryPills();
  renderStoreGrid();
  renderShowcase();
  renderQuote();
  setInterval(tickCountdown, 1000);
  setInterval(() => {
    state.slideIdx = (state.slideIdx + 1) % HERO_SLIDES.length;
    renderHero();
  }, 5000);
}

init();
