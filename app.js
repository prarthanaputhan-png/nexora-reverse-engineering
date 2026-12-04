'use strict';

const CATEGORIES = [
  { id: 'processor', label: 'Processor' },
  { id: 'motherboard', label: 'Motherboard' },
  { id: 'memory', label: 'Memory' },
  { id: 'gpu', label: 'Graphics card' },
  { id: 'cooler', label: 'Cooler' },
  { id: 'psu', label: 'Power supply' },
  { id: 'case', label: 'Case' },
  { id: 'storage', label: 'Storage' },
];

const PARTS_CATALOG = {
  processor: [
    {
      id: 'cpu-v5-8600',
      brand: 'VERTEX',
      name: 'Vertex V5 8600',
      specs: ['6 cores', 'Socket V7', '65 W'],
      price: 18900,
      stock: 60,
      watts: 65,
    },
    {
      id: 'cpu-v9-9900x',
      brand: 'VERTEX',
      name: 'Vertex V9 9900X',
      specs: ['12 cores', 'Socket V7', '140 W', 'Unlocked'],
      price: 44900,
      stock: 60,
      watts: 140,
    },
    {
      id: 'cpu-c5-14500',
      brand: 'COREX',
      name: 'Corex C5 14500',
      specs: ['14 cores', 'Socket C17', '80 W'],
      price: 21900,
      stock: 60,
      watts: 80,
    },
    {
      id: 'cpu-c9-14900k',
      brand: 'COREX',
      name: 'Corex C9 14900K',
      specs: ['24 cores', 'Socket C17', '180 W', 'Unlocked'],
      price: 52900,
      stock: 60,
      watts: 180,
    },
  ],
  motherboard: [
    {
      id: 'mb-aether-b750',
      brand: 'AETHER',
      name: 'Aether B750 Pro',
      specs: ['Socket V7', 'ATX', 'DDR5'],
      price: 16500,
      stock: 42,
      watts: 35,
    },
    {
      id: 'mb-aether-x870',
      brand: 'AETHER',
      name: 'Aether X870 Creator',
      specs: ['Socket V7', 'ATX', 'Wi-Fi 7', 'PCIe 5.0'],
      price: 32900,
      stock: 18,
      watts: 45,
    },
    {
      id: 'mb-strata-z790',
      brand: 'STRATA',
      name: 'Strata Z790 Apex',
      specs: ['Socket C17', 'ATX', 'DDR5', 'Wi-Fi 7'],
      price: 29400,
      stock: 25,
      watts: 45,
    },
    {
      id: 'mb-strata-b760m',
      brand: 'STRATA',
      name: 'Strata B760M Edge',
      specs: ['Socket C17', 'mATX', 'DDR5'],
      price: 14200,
      stock: 54,
      watts: 30,
    },
  ],
  memory: [
    {
      id: 'ram-kinetic-32',
      brand: 'KINETIC',
      name: 'Kinetic Fury 32GB',
      specs: ['2 × 16 GB', 'DDR5-6000', 'CL30'],
      price: 9800,
      stock: 60,
      watts: 10,
    },
    {
      id: 'ram-kinetic-64',
      brand: 'KINETIC',
      name: 'Kinetic Dominator 64GB',
      specs: ['2 × 32 GB', 'DDR5-6400', 'CL32'],
      price: 21400,
      stock: 31,
      watts: 16,
    },
    {
      id: 'ram-vortex-32',
      brand: 'VORTEX',
      name: 'Vortex Pulse 32GB',
      specs: ['2 × 16 GB', 'DDR5-5600', 'CL36'],
      price: 8200,
      stock: 48,
      watts: 10,
    },
    {
      id: 'ram-vortex-96',
      brand: 'VORTEX',
      name: 'Vortex Studio 96GB',
      specs: ['2 × 48 GB', 'DDR5-6000', 'CL30'],
      price: 31900,
      stock: 14,
      watts: 20,
    },
  ],
  gpu: [
    {
      id: 'gpu-lumen-7700',
      brand: 'LUMEN',
      name: 'Lumen RX 7700',
      specs: ['12 GB GDDR6', '230 W', 'Dual Fan'],
      price: 38500,
      stock: 28,
      watts: 230,
    },
    {
      id: 'gpu-lumen-7900xt',
      brand: 'LUMEN',
      name: 'Lumen RX 7900 XT',
      specs: ['20 GB GDDR6', '315 W', 'Triple Fan'],
      price: 74900,
      stock: 16,
      watts: 315,
    },
    {
      id: 'gpu-nova-4070s',
      brand: 'NOVA',
      name: 'Nova GTX 4070 Super',
      specs: ['12 GB GDDR6X', '220 W', 'DLSS 3'],
      price: 58900,
      stock: 22,
      watts: 220,
    },
    {
      id: 'gpu-nova-4080u',
      brand: 'NOVA',
      name: 'Nova GTX 4080 Ultra',
      specs: ['16 GB GDDR6X', '320 W', 'Triple Fan'],
      price: 104900,
      stock: 9,
      watts: 320,
    },
  ],
  cooler: [
    {
      id: 'cool-cryo-120',
      brand: 'CRYOFLOW',
      name: 'CryoFlow Air 120',
      specs: ['Tower Air', '120 mm', '180 W TDP'],
      price: 3400,
      stock: 60,
      watts: 5,
    },
    {
      id: 'cool-cryo-dual',
      brand: 'CRYOFLOW',
      name: 'CryoFlow Dual Tower',
      specs: ['Dual Air', '2 × 120 mm', '240 W TDP'],
      price: 6200,
      stock: 45,
      watts: 8,
    },
    {
      id: 'cool-frost-240',
      brand: 'FROST',
      name: 'Frost Liquid 240',
      specs: ['240 mm AIO', 'PWM', '280 W TDP'],
      price: 9900,
      stock: 36,
      watts: 15,
    },
    {
      id: 'cool-frost-360',
      brand: 'FROST',
      name: 'Frost Liquid 360 Pro',
      specs: ['360 mm AIO', 'LCD Pump', '350 W TDP'],
      price: 15800,
      stock: 19,
      watts: 20,
    },
  ],
  psu: [
    {
      id: 'psu-voltix-650',
      brand: 'VOLTIX',
      name: 'Voltix Core 650W',
      specs: ['650 W', '80+ Bronze', 'Semi-Modular'],
      price: 5900,
      stock: 52,
      watts: 0,
    },
    {
      id: 'psu-voltix-750',
      brand: 'VOLTIX',
      name: 'Voltix Pure 750W',
      specs: ['750 W', '80+ Gold', 'Full Modular'],
      price: 8900,
      stock: 44,
      watts: 0,
    },
    {
      id: 'psu-ampere-850',
      brand: 'AMPÈRE',
      name: 'Ampère Prime 850W',
      specs: ['850 W', '80+ Gold', 'ATX 3.1'],
      price: 11900,
      stock: 34,
      watts: 0,
    },
    {
      id: 'psu-ampere-1000',
      brand: 'AMPÈRE',
      name: 'Ampère Titan 1000W',
      specs: ['1000 W', '80+ Platinum', 'ATX 3.1'],
      price: 18400,
      stock: 17,
      watts: 0,
    },
  ],
  case: [
    {
      id: 'case-mono-m1',
      brand: 'MONOLITH',
      name: 'Monolith Frame M1',
      specs: ['Mid-Tower', 'Tempered Glass', 'ATX'],
      price: 6800,
      stock: 40,
      watts: 8,
    },
    {
      id: 'case-mono-air',
      brand: 'MONOLITH',
      name: 'Monolith Air Pro',
      specs: ['Mesh Front', '3 × 140 mm', 'ATX'],
      price: 9400,
      stock: 33,
      watts: 12,
    },
    {
      id: 'case-prism-view',
      brand: 'PRISM',
      name: 'Prism View Panoramic',
      specs: ['Dual Glass', 'Chambered', 'ATX'],
      price: 12500,
      stock: 24,
      watts: 14,
    },
    {
      id: 'case-prism-sff',
      brand: 'PRISM',
      name: 'Prism Compact SFF',
      specs: ['Mini-Tower', 'mATX', 'USB-C'],
      price: 7900,
      stock: 29,
      watts: 6,
    },
  ],
  storage: [
    {
      id: 'ssd-veloce-1tb',
      brand: 'VELOCE',
      name: 'Veloce NVMe 1TB',
      specs: ['1 TB', 'PCIe 4.0', '7,000 MB/s'],
      price: 6400,
      stock: 60,
      watts: 6,
    },
    {
      id: 'ssd-veloce-2tb',
      brand: 'VELOCE',
      name: 'Veloce NVMe 2TB',
      specs: ['2 TB', 'PCIe 4.0', '7,300 MB/s'],
      price: 11900,
      stock: 47,
      watts: 7,
    },
    {
      id: 'ssd-stride-2tb',
      brand: 'STRIDE',
      name: 'Stride Gen5 2TB',
      specs: ['2 TB', 'PCIe 5.0', '12,400 MB/s'],
      price: 19900,
      stock: 21,
      watts: 10,
    },
    {
      id: 'ssd-stride-4tb',
      brand: 'STRIDE',
      name: 'Stride Vault 4TB',
      specs: ['4 TB', 'PCIe 4.0', '6,800 MB/s'],
      price: 24500,
      stock: 15,
      watts: 8,
    },
  ],
};

const state = {
  activeCategory: 'processor',
  selected: {},
  searchQuery: '',
  zoom: 1,
  openUp: 0,
  bagCount: 0,
  addedFeedback: false,
};

const dom = {
  announcementBar: document.getElementById('announcementBar'),
  dismissAnnouncement: document.getElementById('dismissAnnouncement'),
  searchInput: document.getElementById('searchInput'),
  wishlistBtn: document.getElementById('wishlistBtn'),
  bagBadge: document.getElementById('bagBadge'),
  categorySidebar: document.getElementById('categorySidebar'),
  partsGrid: document.getElementById('partsGrid'),
  previewCanvas: document.getElementById('previewCanvas'),
  zoomInBtn: document.getElementById('zoomInBtn'),
  zoomOutBtn: document.getElementById('zoomOutBtn'),
  resetViewBtn: document.getElementById('resetViewBtn'),
  openUpSlider: document.getElementById('openUpSlider'),
  powerUseVal: document.getElementById('powerUseVal'),
  partsPriceVal: document.getElementById('partsPriceVal'),
  totalPriceVal: document.getElementById('totalPriceVal'),
  summaryFooter: document.getElementById('summaryFooter'),
};

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function getSelectedParts() {
  return Object.values(state.selected);
}

function computeTotals() {
  const chosen = getSelectedParts();
  let totalWatts = 0;
  let totalPrice = 0;
  for (const part of chosen) {
    totalWatts += part.watts;
    totalPrice += part.price;
  }
  return {
    count: chosen.length,
    totalWatts,
    totalPrice,
  };
}

function renderSidebar() {
  const fragment = document.createDocumentFragment();

  for (const cat of CATEGORIES) {
    const chosenPart = state.selected[cat.id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `slot-btn${state.activeCategory === cat.id ? ' is-active' : ''}`;
    btn.setAttribute('aria-pressed', state.activeCategory === cat.id ? 'true' : 'false');

    const title = document.createElement('span');
    title.className = 'slot-title';
    title.textContent = cat.label;

    const subtitle = document.createElement('span');
    subtitle.className = `slot-subtitle${chosenPart ? ' has-selection' : ''}`;
    subtitle.textContent = chosenPart ? chosenPart.name : 'Not chosen';

    btn.append(title, subtitle);
    btn.addEventListener('click', () => {
      if (state.activeCategory !== cat.id) {
        state.activeCategory = cat.id;
        renderSidebar();
        renderPartsGrid();
      }
    });

    fragment.appendChild(btn);
  }

  dom.categorySidebar.replaceChildren(fragment);
}

function matchesSearch(part, query) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (part.name.toLowerCase().includes(q)) return true;
  if (part.brand.toLowerCase().includes(q)) return true;
  return part.specs.some((spec) => spec.toLowerCase().includes(q));
}

function renderPartsGrid() {
  const parts = PARTS_CATALOG[state.activeCategory] || [];
  const filtered = parts.filter((part) => matchesSearch(part, state.searchQuery));
  const selectedInCat = state.selected[state.activeCategory];
  const fragment = document.createDocumentFragment();

  if (filtered.length === 0) {
    const activeLabel =
      CATEGORIES.find((c) => c.id === state.activeCategory)?.label || 'this category';
    const empty = document.createElement('div');
    empty.className = 'parts-empty';

    const msg = document.createElement('span');
    msg.textContent = `No matching parts found in ${activeLabel}.`;

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'clear-search-btn';
    clearBtn.textContent = 'Clear search';
    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      renderPartsGrid();
      dom.searchInput.focus();
    });

    empty.append(msg, clearBtn);
    fragment.appendChild(empty);
    dom.partsGrid.replaceChildren(fragment);
    return;
  }

  for (const part of filtered) {
    const isSelected = selectedInCat?.id === part.id;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `part-card${isSelected ? ' is-selected' : ''}`;
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

    const top = document.createElement('div');
    top.className = 'part-card-top';

    const brand = document.createElement('span');
    brand.className = 'part-brand';
    brand.textContent = part.brand;

    const name = document.createElement('h2');
    name.className = 'part-name';
    name.textContent = part.name;

    const specs = document.createElement('div');
    specs.className = 'part-specs';
    for (const specText of part.specs) {
      const pill = document.createElement('span');
      pill.className = 'spec-pill';
      pill.textContent = specText;
      specs.appendChild(pill);
    }

    top.append(brand, name, specs);

    const bottom = document.createElement('div');
    bottom.className = 'part-card-bottom';

    const price = document.createElement('span');
    price.className = 'part-price';
    price.textContent = formatINR(part.price);

    const stock = document.createElement('span');
    stock.className = 'part-stock';
    stock.textContent = `${part.stock} left`;

    bottom.append(price, stock);
    card.append(top, bottom);

    card.addEventListener('click', () => {
      if (state.selected[state.activeCategory]?.id === part.id) {
        delete state.selected[state.activeCategory];
      } else {
        state.selected[state.activeCategory] = part;
      }
      state.addedFeedback = false;
      renderSidebar();
      renderPartsGrid();
      renderSummary();
      renderPreview();
    });

    fragment.appendChild(card);
  }

  dom.partsGrid.replaceChildren(fragment);
}

function renderSummary() {
  const { count, totalWatts, totalPrice } = computeTotals();
  dom.powerUseVal.textContent = `${totalWatts} W`;
  dom.partsPriceVal.textContent = formatINR(totalPrice);
  dom.totalPriceVal.textContent = formatINR(totalPrice);

  if (count === CATEGORIES.length) {
    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'add-bag-btn';
    cta.textContent = state.addedFeedback
      ? `Added to bag — ${formatINR(totalPrice)}`
      : `Add build to bag — ${formatINR(totalPrice)}`;
    cta.addEventListener('click', () => {
      state.bagCount += 1;
      state.addedFeedback = true;
      dom.bagBadge.textContent = String(state.bagCount);
      dom.bagBadge.hidden = false;
      renderSummary();
    });
    dom.summaryFooter.replaceChildren(cta);
  } else {
    const hint = document.createElement('p');
    hint.className = 'footer-hint';
    hint.textContent = 'Choose a part for every slot';
    dom.summaryFooter.replaceChildren(hint);
  }
}

function createPreviewSvg() {
  const sel = state.selected;
  const openRatio = state.openUp / 100;

  // Interactive layer offsets controlled by "Open up" slider
  const glassTx = (openRatio * -34).toFixed(2);
  const glassTy = (openRatio * 14).toFixed(2);
  const glassOpacity = (0.42 - openRatio * 0.24).toFixed(2);

  const coolerTx = (openRatio * 24).toFixed(2);
  const coolerTy = (openRatio * -12).toFixed(2);

  const gpuTx = (openRatio * 28).toFixed(2);
  const gpuTy = (openRatio * 10).toFixed(2);

  const hasCase = Boolean(sel.case);
  const hasMobo = Boolean(sel.motherboard);
  const hasCpu = Boolean(sel.processor);
  const hasRam = Boolean(sel.memory);
  const hasStorage = Boolean(sel.storage);
  const hasPsu = Boolean(sel.psu);
  const hasCooler = Boolean(sel.cooler);
  const hasGpu = Boolean(sel.gpu);

  return `
    <svg
      class="preview-svg"
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style="transform: scale(${state.zoom.toFixed(2)});"
      aria-label="PC build schematic preview"
    >
      <!-- Ground shadow -->
      <ellipse cx="130" cy="236" rx="74" ry="8" fill="#d8d8e1" />

      <!-- Case Chassis (always faintly outlined once >=1 part is selected, solidified when Case is chosen) -->
      <g class="svg-layer">
        <rect
          x="56"
          y="26"
          width="148"
          height="204"
          rx="12"
          fill="${hasCase ? '#f7f7fa' : '#efeff4'}"
          stroke="${hasCase ? '#1c1c21' : '#b8b8c5'}"
          stroke-width="${hasCase ? '2' : '1.4'}"
          stroke-dasharray="${hasCase ? 'none' : '4 3'}"
        />
        <!-- Case feet -->
        <rect x="68" y="230" width="16" height="4" rx="2" fill="${hasCase ? '#1c1c21' : '#b8b8c5'}" />
        <rect x="176" y="230" width="16" height="4" rx="2" fill="${hasCase ? '#1c1c21' : '#b8b8c5'}" />
        <!-- Inner frame -->
        <rect
          x="65"
          y="36"
          width="130"
          height="184"
          rx="7"
          fill="#e7e7ee"
          stroke="#d5d5df"
          stroke-width="1"
        />
        <!-- Front airflow vents -->
        <g opacity="${hasCase ? '0.9' : '0.45'}">
          <circle cx="187" cy="64" r="2.2" fill="#9e9ea8" />
          <circle cx="187" cy="76" r="2.2" fill="#9e9ea8" />
          <circle cx="187" cy="88" r="2.2" fill="#9e9ea8" />
          <circle cx="187" cy="100" r="2.2" fill="#9e9ea8" />
          <circle cx="187" cy="112" r="2.2" fill="#9e9ea8" />
          <circle cx="187" cy="124" r="2.2" fill="#9e9ea8" />
        </g>
      </g>

      <!-- PSU Shroud & Unit -->
      <g class="svg-layer">
        <rect
          x="66"
          y="182"
          width="128"
          height="37"
          rx="5"
          fill="${hasPsu ? '#1c1c21' : '#dddddf'}"
          stroke="${hasPsu ? '#1c1c21' : '#c6c6d0'}"
          stroke-width="1.2"
        />
        ${
          hasPsu
            ? `
          <rect x="74" y="191" width="52" height="19" rx="3" fill="#2a2a32" stroke="#4f46e5" stroke-width="1" />
          <circle cx="144" cy="200.5" r="7" fill="none" stroke="#9e9ea8" stroke-width="1.2" />
          <circle cx="144" cy="200.5" r="2.2" fill="#4f46e5" />
          <line x1="162" y1="196" x2="184" y2="196" stroke="#71717a" stroke-width="1.5" stroke-linecap="round" />
          <line x1="162" y1="204" x2="184" y2="204" stroke="#71717a" stroke-width="1.5" stroke-linecap="round" />
        `
            : ''
        }
      </g>

      <!-- Motherboard -->
      <g class="svg-layer">
        <rect
          x="74"
          y="46"
          width="96"
          height="128"
          rx="6"
          fill="${hasMobo ? '#ffffff' : 'transparent'}"
          stroke="${hasMobo ? '#4f46e5' : '#c9c9d4'}"
          stroke-width="${hasMobo ? '1.6' : '1'}"
          stroke-dasharray="${hasMobo ? 'none' : '3 3'}"
        />
        ${
          hasMobo
            ? `
          <!-- VRM heatsinks -->
          <rect x="80" y="54" width="12" height="44" rx="2.5" fill="#1c1c21" />
          <rect x="96" y="52" width="34" height="10" rx="2.5" fill="#1c1c21" />
          <!-- Chipset heatsink -->
          <rect x="132" y="138" width="28" height="24" rx="3" fill="#ececf4" stroke="#5a5bd6" stroke-width="1" />
          <line x1="138" y1="146" x2="154" y2="146" stroke="#4f46e5" stroke-width="1.2" stroke-linecap="round" />
          <line x1="138" y1="152" x2="150" y2="152" stroke="#9e9ea8" stroke-width="1.2" stroke-linecap="round" />
        `
            : ''
        }
      </g>

      <!-- Processor (CPU Socket) -->
      ${
        hasCpu
          ? `
        <g class="svg-layer">
          <rect x="100" y="74" width="32" height="32" rx="4" fill="#ececf4" stroke="#4f46e5" stroke-width="1.5" />
          <rect x="106" y="80" width="20" height="20" rx="2.5" fill="#1c1c21" />
          <circle cx="116" cy="90" r="3" fill="#4f46e5" />
        </g>
      `
          : ''
      }

      <!-- Memory (RAM Sticks) -->
      ${
        hasRam
          ? `
        <g class="svg-layer">
          <rect x="142" y="68" width="5" height="42" rx="1.5" fill="#1c1c21" />
          <rect x="149" y="68" width="5" height="42" rx="1.5" fill="#4f46e5" />
          <rect x="156" y="68" width="5" height="42" rx="1.5" fill="#1c1c21" />
          <rect x="163" y="68" width="5" height="42" rx="1.5" fill="#4f46e5" />
        </g>
      `
          : ''
      }

      <!-- Storage (M.2 NVMe SSD) -->
      ${
        hasStorage
          ? `
        <g class="svg-layer">
          <rect x="96" y="115" width="40" height="10" rx="2" fill="#1c1c21" stroke="#0f766e" stroke-width="1" />
          <rect x="101" y="118" width="18" height="4" rx="1" fill="#0f766e" />
        </g>
      `
          : ''
      }

      <!-- Cooler Layer (shifts with Open up slider) -->
      ${
        hasCooler
          ? `
        <g class="svg-layer" style="transform: translate(${coolerTx}px, ${coolerTy}px);">
          <rect x="95" y="69" width="42" height="42" rx="7" fill="#1c1c21" stroke="#4f46e5" stroke-width="1.6" />
          <circle cx="116" cy="90" r="13" fill="#272730" stroke="#9e9ea8" stroke-width="1.2" />
          <circle cx="116" cy="90" r="5" fill="#4f46e5" />
          <!-- Top radiator / heatpipe accent -->
          <rect x="86" y="39" width="84" height="7" rx="3" fill="#2c2c35" />
        </g>
      `
          : ''
      }

      <!-- Graphics Card Layer (shifts with Open up slider) -->
      ${
        hasGpu
          ? `
        <g class="svg-layer" style="transform: translate(${gpuTx}px, ${gpuTy}px);">
          <rect x="78" y="130" width="102" height="22" rx="4" fill="#1c1c21" stroke="#4f46e5" stroke-width="1.5" />
          <rect x="84" y="133" width="38" height="3" rx="1.5" fill="#4f46e5" />
          <circle cx="98" cy="143" r="5.5" fill="#2c2c35" stroke="#9e9ea8" stroke-width="1" />
          <circle cx="122" cy="143" r="5.5" fill="#2c2c35" stroke="#9e9ea8" stroke-width="1" />
          <circle cx="146" cy="143" r="5.5" fill="#2c2c35" stroke="#9e9ea8" stroke-width="1" />
          <rect x="162" y="137" width="11" height="8" rx="1.5" fill="#4f46e5" opacity="0.85" />
        </g>
      `
          : ''
      }

      <!-- Tempered Glass Side Panel (shifts outward & fades with Open up slider) -->
      <g
        class="svg-layer"
        style="transform: translate(${glassTx}px, ${glassTy}px); opacity: ${glassOpacity};"
      >
        <rect
          x="61"
          y="32"
          width="138"
          height="192"
          rx="8"
          fill="#ffffff"
          stroke="#9e9ea8"
          stroke-width="1.2"
        />
        <path d="M76 46L114 46L76 116Z" fill="#ffffff" opacity="0.55" />
        <path d="M126 46L146 46L88 158L68 158Z" fill="#ffffff" opacity="0.35" />
      </g>
    </svg>
  `;
}

function renderPreview() {
  const chosenCount = getSelectedParts().length;
  if (chosenCount === 0) {
    dom.previewCanvas.innerHTML = '';
    return;
  }
  dom.previewCanvas.innerHTML = createPreviewSvg();
}

function clampZoom(value) {
  return Math.min(1.4, Math.max(0.7, Math.round(value * 10) / 10));
}

function bindEvents() {
  dom.dismissAnnouncement.addEventListener('click', () => {
    dom.announcementBar.hidden = true;
  });

  dom.searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    renderPartsGrid();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const active = document.activeElement;
    const isTyping =
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.isContentEditable);
    if (isTyping) return;

    event.preventDefault();
    dom.searchInput.focus();
  });

  dom.openUpSlider.addEventListener('input', (event) => {
    state.openUp = Number(event.target.value);
    renderPreview();
  });

  dom.zoomInBtn.addEventListener('click', () => {
    state.zoom = clampZoom(state.zoom + 0.1);
    renderPreview();
  });

  dom.zoomOutBtn.addEventListener('click', () => {
    state.zoom = clampZoom(state.zoom - 0.1);
    renderPreview();
  });

  dom.resetViewBtn.addEventListener('click', () => {
    state.zoom = 1;
    state.openUp = 0;
    dom.openUpSlider.value = '0';
    renderPreview();
  });

  dom.wishlistBtn.addEventListener('click', () => {
    dom.wishlistBtn.classList.toggle('is-liked');
  });
}

function init() {
  bindEvents();
  renderSidebar();
  renderPartsGrid();
  renderSummary();
  renderPreview();
}

init();
