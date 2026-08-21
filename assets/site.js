(function () {
  'use strict';

  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isHome = path === 'index.html' || path === '';
  document.body.classList.add(isHome ? 'page-home' : 'page-inner');
  document.body.classList.add('page-' + (isHome ? 'home' : path.replace('.html', '')));

  const progress = document.createElement('div');
  progress.className = 'site-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  const updateScroll = function () {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    progress.style.width = Math.min(100, (window.scrollY / max) * 100) + '%';
    const nav = document.querySelector('.nav');
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > (isHome ? 120 : 40));
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  document.querySelectorAll('.nav-links > a, .nav-links > .nav-mega-wrap > a').forEach(function (link) {
    const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (href && href === path) link.classList.add('active');
  });

  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu && typeof burger.onclick !== 'function') {
    burger.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? '×' : '☰';
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        if (burger) {
          burger.setAttribute('aria-expanded', 'false');
          burger.textContent = '☰';
        }
      });
    });
  }

  const partnersA = [
    ['Sofitel', 'Hotels & Resorts'],
    ['Park Hyatt', 'Saigon'],
    ['Caravelle', 'Saigon'],
    ['Le Corto', 'Fine Dining'],
    ['Anan Saigon', 'Modern Vietnamese'],
    ['Pullman', 'Hotels & Resorts'],
    ['InterContinental', 'Hotels & Resorts'],
    ['The Reverie', 'Saigon'],
    ['Capella', 'Hanoi'],
    ['JW Marriott', 'Luxury Hotel'],
    ['Sheraton', 'Saigon Grand Opera'],
    ['Renaissance', 'Riverside Saigon'],
    ['La Vela', 'Saigon Hotel'],
    ['Mai House', 'Saigon Hotel'],
    ['M Social', 'Saigon'],
    ['Sedona Suites', 'Ho Chi Minh City']
  ];
  const partnersB = [
    ['Villa Sông', 'Boutique Hotel'],
    ['Hotel des Arts', 'MGallery'],
    ['Mia Saigon', 'Luxury Boutique'],
    ['New World', 'Saigon Hotel'],
    ['Sofitel Legend', 'Metropole Hanoi'],
    ['Pan Pacific', 'Hanoi'],
    ['The Deck', 'Saigon'],
    ['Quince', 'Eatery'],
    ['L’Usine', 'Hospitality Group'],
    ['Pizza 4P’s', 'Restaurant Group'],
    ['Akuna', 'Fine Dining'],
    ['The Monkey Gallery', 'Dining Studio'],
    ['Esta', 'Modern Asian'],
    ['Nén Light', 'Storytelling Cuisine'],
    ['Å by TUNG', 'Fine Dining'],
    ['+ 190', 'Long-term Partners']
  ];

  function partnerMarkup(item, duplicate) {
    return '<div class="partner-logo"' + (duplicate ? ' aria-hidden="true"' : '') + '>' +
      '<strong>' + item[0] + '</strong><span>' + item[1] + '</span></div>';
  }

  function renderPartners(id, list) {
    const track = document.getElementById(id);
    if (!track) return;
    const first = list.map(function (item) { return partnerMarkup(item, false); }).join('');
    const second = list.map(function (item) { return partnerMarkup(item, true); }).join('');
    track.innerHTML = first + second;
  }
  renderPartners('partnerTrackA', partnersA);
  renderPartners('partnerTrackB', partnersB);

  function standardizeFooter() {
    /* Footer markup is now authored statically in every page (shared shell).
       This hook adds the shared Facebook row and wires the floating contact FAB. */
    document.querySelectorAll('[data-zalo-oa]').forEach(function (zalo) {
      if (zalo.parentElement && !zalo.parentElement.querySelector('.sf-facebook')) {
        const facebook = document.createElement('a');
        facebook.className = 'sf-facebook';
        facebook.href = 'https://www.facebook.com/WineEmbassyThaoDien/';
        facebook.target = '_blank';
        facebook.rel = 'noopener';
        facebook.setAttribute('aria-label', 'Facebook Wine Embassy');
        facebook.innerHTML = '<span class="sf-facebook-badge">f</span><span class="sf-facebook-copy"><b>Facebook · Wine Embassy</b><span>Tin tức, sự kiện &amp; hoạt động showroom</span></span>';
        zalo.insertAdjacentElement('afterend', facebook);
      }
    });

    document.querySelectorAll('a[href^="blog.html"]').forEach(function (link) {
      if (link.textContent.trim() === 'Blog') link.textContent = 'Blogs';
    });

    if (!document.querySelector('.site-consult-fab') && path !== 'portfolio.html' && path !== 'collections.html' && path !== 'wine.html' && path !== 'collection.html') {
      const fab = document.createElement('a');
      fab.className = 'site-consult-fab';
      fab.href = 'services.html#consultation-form';
      fab.innerHTML = '<i></i> Contact us <span>→</span>';
      document.body.appendChild(fab);
    }
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = Array.from(document.querySelectorAll('main section, body > section:not(.hero):not(.persona-strip), .wine-card, .coll-card, .svc-card, .need-card, .story-card'));
    targets.forEach(function (el) { el.classList.add('reveal'); });
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    targets.forEach(function (el) { observer.observe(el); });
  }

  function siteToast(message) {
    let toast = document.querySelector('.site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { toast.classList.remove('show'); }, 2300);
  }

  const legacyFab = document.querySelector('.fab-consult');
  if (legacyFab) legacyFab.remove();
  window.siteToast = siteToast;
  standardizeFooter();

  /* Our Wines map: reveal the producer roster from the supplied feedback. */
  if (path === 'portfolio.html') {
    const producersByRegion = {
      r1: { country: 'Pháp', producers: ['Badet Clément','Cave Yves Cuilleron','Champagne Charles Collin','Champagne Gosset','Château d’Or et de Gueules','Château Lagrugère','Château Cos Labory','Château d’Arsac','Château Grand Tuillac','Château Gromel Bel Air','Château Haut-Bages Libéral','Château Lestage Montagne','Château Pigoudet','Château Toutigeac','Domaine des Pères de l’Église','Domaine Pech des Cades','Édouard Delaunay','Famille Guillot','La Belle Angèle','Les Jamelles','Les Vins de Vienne','Marie-Laure Lurton','Vignobles Bardet'] },
      r2: { country: 'Ý', producers: ['Botter Wines','Cantine Caviro','Cantine Riondo','Enzo Bartoli','Fiorino','Varvaglione 1921'] },
      r3: { country: 'Tây Ban Nha', producers: ['Bodegas Amaren','Bodegas Artero','Bodegas Castillo Labastida','Bodegas Luis Cañas','Bodegas Muñoz','Dominio de Cair','Finca Sobreño','Heredad de Baroja','Lar de Paula','Pago de Cirsus','Rolland & Galarreta','Villa Conchi'] },
      r4: { country: 'Bồ Đào Nha', producers: ['Quinta da Murta'] },
      r5: { country: 'Chile', producers: ['Casa Silva'] },
      r6: { country: 'Argentina', producers: ['Bodega Santa Julia'] },
      r7: { country: 'Úc', producers: ['Thistledown Wines'] },
      r8: { country: 'Áo', producers: ['Der Förthof'] },
      r9: { country: 'Hungary', producers: ['Grand Tokaj'] },
      r11: { country: 'New Zealand', producers: ['Kono Wines','Tohu Wines'] }
    };
    const map = document.querySelector('.wr-map');
    if (map) {
      const pop = document.createElement('div');
      pop.className = 'wr-producer-pop';
      pop.id = 'wrProducerPop';
      pop.setAttribute('role', 'dialog');
      pop.setAttribute('aria-live', 'polite');
      pop.innerHTML = '<div class="wr-producer-pop-head"><div><small>Nhà vang theo quốc gia</small><h3></h3></div><button type="button" class="wr-producer-pop-close" aria-label="Đóng">×</button></div><p></p>';
      map.appendChild(pop);
      const title = pop.querySelector('h3');
      const copy = pop.querySelector('p');
      let closeTimer;
      const closePop = function () {
        pop.classList.remove('open');
        document.querySelectorAll('.wr-pin[aria-pressed="true"]').forEach(function (pin) { pin.setAttribute('aria-pressed', 'false'); });
      };
      const openPop = function (pin) {
        window.clearTimeout(closeTimer);
        const data = producersByRegion[pin.dataset.region];
        title.textContent = data ? data.country : pin.getAttribute('aria-label');
        copy.textContent = data ? data.producers.join(' · ') : 'Danh sách nhà vang cho quốc gia này đang được cập nhật.';
        copy.classList.toggle('wr-producer-pop-empty', !data);
        document.querySelectorAll('.wr-pin').forEach(function (item) { item.setAttribute('aria-pressed', String(item === pin)); });
        pop.classList.add('open');
      };
      document.querySelectorAll('.wr-pin').forEach(function (pin) {
        pin.setAttribute('aria-pressed', 'false');
        pin.addEventListener('mouseenter', function () { openPop(pin); });
        pin.addEventListener('mouseleave', function () { closeTimer = window.setTimeout(closePop, 450); });
        pin.addEventListener('focus', function () { openPop(pin); });
        pin.addEventListener('click', function (event) { event.preventDefault(); openPop(pin); });
        pin.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPop(pin); }
          if (event.key === 'Escape') closePop();
        });
      });
      pop.addEventListener('mouseenter', function () { window.clearTimeout(closeTimer); });
      pop.addEventListener('mouseleave', function () { closeTimer = window.setTimeout(closePop, 300); });
      pop.querySelector('.wr-producer-pop-close').addEventListener('click', closePop);
    }
  }

  /* Persistent tasting memory shared by every page. */
  const PersistentTasting = (function () {
    const storageKey = 'we_tasting_selection';
    const stateKey = 'we_tasting_popup_collapsed';
    const clean = function (item) {
      if (!item) return null;
      const name = String(item.name || item).trim();
      if (!name) return null;
      const id = String(item.id || name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
      return { id: id, name: name, origin: String(item.origin || 'Wine Embassy selection') };
    };
    const read = function () {
      try {
        const stored = JSON.parse(window.localStorage.getItem(storageKey) || '[]');
        return Array.isArray(stored) ? stored.map(clean).filter(Boolean) : [];
      } catch (error) { return []; }
    };
    const write = function (items) {
      const unique = [];
      items.map(clean).filter(Boolean).forEach(function (item) {
        if (!unique.some(function (current) { return current.id === item.id; })) unique.push(item);
      });
      try { window.localStorage.setItem(storageKey, JSON.stringify(unique)); } catch (error) { /* local preview may block storage */ }
      window.dispatchEvent(new CustomEvent('we:tasting-updated', { detail: unique }));
      return unique;
    };
    const add = function (item) {
      const next = clean(item);
      if (!next) return read();
      const items = read();
      if (!items.some(function (current) { return current.id === next.id; })) items.push(next);
      try { window.localStorage.setItem(stateKey, 'false'); } catch (error) { /* ignore */ }
      return write(items);
    };
    const remove = function (id) { return write(read().filter(function (item) { return item.id !== id; })); };
    return { read: read, write: write, add: add, remove: remove, storageKey: storageKey, stateKey: stateKey };
  })();
  window.WETastingList = PersistentTasting;

  if (path !== 'portfolio.html') {
    const safeText = function (value) {
      return String(value || '').replace(/[&<>"']/g, function (char) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]; });
    };
    const memoryDrawer = document.createElement('aside');
    memoryDrawer.className = 'global-tasting-drawer';
    memoryDrawer.id = 'persistentTastingDrawer';
    memoryDrawer.setAttribute('aria-label', 'Danh sách chai đã chọn để tasting');
    memoryDrawer.innerHTML = '<div class="global-tasting-head"><strong>Tasting list <span>0</span></strong><button type="button" aria-label="Thu gọn">−</button></div><div class="global-tasting-body"></div>';
    document.body.appendChild(memoryDrawer);
    const memoryHeadButton = memoryDrawer.querySelector('.global-tasting-head button');
    const memoryCount = memoryDrawer.querySelector('.global-tasting-head span');
    const memoryBody = memoryDrawer.querySelector('.global-tasting-body');

    const setMemoryCollapsed = function (collapsed) {
      memoryDrawer.classList.toggle('collapsed', collapsed);
      memoryHeadButton.textContent = collapsed ? '+' : '−';
      memoryHeadButton.setAttribute('aria-label', collapsed ? 'Mở danh sách tasting' : 'Thu gọn danh sách tasting');
      try { window.localStorage.setItem(PersistentTasting.stateKey, String(collapsed)); } catch (error) { /* ignore */ }
    };
    const renderMemory = function () {
      const items = PersistentTasting.read();
      memoryCount.textContent = String(items.length);
      memoryDrawer.classList.toggle('visible', items.length > 0);
      document.body.classList.toggle('has-tasting-selection', items.length > 0);
      if (!items.length) { memoryBody.innerHTML = ''; return; }
      memoryBody.innerHTML = items.map(function (item, index) {
        return '<div class="global-tasting-item"><i class="' + (index % 2 ? 'gold' : '') + '"></i><span><b>' + safeText(item.name) + '</b><small>' + safeText(item.origin) + '</small></span><button type="button" data-remove="' + safeText(item.id) + '" aria-label="Xóa ' + safeText(item.name) + '">×</button></div>';
      }).join('') + '<a class="global-tasting-submit" href="services.html#consultation-form">Đặt lịch tasting <span>→</span></a><button class="global-tasting-continue" type="button">Continue browsing</button>';
      memoryBody.querySelectorAll('[data-remove]').forEach(function (button) {
        button.addEventListener('click', function () { PersistentTasting.remove(button.dataset.remove); });
      });
      memoryBody.querySelector('.global-tasting-continue').addEventListener('click', function () { setMemoryCollapsed(true); });
    };
    memoryHeadButton.addEventListener('click', function () { setMemoryCollapsed(!memoryDrawer.classList.contains('collapsed')); });
    window.addEventListener('we:tasting-updated', function () { setMemoryCollapsed(false); renderMemory(); });
    window.addEventListener('storage', function (event) { if (event.key === PersistentTasting.storageKey) renderMemory(); });
    let rememberedCollapsed = false;
    try { rememberedCollapsed = window.localStorage.getItem(PersistentTasting.stateKey) === 'true'; } catch (error) { /* ignore */ }
    setMemoryCollapsed(rememberedCollapsed);
    renderMemory();
  }

  if (isHome) {
    const filterToggle = document.querySelector('.search-filter-toggle');
    const filterPanel = document.querySelector('.filter-panel');
    if (filterToggle && filterPanel) {
      filterToggle.setAttribute('aria-expanded', 'true');
      filterToggle.addEventListener('click', function () {
        const hidden = filterPanel.hidden;
        filterPanel.hidden = !hidden;
        filterToggle.setAttribute('aria-expanded', String(hidden));
      });
    }

    document.querySelectorAll('.port-chips .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        document.querySelectorAll('.port-chips .chip').forEach(function (item) { item.classList.remove('active'); });
        chip.classList.add('active');
        if (!/^tất cả$/i.test(chip.textContent.trim())) siteToast('Đã chọn: ' + chip.textContent.trim());
      });
    });

    document.querySelectorAll('.filter-xemthem').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        siteToast('Danh sách đầy đủ sẽ hiển thị trong Portfolio Explorer.');
      });
    });

    const searchButton = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    if (searchButton && searchInput) {
      const runSearch = function () {
        const query = searchInput.value.trim();
        if (!query) {
          siteToast('Nhập tên chai, giống nho, nhà vang hoặc vùng trồng.');
          return;
        }
        window.location.href = 'portfolio.html?q=' + encodeURIComponent(query);
      };
      searchButton.addEventListener('click', runSearch);
      searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') runSearch();
      });
    }

    document.querySelectorAll('.wine-cta-main').forEach(function (button) {
      button.addEventListener('click', function () {
        const card = button.closest('.wine-card');
        const name = card && card.querySelector('.wine-name');
        const origin = card && card.querySelector('.wine-origin');
        const wineName = name ? name.textContent.trim().replace(/\s+/g, ' ') : 'Wine selection';
        PersistentTasting.add({ name: wineName, origin: origin ? origin.textContent.trim() : 'Wine Embassy selection' });
        button.textContent = '✓ Đã chọn tasting';
        siteToast('Đã lưu ' + wineName + ' vào Tasting list.');
      });
    });

    document.querySelectorAll('.persona-cta-main').forEach(function (button) {
      button.addEventListener('click', function () {
        window.location.href = 'services.html#consultation-form';
      });
    });

    const newsletter = document.querySelector('.foot-newsletter');
    if (newsletter) {
      const email = newsletter.querySelector('input[type="email"]');
      const submit = newsletter.querySelector('button');
      if (email && submit) {
        submit.addEventListener('click', function () {
          if (!email.value.trim() || !email.checkValidity()) {
            siteToast('Vui lòng nhập email công việc hợp lệ.');
            email.focus();
            return;
          }
          siteToast('Đăng ký thành công — hẹn gặp bạn trong bản tin tiếp theo.');
          email.value = '';
        });
      }
    }
  }

  if (path === 'portfolio.html') {
    const normalizeText = function (value) {
      return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd');
    };
    const escapeHtml = function (value) {
      return String(value || '').replace(/[&<>"']/g, function (char) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char];
      });
    };

    const filterData = [
      { group: 'type', title: 'Loại rượu', hint: 'Chọn một hoặc nhiều loại', options: ['Vang đỏ', 'Vang trắng', 'Vang hồng', 'Vang sủi', 'Champagne', 'Vang ngọt / tráng miệng', 'Vang cường hóa'] },
      { group: 'country', title: 'Quốc gia', hint: 'Xuất xứ sản phẩm', searchable: true, options: ['Pháp', 'Ý', 'Tây Ban Nha', 'Bồ Đào Nha', 'Chile', 'Argentina', 'New Zealand', 'Áo', 'Hungary', 'Đức', 'Úc', 'Nam Phi'] },
      { group: 'region', title: 'Vùng trồng / Appellation', hint: 'Region, appellation hoặc sub-region', searchable: true, collapsed: true, options: ['Bordeaux', 'Bourgogne', 'Champagne', 'Rhône', 'Languedoc', 'Puglia', 'Veneto', 'Piemonte', 'Rioja', 'Navarra', 'Tokaj', 'Marlborough'] },
      { group: 'grape', title: 'Giống nho', hint: 'Tìm theo varietal hoặc blend', searchable: true, collapsed: true, options: ['Primitivo', 'Negroamaro', 'Susumaniello', 'Chardonnay', 'Sauvignon Blanc', 'Pinot Grigio', 'Pinot Noir', 'Merlot', 'Cabernet Sauvignon', 'Tempranillo', 'Syrah', 'Furmint', 'Arinto', 'Aglianico'] },
      { group: 'winery', title: 'Nhà sản xuất / Winery', hint: 'Nhà vang và thương hiệu', searchable: true, collapsed: true, options: ['Gosset', 'Varvaglione 1921', 'Les Jamelles', 'Enzo Bartoli', 'Grand Tokaj', 'Luis Cañas', 'Pago de Cirsus', 'Casa Silva', 'Botter', 'Thistledown'] },
      { group: 'business', title: 'Mục đích sử dụng B2B', hint: 'Lọc theo bối cảnh kinh doanh', collapsed: true, options: ['By-the-glass', 'Food pairing', 'Fine dining', 'Casual dining', 'Hotel minibar', 'Banquet / Wedding', 'Corporate gift', 'Shop shelf', 'Wine tasting', 'Event volume', 'Limited allocation'] },
      { group: 'segment', title: 'Phân khúc sản phẩm', hint: 'Không hiển thị giá công khai', segment: true, collapsed: true, options: ['Entry', 'Accessible Premium', 'Premium', 'Fine Wine', 'Fine & Rare'] },
      { group: 'cert', title: 'Chứng nhận / Điểm số', hint: 'Certification, awards và critics', collapsed: true, options: ['Organic', 'Biodynamic', 'Vegan', 'Sustainable', 'Gold Medal', '90+ Points', 'Old Vines', 'Single Vineyard', 'Limited Vintage'] }
    ];

    const optionMarkup = function (label, segment) {
      const safe = escapeHtml(label);
      if (segment) return '<label class="advanced-segment"><input type="checkbox" data-label="' + safe + '"><span>' + safe + '</span></label>';
      return '<label class="advanced-check"><input type="checkbox" data-label="' + safe + '"><span>' + safe + '</span></label>';
    };
    const sectionMarkup = function (section) {
      const search = section.searchable ? '<label class="advanced-option-search"><span>⌕</span><input type="search" placeholder="Tìm trong danh sách..."></label>' : '';
      return '<section class="advanced-filter-section' + (section.collapsed ? ' collapsed' : '') + '" data-filter-group="' + section.group + '">' +
        '<button class="advanced-filter-heading" type="button"><span><b>' + section.title + '</b><small>' + section.hint + '</small></span><i>⌄</i></button>' +
        '<div class="advanced-filter-content">' + search + '<div class="' + (section.segment ? 'advanced-segments' : 'advanced-options') + '">' + section.options.map(function (item) { return optionMarkup(item, section.segment); }).join('') + '</div></div>' +
      '</section>';
    };

    const overlay = document.createElement('div');
    overlay.className = 'advanced-filter-overlay';
    overlay.id = 'filterOverlay';
    const drawer = document.createElement('aside');
    drawer.className = 'advanced-filter-drawer';
    drawer.id = 'filterDrawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-label', 'Bộ lọc nâng cao');
    drawer.innerHTML = '<div class="advanced-drawer-header"><div><span>Wine Portfolio</span><h2>Lọc nâng cao</h2><p>Thu hẹp danh mục theo thông tin rượu và nhu cầu kinh doanh. Bộ lọc không hiển thị giá chai công khai.</p></div><button id="closeFilter" type="button" aria-label="Đóng">×</button></div>' +
      '<div class="advanced-drawer-body">' + filterData.map(sectionMarkup).join('') + '</div>' +
      '<div class="advanced-drawer-footer"><button id="clearFilters" type="button">Xóa bộ lọc</button><button id="applyFilters" type="button">Áp dụng bộ lọc</button></div>';
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    const openFilter = document.getElementById('openFilter');
    const closeFilter = document.getElementById('closeFilter');
    const clearFilters = document.getElementById('clearFilters');
    const applyFilters = document.getElementById('applyFilters');
    const filterCount = document.getElementById('filterCount');
    const allChecks = Array.from(drawer.querySelectorAll('input[type="checkbox"]'));
    const wineCards = Array.from(document.querySelectorAll('.wine-grid .wine-card'));
    const searchInput = document.querySelector('.listing .search-input');
    const searchButton = document.querySelector('.listing .search-btn');
    const toolbar = document.querySelector('.listing-toolbar');
    const activeSummary = document.createElement('div');
    activeSummary.className = 'advanced-active-summary';
    activeSummary.id = 'activeSummary';
    if (toolbar) toolbar.parentNode.insertBefore(activeSummary, toolbar);

    const keywordMap = {
      'phap': ['france'], 'y': ['italy'], 'tay ban nha': ['spain'], 'bo dao nha': ['portugal'], 'ao': ['austria'], 'duc': ['germany'], 'uc': ['australia'], 'nam phi': ['south africa'],
      'vang trang': ['white-wine'], 'vang hong': ['rose-wine'], 'vang sui': ['sparkling-wine'], 'champagne': ['champagne', 'sparkling-wine'], 'vang do': ['red-wine'],
      'banquet / wedding': ['banquet', 'event'], 'gold medal': ['gold'], '90+ points': ['badge-90', '92pt', '94pt', '95', '96'], 'limited vintage': ['limited']
    };
    const keywordsFor = function (label) {
      const key = normalizeText(label);
      return (keywordMap[key] || [key]).map(normalizeText);
    };
    const cardHaystack = function (card) {
      const visual = card.querySelector('.wine-img');
      let type = 'red-wine';
      if (visual && visual.classList.contains('white-wine')) type = 'white-wine';
      if (visual && visual.classList.contains('rose-wine')) type = 'rose-wine';
      if (visual && (visual.classList.contains('sparkling-wine') || visual.classList.contains('champagne-wine'))) type = 'sparkling-wine';
      return normalizeText(card.textContent + ' ' + card.className + ' ' + (visual ? visual.className : '') + ' ' + type);
    };
    const selectedByGroup = function () {
      const groups = {};
      allChecks.filter(function (check) { return check.checked; }).forEach(function (check) {
        const group = check.closest('[data-filter-group]').dataset.filterGroup;
        if (!groups[group]) groups[group] = [];
        groups[group].push(check.dataset.label);
      });
      return groups;
    };
    const applyCatalog = function () {
      const groups = selectedByGroup();
      const query = normalizeText(searchInput ? searchInput.value.trim() : '');
      let shown = 0;
      wineCards.forEach(function (card) {
        const haystack = cardHaystack(card);
        const matchesText = !query || haystack.includes(query);
        const matchesFilters = Object.keys(groups).every(function (group) {
          return groups[group].some(function (label) { return keywordsFor(label).some(function (term) { return haystack.includes(term); }); });
        });
        const visible = matchesText && matchesFilters;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      const countNode = document.querySelector('.listing-count b');
      if (countNode) countNode.textContent = String(shown);
      return shown;
    };
    const setDrawer = function (open) {
      drawer.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openFilter) openFilter.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('filter-open', open);
    };
    const updateFilterUi = function () {
      const selected = allChecks.filter(function (check) { return check.checked; });
      if (filterCount) {
        filterCount.textContent = String(selected.length);
        filterCount.classList.toggle('show', selected.length > 0);
      }
      if (openFilter) openFilter.classList.toggle('active', selected.length > 0);
      applyFilters.textContent = selected.length ? 'Áp dụng ' + selected.length + ' bộ lọc' : 'Áp dụng bộ lọc';
      activeSummary.innerHTML = selected.map(function (check) { return '<span>' + escapeHtml(check.dataset.label) + '</span>'; }).join('');
      activeSummary.classList.toggle('show', selected.length > 0);
    };
    if (openFilter) openFilter.addEventListener('click', function () { setDrawer(true); });
    closeFilter.addEventListener('click', function () { setDrawer(false); });
    overlay.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setDrawer(false); });
    drawer.querySelectorAll('.advanced-filter-heading').forEach(function (heading) {
      heading.addEventListener('click', function () { heading.closest('.advanced-filter-section').classList.toggle('collapsed'); });
    });
    drawer.querySelectorAll('.advanced-option-search input').forEach(function (input) {
      input.addEventListener('input', function () {
        const query = normalizeText(input.value);
        input.closest('.advanced-filter-content').querySelectorAll('.advanced-check').forEach(function (option) {
          option.hidden = !normalizeText(option.textContent).includes(query);
        });
      });
    });
    allChecks.forEach(function (check) { check.addEventListener('change', updateFilterUi); });
    clearFilters.addEventListener('click', function () {
      allChecks.forEach(function (check) { check.checked = false; });
      drawer.querySelectorAll('.advanced-option-search input').forEach(function (input) { input.value = ''; input.dispatchEvent(new Event('input')); });
      updateFilterUi();
      applyCatalog();
    });
    applyFilters.addEventListener('click', function () {
      const shown = applyCatalog();
      updateFilterUi();
      setDrawer(false);
      siteToast('Đã áp dụng bộ lọc · ' + shown + ' SKU phù hợp');
    });
    if (searchInput) searchInput.addEventListener('input', applyCatalog);
    if (searchButton) searchButton.addEventListener('click', applyCatalog);

    const query = new URLSearchParams(window.location.search).get('q');
    if (query && searchInput) {
      searchInput.value = query;
      applyCatalog();
    }
    updateFilterUi();

    const tastingDrawer = document.getElementById('rfqDrawer');
    const tastingToggle = document.getElementById('rfqToggle');
    const tastingBody = tastingDrawer && tastingDrawer.querySelector('.rfq-body');
    const tastingCount = document.getElementById('rfqCount');
    const cardInfo = function (card) {
      const name = card.querySelector('.wine-name');
      const origin = card.querySelector('.wine-origin');
      const cleanName = name ? name.textContent.trim().replace(/\s+/g, ' ') : 'Wine selection';
      return { id: normalizeText(cleanName).replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), name: cleanName, origin: origin ? origin.textContent.trim() : 'Wine Embassy selection' };
    };
    let tastingSelection = [];
    try { tastingSelection = JSON.parse(window.localStorage.getItem('we_tasting_selection') || '[]'); } catch (error) { tastingSelection = []; }
    if (!Array.isArray(tastingSelection) || !tastingSelection.length) {
      tastingSelection = Array.from(document.querySelectorAll('.wine-card .wine-cta-alt.added')).map(function (button) { return cardInfo(button.closest('.wine-card')); });
    }
    const saveTasting = function () {
      try { window.localStorage.setItem('we_tasting_selection', JSON.stringify(tastingSelection)); } catch (error) { /* storage can be unavailable in previews */ }
    };
    const syncTastingButtons = function () {
      document.querySelectorAll('.wine-card .wine-cta-alt').forEach(function (button) {
        const info = cardInfo(button.closest('.wine-card'));
        const selected = tastingSelection.some(function (item) { return item.id === info.id; });
        button.classList.toggle('added', selected);
        button.textContent = selected ? '✓' : '+';
        button.title = selected ? 'Đã thêm vào tasting list' : 'Thêm vào tasting list';
      });
    };
    const renderTasting = function () {
      if (!tastingBody) return;
      const items = tastingSelection.length ? tastingSelection.map(function (item, index) {
        return '<div class="rfq-item"><div class="rfq-item-img' + (index % 2 ? ' white' : '') + '"></div><div><div class="rfq-item-name">' + escapeHtml(item.name) + '</div><div class="rfq-item-meta">' + escapeHtml(item.origin) + '</div></div><button class="rfq-item-remove" type="button" data-id="' + escapeHtml(item.id) + '" title="Xóa">×</button></div>';
      }).join('') : '<div class="rfq-empty">Chọn các chai bạn muốn tasting.<br>Wine Embassy sẽ chuẩn bị một lịch thử riêng.</div>';
      tastingBody.innerHTML = items + '<button class="rfq-cta" type="button">Đặt lịch tasting <span>→</span></button><button class="rfq-secondary" type="button">Continue browsing</button>';
      if (tastingCount) tastingCount.textContent = String(tastingSelection.length);
      tastingBody.querySelectorAll('.rfq-item-remove').forEach(function (button) {
        button.addEventListener('click', function () {
          tastingSelection = tastingSelection.filter(function (item) { return item.id !== button.dataset.id; });
          saveTasting(); syncTastingButtons(); renderTasting();
        });
      });
      tastingBody.querySelector('.rfq-cta').addEventListener('click', function () {
        if (!tastingSelection.length) { siteToast('Hãy chọn ít nhất một chai để đặt lịch tasting.'); return; }
        saveTasting();
        window.location.href = 'services.html#consultation-form';
      });
      tastingBody.querySelector('.rfq-secondary').addEventListener('click', function () {
        tastingDrawer.classList.add('collapsed');
        if (tastingToggle) tastingToggle.textContent = '+';
        try { window.localStorage.setItem(PersistentTasting.stateKey, 'true'); } catch (error) { /* ignore */ }
      });
    };
    if (tastingToggle) tastingToggle.addEventListener('click', function () {
      tastingDrawer.classList.toggle('collapsed');
      tastingToggle.textContent = tastingDrawer.classList.contains('collapsed') ? '+' : '−';
    });
    document.querySelectorAll('.wine-card .wine-cta-alt').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        const info = cardInfo(button.closest('.wine-card'));
        const exists = tastingSelection.some(function (item) { return item.id === info.id; });
        tastingSelection = exists ? tastingSelection.filter(function (item) { return item.id !== info.id; }) : tastingSelection.concat(info);
        saveTasting(); syncTastingButtons(); renderTasting();
      tastingDrawer.classList.remove('collapsed');
      tastingToggle.textContent = '−';
      try { window.localStorage.setItem(PersistentTasting.stateKey, 'false'); } catch (error) { /* ignore */ }
      });
    });
    document.querySelectorAll('.wine-card .wine-cta-main').forEach(function (button) {
      button.addEventListener('click', function () { document.getElementById('detail').scrollIntoView({ behavior: 'smooth' }); });
    });
    const detailAdd = document.querySelector('.tasting-detail-add');
    if (detailAdd && wineCards[0]) detailAdd.addEventListener('click', function () {
      const info = cardInfo(wineCards[0]);
      if (!tastingSelection.some(function (item) { return item.id === info.id; })) tastingSelection.push(info);
      saveTasting(); syncTastingButtons(); renderTasting();
      tastingDrawer.classList.remove('collapsed'); tastingToggle.textContent = '−';
    });
    saveTasting();
    syncTastingButtons();
    renderTasting();
  }

  if (path === 'services.html') {
    try {
      const tasting = JSON.parse(window.localStorage.getItem('we_tasting_selection') || '[]');
      const note = document.querySelector('#consultation-form textarea');
      if (note && Array.isArray(tasting) && tasting.length) note.value = 'Tôi muốn đặt lịch tasting cho: ' + tasting.map(function (item) { return item.name; }).join(', ') + '.';
    } catch (error) { /* ignore unavailable storage */ }
  }
})();

/* ==================================================================
   ==========  WE v6 · SHARED WINE INDEX + HEADER INTERACTIONS  =====
   ================================================================== */
(function () {
  'use strict';

  /* ---------- shared SKU index (search + detail page) ---------- */
  var WINES = [
    {sku:'papale-linea-oro', name:'Papale Linea Oro', disp:'Papale <em>Linea Oro</em>', origin:'Italy · Puglia · DOP', sub:'Primitivo di Manduria · Varvaglione 1921', grape:'Primitivo', country:'Italy', region:'Puglia', type:'red', score:92, tier:'Premium'},
    {sku:'papale-linea-argento', name:'Papale Linea Argento', disp:'Papale <em>Linea Argento</em>', origin:'Italy · Puglia · DOP', sub:'Reserve · 2018 vintage', grape:'Primitivo', country:'Italy', region:'Puglia', type:'red', score:94, tier:'Fine wine'},
    {sku:'varvaglione-susumaniello', name:'Varvaglione Susumaniello', disp:'Varvaglione <em>Susumaniello</em>', origin:'Italy · Puglia · IGT', sub:'Varvaglione 1921 · 2022', grape:'Susumaniello', country:'Italy', region:'Puglia', type:'red', score:89, tier:'Accessible Premium'},
    {sku:'12-e-mezzo-primitivo', name:'12 e Mezzo Primitivo', disp:'12 e Mezzo <em>Primitivo</em>', origin:'Italy · Puglia · DOP', sub:'La Dolce Vita line · 2022', grape:'Primitivo', country:'Italy', region:'Puglia', type:'red', score:86, tier:'Entry'},
    {sku:'12-e-mezzo-malvasia', name:'12 e Mezzo Malvasia Nera', disp:'12 e Mezzo <em>Malvasia Nera</em>', origin:'Italy · Puglia · IGP', sub:'Organic · 2022', grape:'Malvasia Nera', country:'Italy', region:'Puglia', type:'red', score:87, tier:'Entry'},
    {sku:'primadonna-chardonnay', name:'Primadonna Chardonnay', disp:'Primadonna <em>Chardonnay</em>', origin:'Italy · Friuli · DOC', sub:'Varvaglione 1921 · 2022', grape:'Chardonnay', country:'Italy', region:'Friuli', type:'white', score:87, tier:'Accessible Premium'},
    {sku:'enzo-bartoli-barolo', name:'Enzo Bartoli Barolo', disp:'Enzo Bartoli <em>Barolo</em>', origin:'Italy · Piemonte · DOCG', sub:'Nebbiolo · 2017 · Old vines', grape:'Nebbiolo', country:'Italy', region:'Piedmont', type:'red', score:96, tier:'Fine wine'},
    {sku:'paralupi-appassimento', name:'Paralupi Appassimento', disp:'Paralupi <em>Appassimento</em>', origin:'Italy · Veneto · DOC', sub:'Pasqua · Old vines', grape:'Corvina blend', country:'Italy', region:'Veneto', type:'red', score:88, tier:'Accessible Premium'},
    {sku:'villa-sandi-prosecco', name:'Villa Sandi Prosecco DOC', disp:'Villa Sandi <em>Prosecco DOC</em>', origin:'Italy · Veneto · DOC', sub:'Glera · Brut NV', grape:'Glera', country:'Italy', region:'Veneto', type:'sparkling', score:86, tier:'Entry'},
    {sku:'villa-sandi-pinot-grigio', name:'Villa Sandi Pinot Grigio', disp:'Villa Sandi <em>Pinot Grigio</em>', origin:'Italy · Veneto · DOC', sub:'Pinot Grigio · 2023', grape:'Pinot Grigio', country:'Italy', region:'Veneto', type:'white', score:85, tier:'Entry'},
    {sku:'doppio-passo-primitivo', name:'Doppio Passo Primitivo', disp:'Doppio Passo <em>Primitivo</em>', origin:'Italy · Puglia · IGP', sub:'CVB · Salento', grape:'Primitivo', country:'Italy', region:'Puglia', type:'red', score:85, tier:'Entry'},
    {sku:'gosset-grande-reserve', name:'Gosset Grande Réserve', disp:'Gosset <em>Grande Réserve</em>', origin:'France · Champagne · AOC', sub:'Brut · NV · Aÿ', grape:'Chardonnay · Pinot Noir', country:'France', region:'Champagne', type:'sparkling', score:95, tier:'Fine wine'},
    {sku:'gosset-grand-rose', name:'Gosset Grand Rosé', disp:'Gosset <em>Grand Rosé</em>', origin:'France · Champagne · AOC', sub:'Rosé Brut · NV', grape:'Pinot Noir · Chardonnay', country:'France', region:'Champagne', type:'sparkling', score:94, tier:'Fine wine'},
    {sku:'gosset-celebris', name:'Gosset Celebris Extra Brut', disp:'Gosset <em>Celebris</em>', origin:'France · Champagne · Aÿ', sub:'Vintage 2012', grape:'Chardonnay · Pinot Noir', country:'France', region:'Champagne', type:'sparkling', score:96, tier:'Fine wine'},
    {sku:'whispering-angel', name:'Whispering Angel', disp:'Whispering <em>Angel</em>', origin:'France · Provence · AOP', sub:"Caves d'Esclans · 2023 rosé", grape:'Grenache blend', country:'France', region:'Provence', type:'rose', score:91, tier:'Accessible Premium'},
    {sku:'les-jamelles-pinot-noir', name:'Les Jamelles Pinot Noir', disp:'Les Jamelles <em>Pinot Noir</em>', origin:'France · Languedoc · IGP', sub:'Les Classiques · 2022', grape:'Pinot Noir', country:'France', region:'Languedoc-Roussillon', type:'red', score:94, tier:'Accessible Premium'},
    {sku:'lagrugere-lessentiel', name:"Lagrugère L'Essentiel", disp:'Lagrugère <em>L’Essentiel</em>', origin:'France · Bordeaux · AOC', sub:'Organic · 2021', grape:'Merlot · Cabernet', country:'France', region:'Bordeaux', type:'red', score:90, tier:'Premium'},
    {sku:'domaine-peres-cdp', name:'Domaine Pères Châteauneuf-du-Pape', disp:'Domaine Pères <em>Châteauneuf-du-Pape</em>', origin:'France · Rhône · AOC', sub:'Le Calice de Saint Pierre', grape:'Grenache blend', country:'France', region:'Rhône Valley', type:'red', score:95, tier:'Fine wine'},
    {sku:'luis-canas-reserva', name:'Luis Cañas Reserva', disp:'Luis Cañas <em>Reserva</em>', origin:'Spain · Rioja · DOCa', sub:'Bodegas Luis Cañas · 2018', grape:'Tempranillo', country:'Spain', region:'Rioja', type:'red', score:94, tier:'Premium'},
    {sku:'cloudy-bay-sauvignon', name:'Cloudy Bay Sauvignon Blanc', disp:'Cloudy Bay <em>Sauvignon Blanc</em>', origin:'New Zealand · Marlborough', sub:'Cloudy Bay · 2023 vintage', grape:'Sauvignon Blanc', country:'New Zealand', region:'Marlborough', type:'white', score:89, tier:'Premium'},
    {sku:'grand-tokaj-5p', name:'Grand Tokaj 5 Puttonyos', disp:'Grand Tokaj <em>5 Puttonyos</em>', origin:'Hungary · Tokaj', sub:'Furmint · Aszú 2017', grape:'Furmint', country:'Hungary', region:'Tokaj', type:'sweet', score:93, tier:'Fine wine'},
    {sku:'catena-malbec', name:'Catena Malbec', disp:'Catena <em>Malbec</em>', origin:'Argentina · Mendoza', sub:'High altitude · 2021', grape:'Malbec', country:'Argentina', region:'Mendoza', type:'red', score:91, tier:'Premium'},
    {sku:'los-lingues-carmenere', name:'Los Lingues Carménère', disp:'Los Lingues <em>Carménère</em>', origin:'Chile · Colchagua Valley', sub:'Single vineyard · 2021', grape:'Carménère', country:'Chile', region:'Colchagua Valley', type:'red', score:90, tier:'Accessible Premium'},
    {sku:'mosel-riesling-kabinett', name:'Mosel Riesling Kabinett', disp:'Mosel <em>Riesling Kabinett</em>', origin:'Germany · Mosel', sub:'Slate soil · 2022', grape:'Riesling', country:'Germany', region:'Mosel', type:'white', score:92, tier:'Premium'}
  ];
  window.WE_WINES = WINES;

  var norm = function (s) {
    return (s || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  };
  var esc = function (s) { return (s || '').replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  /* ---------- 1. MEGA MENU (hover on desktop, click on touch) ---------- */
  var wrap = document.getElementById('megaWrap');
  var panel = document.getElementById('megaWines');
  if (wrap && panel) {
    wrap.appendChild(panel);
    var trigger = wrap.querySelector('.nav-mega-trigger');
    var closeT = null;
    var open = function () {
      clearTimeout(closeT);
      wrap.classList.add('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    };
    var close = function () {
      closeT = setTimeout(function () {
        wrap.classList.remove('open');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }, 140);
    };
    wrap.addEventListener('mouseenter', open);
    wrap.addEventListener('mouseleave', close);
    panel.addEventListener('mouseenter', open);
    panel.addEventListener('mouseleave', close);
    if (trigger) {
      trigger.addEventListener('focus', open);
      trigger.addEventListener('click', function (e) {
        if (window.matchMedia('(hover: none)').matches) { e.preventDefault(); wrap.classList.toggle('open'); }
      });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') wrap.classList.remove('open'); });
  }

  /* ---------- 2. COPY-PHONE BUTTON ---------- */
  document.querySelectorAll('.nav-phone-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy') || '';
      var done = function () {
        btn.classList.add('done');
        if (window.siteToast) window.siteToast('Đã copy số ' + val);
        setTimeout(function () { btn.classList.remove('done'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done).catch(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = val; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta); done();
      }
    });
  });

  /* ---------- 3. SKU SEARCH OVERLAY ---------- */
  var searchBtn = document.getElementById('navSearchBtn');
  if (searchBtn) {
    var ov = document.createElement('div');
    ov.className = 'site-search';
    ov.innerHTML =
      '<div class="ss-panel" role="dialog" aria-label="Tìm kiếm SKU">' +
        '<div class="ss-bar">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>' +
          '<input type="text" id="ssInput" placeholder="Tìm theo tên chai, giống nho, nhà vang, vùng trồng hoặc mã SKU…" autocomplete="off">' +
          '<button type="button" class="ss-close" id="ssClose">ESC</button>' +
        '</div>' +
        '<div class="ss-results" id="ssResults"></div>' +
        '<div class="ss-foot"><span>' + WINES.length + ' SKU tiêu biểu · 243 SKU trong danh mục đầy đủ</span><a href="portfolio.html#all-wines">Xem toàn bộ Our Wines →</a></div>' +
      '</div>';
    document.body.appendChild(ov);

    var input = ov.querySelector('#ssInput');
    var results = ov.querySelector('#ssResults');
    var typeCls = {white:'w', sparkling:'s', rose:'r', sweet:'w'};

    var render = function (list, q) {
      if (!q) {
        results.innerHTML = '<div class="ss-hint">Gõ tên chai, giống nho, vùng hoặc quốc gia để tìm SKU.</div>';
        return;
      }
      if (!list.length) {
        results.innerHTML = '<div class="ss-empty">Không tìm thấy SKU khớp “' + esc(q) + '”.<br>Thử tìm theo giống nho hoặc quốc gia.</div>';
        return;
      }
      results.innerHTML = list.slice(0, 12).map(function (w) {
        return '<a class="ss-row" href="wine.html?sku=' + w.sku + '">' +
          '<span class="ss-chip ' + (typeCls[w.type] || '') + '"></span>' +
          '<span><h5>' + w.disp + '</h5><p>' + esc(w.origin) + ' · ' + esc(w.grape) + '</p></span>' +
          '<span class="ss-score">' + w.score + 'pt</span></a>';
      }).join('');
    };

    var search = function () {
      var q = input.value.trim();
      var nq = norm(q);
      var list = !nq ? [] : WINES.filter(function (w) {
        return norm(w.name + ' ' + w.origin + ' ' + w.sub + ' ' + w.grape + ' ' + w.country + ' ' + w.region + ' ' + w.sku + ' ' + w.tier).indexOf(nq) > -1;
      });
      render(list, q);
    };

    var openSearch = function () {
      ov.classList.add('open');
      document.body.style.overflow = 'hidden';
      render([], '');
      setTimeout(function () { input.focus(); }, 60);
    };
    var closeSearch = function () {
      ov.classList.remove('open');
      document.body.style.overflow = '';
      input.value = '';
    };

    searchBtn.addEventListener('click', openSearch);
    ov.querySelector('#ssClose').addEventListener('click', closeSearch);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeSearch(); });
    input.addEventListener('input', search);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov.classList.contains('open')) closeSearch();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    });
  }
})();

/* ==========  WE v6 · WINERY + BUSINESS PARTNER WALLS  ========== */
(function () {
  'use strict';
  var WINERIES = [
    ['Varvaglione 1921', 'Italy · Puglia', 'từ 1921'],
    ['Gosset', 'France · Champagne', 'từ 1584'],
    ['Villa Sandi', 'Italy · Veneto', 'Prosecco DOC'],
    ['Pasqua', 'Italy · Veneto', 'Appassimento'],
    ['Enzo Bartoli', 'Italy · Piemonte', 'Barolo DOCG'],
    ['Bodegas Luis Cañas', 'Spain · Rioja', 'từ 1928'],
    ['Cloudy Bay', 'New Zealand · Marlborough', 'Sauvignon Blanc'],
    ['Caves d’Esclans', 'France · Provence', 'Whispering Angel'],
    ['Les Jamelles', 'France · Languedoc', 'Les Classiques'],
    ['Lagrugère', 'France · Bordeaux', 'Organic'],
    ['Domaine Pères', 'France · Rhône', 'Châteauneuf-du-Pape'],
    ['Grand Tokaj', 'Hungary · Tokaj', 'Aszú 5 Puttonyos'],
    ['Catena Zapata', 'Argentina · Mendoza', 'High altitude'],
    ['Los Lingues', 'Chile · Colchagua', 'Single vineyard'],
    ['CVB · Casa Vinicola', 'Italy · Puglia', 'Doppio Passo'],
    ['Mosel Estate', 'Germany · Mosel', 'Riesling'],
    ['Weingut Kremstal', 'Austria · Lower Austria', 'Grüner Veltliner'],
    ['+ 20 producer', 'đối tác dài hạn', 'châu Âu · Tân thế giới']
  ];
  var BIZ = [
    ['Sofitel', 'Hotels & Resorts'], ['Park Hyatt', 'Saigon'], ['Caravelle', 'Saigon'],
    ['InterContinental', 'Hotels & Resorts'], ['The Reverie', 'Saigon'], ['JW Marriott', 'Luxury Hotel'],
    ['Capella', 'Hanoi'], ['Pullman', 'Hotels & Resorts'], ['Sheraton', 'Saigon'],
    ['Hotel des Arts', 'MGallery'], ['New World', 'Saigon Hotel'], ['Pan Pacific', 'Hanoi'],
    ['Pizza 4P’s', 'Restaurant Group'], ['L’Usine', 'Hospitality Group'], ['Quince', 'Eatery'],
    ['Anan Saigon', 'Modern Vietnamese'], ['Nén Light', 'Storytelling Cuisine'], ['Å by TUNG', 'Fine Dining'],
    ['Esta', 'Modern Asian'], ['Akuna', 'Fine Dining'], ['Le Corto', 'Fine Dining'],
    ['The Deck', 'Saigon'], ['Mai House', 'Saigon Hotel'], ['+ 190', 'HORECA partners']
  ];
  function wall(id, rows, biz) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = rows.map(function (r) {
      return '<div class="ww-cell"><strong>' + r[0] + '</strong><span>' + r[1] + '</span>' +
        (r[2] ? '<i>' + r[2] + '</i>' : '') + '</div>';
    }).join('');
    if (biz) el.classList.add('ww-biz');
  }
  wall('wineryWall', WINERIES, false);
  wall('bizWall', BIZ, true);
})();

/* ==========  WE v6 · mobile menu ↔ body state  ========== */
(function () {
  'use strict';
  var menu = document.getElementById('mobileMenu');
  if (!menu || !window.MutationObserver) return;
  var sync = function () {
    var open = menu.classList.contains('open');
    document.body.classList.toggle('menu-open', open);
    var burger = document.getElementById('navBurger');
    if (burger) { burger.setAttribute('aria-expanded', String(open)); burger.textContent = open ? '×' : '☰'; }
  };
  new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['class'] });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('open'); });
  });
  sync();
})();


/* ==========  WE v7 · HEADER PHONE POPUP  ========== */
(function () {
  'use strict';
  var wrap = document.querySelector('.nav-phone-wrap');
  var btn = document.getElementById('navPhoneBtn');
  if (!wrap || !btn) return;
  var close = function () { wrap.classList.remove('open'); btn.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = wrap.classList.toggle('open');
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  wrap.querySelectorAll('[data-copy]').forEach(function (c) {
    c.addEventListener('click', function (e) {
      e.stopPropagation();
      var val = c.getAttribute('data-copy') || '';
      var done = function () {
        c.classList.add('done');
        var label = c.querySelector('span');
        var old = label ? label.textContent : '';
        if (label) label.textContent = 'Đã copy';
        if (window.siteToast) window.siteToast('Đã copy số ' + val);
        setTimeout(function () { c.classList.remove('done'); if (label) label.textContent = old; }, 1700);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(done).catch(done);
      else {
        var ta = document.createElement('textarea');
        ta.value = val; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta); done();
      }
    });
  });
})();

/* ==========  WE v7 · tasting drawer thu gọn mặc định trên mobile  ========== */
(function () {
  'use strict';
  if (!window.matchMedia || !window.matchMedia('(max-width: 760px)').matches) return;
  var collapse = function () {
    ['rfqDrawer', 'persistentTastingDrawer'].forEach(function (id) {
      var d = document.getElementById(id);
      if (!d || d.classList.contains('collapsed')) return;
      d.classList.add('collapsed');
      var t = d.querySelector('.rfq-toggle, .global-tasting-head button');
      if (t) t.textContent = '+';
    });
  };
  collapse();
  setTimeout(collapse, 350);
  setTimeout(collapse, 1200);
})();
