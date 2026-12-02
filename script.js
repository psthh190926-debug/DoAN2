(function ($) {
  'use strict';

  /* ========== DỮ LIỆU SẢN PHẨM ========== */
  var CATS = ['Tất cả', 'Cá đàn nhỏ', 'Betta', 'Vàng & koi', 'Cá bể lớn'];

  var PRODUCTS = [
    { id: 'neon', name: 'Cá neon (đàn 10 con)', latin: 'Paracheirodon innesi', cat: 'Cá đàn nhỏ', price: 60000,
      size: '3 cm', temp: '22–27°C', food: 'Cám nhỏ, artemia', temper: 'Hiền, nuôi đàn từ 8 con trở lên',
      desc: 'Vệt xanh điện sáng dọc thân, bụng đỏ. Hợp bể thủy sinh, lên màu đẹp khi nuôi đàn.',
      look: { body: '#3A6FD8', fin: '#B8C4D8', accent: '#59D2FF', accent2: '#E0443A', pattern: 'neon', rx: 50, ry: 16, tl: 26, th: 18, df: 10 } },
    { id: 'guppy', name: 'Cá bảy màu fancy (đôi)', latin: 'Poecilia reticulata', cat: 'Cá đàn nhỏ', price: 50000,
      size: '4–5 cm', temp: '22–28°C', food: 'Cám, trùn chỉ', temper: 'Hiền, đẻ con rất nhanh',
      desc: 'Đuôi xòe nhiều màu, mỗi con một hoa văn khác nhau. Dễ nuôi nhất cho người mới.',
      look: { body: '#F2A541', fin: '#E8433A', accent: '#1E4FD8', pattern: 'spots', rx: 48, ry: 18, tl: 46, th: 30, df: 14 } },
    { id: 'molly', name: 'Cá molly đen (đàn 5 con)', latin: 'Poecilia sphenops', cat: 'Cá đàn nhỏ', price: 45000,
      size: '5–6 cm', temp: '24–28°C', food: 'Cám, rau luộc, rong', temper: 'Hiền, ăn rêu tốt',
      desc: 'Thân đen nhánh, giúp dọn rêu trong bể. Thích nước hơi cứng, thay nước đều đặn.',
      look: { body: '#1B1F24', fin: '#3A4350', accent: '#6B7A8C', pattern: 'belly', rx: 52, ry: 24, tl: 30, th: 22, df: 14 } },

    { id: 'betta-halfmoon', name: 'Betta halfmoon xanh', latin: 'Betta splendens', cat: 'Betta', price: 120000,
      size: '5–6 cm', temp: '24–28°C', food: 'Trùn chỉ, artemia, cám nổi nhỏ', temper: 'Nuôi riêng, đực không ở chung đực',
      desc: 'Đuôi xòe nửa vòng tròn, xanh cobalt đậm. Nuôi bể nhỏ từ 10 lít, có nắp đậy vì cá hay nhảy.',
      look: { body: '#1E4FD8', fin: '#5B8DF5', accent: '#0B2A8A', pattern: 'stripes', rx: 42, ry: 20, tl: 62, th: 42, df: 22 } },
    { id: 'betta-crown', name: 'Betta đỏ crowntail', latin: 'Betta splendens', cat: 'Betta', price: 90000,
      size: '5 cm', temp: '24–28°C', food: 'Trùn chỉ, cám nổi nhỏ', temper: 'Nuôi riêng, tính hung với cá cùng loài',
      desc: 'Vây xẻ như răng lược, đỏ rực. Chọn bể có ít dòng chảy để vây không bị rách.',
      look: { body: '#C62B2B', fin: '#F04A4A', accent: '#7A1010', pattern: 'stripes', rx: 42, ry: 19, tl: 50, th: 38, df: 20 } },

    { id: 'ranchu', name: 'Cá vàng ranchu', latin: 'Carassius auratus', cat: 'Vàng & koi', price: 150000,
      size: '8–10 cm', temp: '18–26°C', food: 'Cám chìm cho cá vàng', temper: 'Hiền, bơi chậm, không nuôi chung cá nhanh',
      desc: 'Thân tròn, lưng cong không vây lưng, đầu có bướu. Cần bể từ 60 lít cho một con.',
      look: { body: '#F08A24', fin: '#F7B267', accent: '#FFD8A8', pattern: 'belly', rx: 50, ry: 36, tl: 30, th: 26, df: 6 } },
    { id: 'oranda', name: 'Cá vàng oranda đầu đỏ', latin: 'Carassius auratus', cat: 'Vàng & koi', price: 220000,
      size: '10–12 cm', temp: '18–26°C', food: 'Cám chìm, rau luộc', temper: 'Hiền, ăn nhiều, thải nhiều chất bẩn',
      desc: 'Thân trắng, mào đỏ như chiếc mũ trên đầu. Cần lọc mạnh vì cá thải nhiều.',
      look: { body: '#F6F1E7', fin: '#FBE8DC', accent: '#D8412F', pattern: 'patches', rx: 50, ry: 34, tl: 34, th: 28, df: 12 } },
    { id: 'koi-kohaku', name: 'Koi Kohaku', latin: 'Cyprinus rubrofuscus', cat: 'Vàng & koi', price: 350000,
      size: '15–20 cm', temp: '15–28°C', food: 'Cám koi nổi', temper: 'Hiền, sống lâu, lớn rất nhanh',
      desc: 'Nền trắng với mảng đỏ liền. Cần hồ ngoài trời hoặc bể từ 500 lít, nước sạch và lọc tốt.',
      look: { body: '#F7F3EA', fin: '#EFE6D6', accent: '#D8412F', pattern: 'patches', rx: 76, ry: 26, tl: 34, th: 24, df: 12 } },
    { id: 'koi-showa', name: 'Koi Showa', latin: 'Cyprinus rubrofuscus', cat: 'Vàng & koi', price: 420000,
      size: '15–20 cm', temp: '15–28°C', food: 'Cám koi nổi', temper: 'Hiền, sống lâu, lớn rất nhanh',
      desc: 'Nền đen với mảng đỏ và trắng. Màu sắc rõ nét hơn khi nuôi nước trong, ít ánh nắng gắt.',
      look: { body: '#14181C', fin: '#3A4350', accent: '#D8412F', accent2: '#F7F3EA', pattern: 'patches', rx: 76, ry: 26, tl: 34, th: 24, df: 12 } },

    { id: 'angel', name: 'Cá thần tiên', latin: 'Pterophyllum scalare', cat: 'Cá bể lớn', price: 95000,
      size: '10–15 cm', temp: '24–29°C', food: 'Cám, trùn chỉ, artemia', temper: 'Hơi nhút, ăn được cá bé như neon',
      desc: 'Thân dẹt, vây lưng và vây bụng dài như cánh. Chọn bể cao từ 45 cm để vây thoải mái.',
      look: { body: '#E9E5D8', fin: '#C9C3AE', accent: '#2B2F36', pattern: 'stripes', rx: 32, ry: 34, tl: 30, th: 26, df: 30 } },
    { id: 'discus', name: 'Cá dĩa đỏ', latin: 'Symphysodon aequifasciatus', cat: 'Cá bể lớn', price: 480000,
      size: '12–15 cm', temp: '28–31°C', food: 'Cám dĩa, tim bò xay', temper: 'Nhạy nước, cần thay nước thường xuyên',
      desc: 'Thân tròn như chiếc dĩa, vân sọc ngang. Phù hợp người đã có kinh nghiệm giữ nước sạch.',
      look: { body: '#E2603A', fin: '#F08A5B', accent: '#1E7A8C', pattern: 'stripes', rx: 48, ry: 46, tl: 18, th: 20, df: 10 } },
    { id: 'parrot', name: 'Cá hồng két', latin: 'Cichlasoma hybrid', cat: 'Cá bể lớn', price: 130000,
      size: '12–15 cm', temp: '25–30°C', food: 'Cám cá lớn, tôm khô', temper: 'Hiền, hay đào cát, nên nuôi 1–2 con',
      desc: 'Miệng nhỏ tròn như mỏ két, thân cam. Thích hợp bể trơn, ít đồ trang trí sắc nhọn.',
      look: { body: '#F0803C', fin: '#F4A261', accent: '#FFD3A0', pattern: 'belly', rx: 40, ry: 38, tl: 24, th: 24, df: 14 } },
    { id: 'flowerhorn', name: 'Cá la hán', latin: 'Flowerhorn cichlid', cat: 'Cá bể lớn', price: 650000,
      size: '20–30 cm', temp: '26–30°C', food: 'Cám la hán, tôm tép', temper: 'Hung dữ, bắt buộc nuôi riêng',
      desc: 'Trán gồ lớn, thân đốm đen đặc trưng. Nuôi một con trong bể từ 150 lít, có lọc mạnh.',
      look: { body: '#C93A2B', fin: '#E8805A', accent: '#1B1F24', pattern: 'spots', rx: 54, ry: 38, tl: 30, th: 28, df: 18 } },
    { id: 'arowana', name: 'Cá rồng kim long', latin: 'Scleropages formosus', cat: 'Cá bể lớn', price: 2800000,
      size: '30–40 cm', temp: '26–30°C', food: 'Cá nhỏ, tôm, dế', temper: 'Hung dữ, nhảy rất cao, cần nắp bể chắc',
      desc: 'Thân dài, vảy ánh vàng lớn. Cần bể dài từ 1,5 m trở lên và nước sạch, ổn định.',
      look: { body: '#E8B93C', fin: '#C98F1E', accent: '#FFF0B0', pattern: 'belly', rx: 86, ry: 22, tl: 28, th: 22, df: 12 } }
  ];

  var byId = {};
  $.each(PRODUCTS, function (_, p) { byId[p.id] = p; });

  /* ========== VẼ CÁ BẰNG SVG ========== */
  var uid = 0;
  function fishSVG(l) {
    uid++;
    var cx = 115, cy = 75, rx = l.rx, ry = l.ry, tl = l.tl, th = l.th;
    var x0 = cx - rx + 8;
    var df = l.df == null ? ry * 0.6 : l.df;
    var s = '<svg viewBox="0 0 240 150" aria-hidden="true" focusable="false">';
    s += '<defs><clipPath id="cp' + uid + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/></clipPath></defs>';
    // đuôi
    s += '<path d="M' + x0 + ' ' + cy + ' L' + (x0 - tl) + ' ' + (cy - th) + ' Q' + (x0 - tl * 0.55) + ' ' + cy + ' ' + (x0 - tl) + ' ' + (cy + th) + ' Z" fill="' + l.fin + '"/>';
    // vây lưng và vây bụng
    s += '<path d="M' + (cx - rx * 0.35) + ' ' + (cy - ry + 3) + ' Q' + (cx - rx * 0.05) + ' ' + (cy - ry - df * 1.4) + ' ' + (cx + rx * 0.35) + ' ' + (cy - ry + 4) + ' Z" fill="' + l.fin + '"/>';
    s += '<path d="M' + (cx - rx * 0.15) + ' ' + (cy + ry - 3) + ' Q' + (cx + rx * 0.1) + ' ' + (cy + ry + df * 1.2) + ' ' + (cx + rx * 0.4) + ' ' + (cy + ry - 4) + ' Z" fill="' + l.fin + '"/>';
    // thân
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + l.body + '"/>';
    // hoa văn
    s += '<g clip-path="url(#cp' + uid + ')">';
    if (l.pattern === 'stripes') {
      [-0.15, 0.15, 0.45].forEach(function (a) {
        s += '<rect x="' + (cx + rx * a - 4) + '" y="' + (cy - ry) + '" width="8" height="' + (ry * 2) + '" fill="' + l.accent + '" opacity=".75"/>';
      });
    } else if (l.pattern === 'spots') {
      [[-0.35, -0.3, 0.3], [0.05, 0.3, 0.34], [0.4, -0.25, 0.25], [-0.05, -0.2, 0.2]].forEach(function (p) {
        s += '<circle cx="' + (cx + rx * p[0]) + '" cy="' + (cy + ry * p[1]) + '" r="' + (ry * p[2]) + '" fill="' + l.accent + '" opacity=".85"/>';
      });
    } else if (l.pattern === 'neon') {
      s += '<rect x="' + (cx - rx) + '" y="' + (cy + 2) + '" width="' + (rx * 2) + '" height="' + ry + '" fill="' + l.accent2 + '"/>';
      s += '<rect x="' + (cx - rx * 0.7) + '" y="' + (cy - 5) + '" width="' + (rx * 1.7) + '" height="5" fill="' + l.accent + '"/>';
    } else if (l.pattern === 'patches') {
      var c2 = l.accent2 || l.accent;
      s += '<ellipse cx="' + (cx - rx * 0.3) + '" cy="' + (cy - ry * 0.25) + '" rx="' + (rx * 0.26) + '" ry="' + (ry * 0.7) + '" fill="' + l.accent + '"/>';
      s += '<ellipse cx="' + (cx + rx * 0.25) + '" cy="' + (cy + ry * 0.1) + '" rx="' + (rx * 0.22) + '" ry="' + (ry * 0.6) + '" fill="' + c2 + '"/>';
      s += '<circle cx="' + (cx + rx * 0.62) + '" cy="' + (cy - ry * 0.45) + '" r="' + (ry * 0.28) + '" fill="' + l.accent + '"/>';
    } else if (l.pattern === 'belly') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + ry * 0.8) + '" rx="' + rx + '" ry="' + (ry * 0.65) + '" fill="' + l.accent + '" opacity=".35"/>';
    }
    s += '</g>';
    // mắt
    var er = Math.max(4, Math.min(6.5, ry * 0.2));
    s += '<circle cx="' + (cx + rx * 0.62) + '" cy="' + (cy - ry * 0.18) + '" r="' + er + '" fill="#fff"/>';
    s += '<circle cx="' + (cx + rx * 0.64) + '" cy="' + (cy - ry * 0.18) + '" r="' + (er * 0.5) + '" fill="#12302F"/>';
    s += '</svg>';
    return s;
  }

  /* ========== TIỆN ÍCH ========== */
  function money(n) { return n.toLocaleString('vi-VN') + ' ₫'; }
  function esc(s) { return $('<div>').text(s).html(); }

  var toastTimer;
  function toast(msg) {
    var $t = $('#toast').text(msg).stop(true, true).fadeIn(150);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $t.fadeOut(250); }, 1800);
  }

  /* ========== HERO: CÁ BƠI ========== */
  (function initHero() {
    var set = [
      ['koi-kohaku', 190, '8%', 46, -4, 0, '30vw'],
      ['guppy', 100, '58%', 28, -12, 1, '70vw'],
      ['betta-halfmoon', 130, '72%', 38, -20, 0, '12vw'],
      ['neon', 80, '38%', 24, -9, 1, '55vw'],
      ['angel', 120, '22%', 52, -30, 0, '82vw'],
      ['koi-showa', 170, '80%', 58, -40, 1, '40vw'],
      ['ranchu', 110, '48%', 34, -16, 0, '5vw']
    ];
    var html = '';
    $.each(set, function (_, f) {
      var p = byId[f[0]];
      html += '<div class="swimmer' + (f[5] ? ' rev' : '') + '" style="--w:' + f[1] + 'px;--y:' + f[2] + ';--d:' + f[3] + 's;--delay:' + f[4] + 's;--sx:' + f[6] + '"><div class="bob">' + fishSVG(p.look) + '</div></div>';
    });
    $('#swimmers').html(html);
  })();

  /* ========== LỌC / SẮP XẾP / HIỂN THỊ SẢN PHẨM ========== */
  var state = { cat: 'Tất cả', q: '', sort: 'default' };

  function normalize(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }

  function renderChips() {
    var html = '';
    $.each(CATS, function (_, c) {
      html += '<button type="button" class="chip' + (c === state.cat ? ' active' : '') + '" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + esc(c) + '</button>';
    });
    $('#chips').html(html);
  }

  function renderGrid() {
    var q = normalize(state.q.trim());
    var list = $.grep(PRODUCTS, function (p) {
      var okCat = state.cat === 'Tất cả' || p.cat === state.cat;
      var okQ = !q || normalize(p.name + ' ' + p.latin).indexOf(q) !== -1;
      return okCat && okQ;
    });
    if (state.sort === 'asc') list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === 'desc') list.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });

    if (!list.length) {
      $('#grid').html('<div class="empty">Không có loài nào khớp. Thử xóa bớt từ khóa hoặc chọn nhóm "Tất cả".</div>');
    } else {
      var html = '';
      $.each(list, function (_, p) {
        html += '<article class="card" data-id="' + p.id + '">' +
          '<button type="button" class="card-view" aria-label="Xem chi tiết ' + esc(p.name) + '">' + fishSVG(p.look) + '</button>' +
          '<div class="card-body">' +
            '<h3><button type="button" class="card-view-title">' + esc(p.name) + '</button></h3>' +
            '<p class="latin">' + esc(p.latin) + ' · ' + esc(p.size) + '</p>' +
            '<div class="card-foot"><span class="price">' + money(p.price) + '</span>' +
            '<button type="button" class="add">Thêm vào giỏ</button></div>' +
          '</div></article>';
      });
      $('#grid').html(html);
    }
    $('#result-count').text('Đang hiển thị ' + list.length + ' trên ' + PRODUCTS.length + ' loài');
  }

  $('#chips').on('click', '.chip', function () {
    state.cat = $(this).data('cat');
    renderChips();
    renderGrid();
  });
  $('#search').on('input', function () { state.q = $(this).val(); renderGrid(); });
  $('#sort').on('change', function () { state.sort = $(this).val(); renderGrid(); });

  /* ========== GIỎ HÀNG ========== */
  var cart = {};
  try {
    var saved = JSON.parse(localStorage.getItem('bexanh-cart') || '{}');
    $.each(saved, function (id, n) { if (byId[id] && n > 0) cart[id] = n; });
  } catch (e) { cart = {}; }

  function saveCart() {
    try { localStorage.setItem('bexanh-cart', JSON.stringify(cart)); } catch (e) { /* bỏ qua */ }
  }

  function cartTotals() {
    var count = 0, total = 0;
    $.each(cart, function (id, n) { count += n; total += n * byId[id].price; });
    return { count: count, total: total };
  }

  function renderCart() {
    var t = cartTotals(), html = '';
    $.each(cart, function (id, n) {
      var p = byId[id];
      html += '<li class="cart-row" data-id="' + id + '">' +
        '<div class="thumb">' + fishSVG(p.look) + '</div>' +
        '<div><div class="name">' + esc(p.name) + '</div><div class="unit">' + money(p.price) + '</div>' +
        '<div class="qty"><button type="button" class="dec" aria-label="Giảm số lượng">−</button><span>' + n + '</span><button type="button" class="inc" aria-label="Tăng số lượng">+</button></div></div>' +
        '<div style="text-align:right"><strong>' + money(n * p.price) + '</strong><br><button type="button" class="rm">Xóa</button></div></li>';
    });
    $('#cart-list').html(html || '<li class="cart-empty">Giỏ hàng đang trống. Chọn vài bạn cá ở mục "Cá đang bán".</li>');
    $('#cart-count').text(t.count);
    $('#cart-total').text(money(t.total));
    $('#checkout-btn').prop('disabled', !t.count).css('opacity', t.count ? 1 : .5);
    if (!t.count) $('#checkout-form').hide();
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart(); renderCart();
    toast('Đã thêm ' + byId[id].name + ' vào giỏ');
  }

  $('#grid').on('click', '.add', function () { addToCart($(this).closest('.card').data('id')); });
  $('#cart-list')
    .on('click', '.inc', function () { var id = $(this).closest('.cart-row').data('id'); cart[id]++; saveCart(); renderCart(); })
    .on('click', '.dec', function () { var id = $(this).closest('.cart-row').data('id'); cart[id]--; if (cart[id] <= 0) delete cart[id]; saveCart(); renderCart(); })
    .on('click', '.rm', function () { delete cart[$(this).closest('.cart-row').data('id')]; saveCart(); renderCart(); });

  /* ========== MỞ / ĐÓNG GIỎ ========== */
  var lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    $('#order-ok').hide();
    $('#overlay').fadeIn(150);
    $('#drawer').addClass('open').attr('aria-hidden', 'false');
    $('#close-cart').trigger('focus');
  }
  function closeCart() {
    $('#overlay').fadeOut(150);
    $('#drawer').removeClass('open').attr('aria-hidden', 'true');
    if (lastFocus) $(lastFocus).trigger('focus');
  }
  $('#open-cart').on('click', openCart);
  $('#close-cart').on('click', closeCart);
  $('#overlay').on('click', function () { closeCart(); closeModal(); });

  /* ========== CHI TIẾT SẢN PHẨM (MODAL) ========== */
  var currentId = null;
  function openModal(id) {
    var p = byId[id]; currentId = id;
    lastFocus = document.activeElement;
    $('#m-fish').html(fishSVG(p.look));
    $('#m-title').text(p.name);
    $('#m-latin').text(p.latin);
    $('#m-desc').text(p.desc);
    $('#m-price').text(money(p.price));
    $('#m-dl').html(
      '<dt>Kích thước</dt><dd>' + esc(p.size) + '</dd>' +
      '<dt>Nhiệt độ nước</dt><dd>' + esc(p.temp) + '</dd>' +
      '<dt>Thức ăn</dt><dd>' + esc(p.food) + '</dd>' +
      '<dt>Tính cách</dt><dd>' + esc(p.temper) + '</dd>');
    $('#overlay').fadeIn(150);
    $('#modal').css('display', 'flex').hide().fadeIn(150);
    $('#close-modal').trigger('focus');
  }
  function closeModal() {
    if (!$('#modal').is(':visible')) return;
    $('#modal').fadeOut(120);
    if (!$('#drawer').hasClass('open')) $('#overlay').fadeOut(150);
    if (lastFocus) $(lastFocus).trigger('focus');
  }
  $('#grid').on('click', '.card-view, .card-view-title', function () { openModal($(this).closest('.card').data('id')); });
  $('#close-modal').on('click', closeModal);
  $('#modal').on('click', function (e) { if (e.target === this) closeModal(); });
  $('#m-add').on('click', function () { addToCart(currentId); });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($('#modal').is(':visible')) closeModal();
      else if ($('#drawer').hasClass('open')) closeCart();
    }
  });

  /* ========== MENU DI ĐỘNG ========== */
  $('#menu-btn').on('click', function () {
    var open = $('#nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });
  $('#nav a').on('click', function () { $('#nav').removeClass('open'); $('#menu-btn').attr('aria-expanded', false); });

  /* ========== FAQ ========== */
  $('#faq').on('click', '.faq-q', function () {
    var $b = $(this), open = $b.attr('aria-expanded') === 'true';
    $b.attr('aria-expanded', !open).next('.faq-a').slideToggle(180);
  });

  /* ========== KIỂM TRA BIỂU MẪU ========== */
  function setErr($form, name, msg) {
    $form.find('.err[data-for="' + name + '"]').text(msg || '');
    $form.find('[name="' + name + '"]').toggleClass('invalid', !!msg).attr('aria-invalid', !!msg);
  }
  function validPhone(v) { return /^(0|\+84)\d{9,10}$/.test(v.replace(/[\s.\-]/g, '')); }

  function validate($form, rules) {
    var ok = true;
    $.each(rules, function (name, rule) {
      var v = $.trim($form.find('[name="' + name + '"]').val());
      var msg = '';
      if (!v) msg = rule.empty;
      else if (rule.test && !rule.test(v)) msg = rule.bad;
      setErr($form, name, msg);
      if (msg) ok = false;
    });
    if (!ok) $form.find('.invalid').first().trigger('focus');
    return ok;
  }

  var contactRules = {
    name: { empty: 'Nhập họ tên để cửa hàng biết gọi bạn là gì.' },
    phone: { empty: 'Nhập số điện thoại để cửa hàng gọi lại.', test: validPhone, bad: 'Số điện thoại chưa đúng, ví dụ 0912345678.' },
    msg: { empty: 'Hãy cho biết bạn cần hỏi gì.' }
  };
  var orderRules = {
    name: contactRules.name,
    phone: contactRules.phone,
    address: { empty: 'Nhập địa chỉ để cửa hàng giao cá.' }
  };

  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this);
    if (!validate($f, contactRules)) return;
    var name = $.trim($f.find('[name="name"]').val());
    $('#contact-ok').text('Cảm ơn ' + name + '. Cửa hàng sẽ gọi lại cho bạn sớm nhất có thể.').slideDown(150);
    $f[0].reset();
  });
  $('#contact-form').on('input', '.field', function () { setErr($('#contact-form'), this.name, ''); });

  /* ========== ĐẶT HÀNG ========== */
  $('#checkout-btn').on('click', function () {
    $('#order-ok').hide();
    $('#checkout-form').css('display', 'grid').hide().slideDown(180);
    $(this).hide();
  });
  $('#checkout-form').on('input', '.field', function () { setErr($('#checkout-form'), this.name, ''); });
  $('#checkout-form').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this);
    if (!validate($f, orderRules)) return;
    var name = $.trim($f.find('[name="name"]').val());
    var total = cartTotals().total;
    cart = {}; saveCart(); renderCart();
    $f[0].reset();
    $f.hide();
    $('#checkout-btn').show();
    $('#order-ok').text('Đã nhận đơn của ' + name + ' (' + money(total) + '). Cửa hàng sẽ gọi xác nhận trong 30 phút.').slideDown(150);
  });

  /* ========== KHỞI TẠO ========== */
  renderChips();
  renderGrid();
  renderCart();

})(jQuery);
