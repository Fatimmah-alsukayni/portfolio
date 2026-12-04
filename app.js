(function () {
  var D = window.PORTFOLIO, DR = window.DRIVE, app = document.getElementById("app");
  // معرّفات مجلدات الباركود
  var FOLDER = { "subject-goals": "1SQf5ZcpNfB1pWWHtk1j3NFhkdzc9921x", courses: "1dBU3bUogWE118uGFHTATUm0Xlc_Goytc", "p11-b": "1rKjibTMnDP54o1jPWpS1F7PAxthsj9y_", "p11-c": "15SK--ED7EgzwwdYJbRyK6Aew4PvwKI8D", initiatives: "1BClwZOgfMo_7WqHHDe6KrSGdB9sBlxrX", "p13-a": "1QblKIUryMd6vQ44-THiorT4XUTw8wVq1", "p13-b": "1pXK4klQ-vzk8-uJ3YafjnV3ZUexk78Mq", "p13-c": "1lGC_AnZePEnlxX6d1sQYusybiwO1nC_z", "class-activities": "14qlD_rcIeM-EoDmQ7RHJX4i556AVnLml", "extra-activities": "1Ax6trfTnD_EEd1YuamJtuGzy33NKd7H_", aids: "1zPFiMUsiRRmgf0oKawKGdoABDhn2F5ZA", strategies: "1gmQ9mLgLKiCc_pxR9nXZps9xcvxVBl9J", tech: "1QprKgGd-I9FZWOIcmDLcez0zdEd2EplI", skills: "1Yv2j2fj-LTAXpYXya-jDIJa9dB9tVit5", motivation: "1p9yhBtDqQKV9LoZjlm4H0hhIMinMhgDe", assessment: "1XpQhD7UZsjQIH5F53fL6oIAtE2DHs79m", results: "1wvWMXhTocZmTniNxGUecI5GoIQZ0wGzO", enrichment: "1-M1zO1iyMcgRXWGd0WZu17IDIU6PJzGa", feedback: "19mwOzpg1P-rc80iuj6CYdl0ZbB64wJUJ", parents: "1InOiCqM5rxZbuEzFVU0QO3wqoZ6ZQnH8" };

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

  var I = {
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    cert: '<rect x="3" y="4" width="18" height="12" rx="2"/><circle cx="12" cy="18" r="3"/><path d="M7 8h10M7 11h6"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>',
    tools: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    flow: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v4a2 2 0 0 0 2 2H14"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    clip: '<path d="M9 4h6v3H9z"/><path d="M15 5h3v16H6V5h3"/><path d="M9 12h6M9 16h4"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    rocket: '<path d="M12 15l-3-3c1.5-4.5 4.5-8 10-9-1 5.5-4.5 8.5-9 10z"/><path d="M9 12l-4 1-2 3 4 1M12 15l-1 4 3 2 1-4"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    medal: '<circle cx="12" cy="9" r="6"/><circle cx="12" cy="9" r="2.5"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + "</svg>"; };

  var win = function (title, body) { return '<section class="win"><div class="win-bar"><span class="win-title">' + esc(title) + '</span><div class="dots"><i></i><i></i><i></i></div></div><div class="win-body">' + body + "</div></section>"; };
  var paras = function (a, cls) { return (a || []).map(function (p) { return "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(p) + "</p>"; }).join(""); };
  var points = function (a) { return a ? '<ul class="points">' + a.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : ""; };
  var facts = function (a) { return '<dl class="facts">' + a.map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>"; };
  var folderBtn = function (key) { return '<div class="links"><a class="btn" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/' + FOLDER[key] + '">فتح المجلد كاملًا في Drive ←</a></div>'; };

  var thumb = function (id, w) { return "https://drive.google.com/thumbnail?id=" + id + "&sz=w" + w; };
  var kind = function (t) { return /^image\//.test(t) ? "image" : /^video\//.test(t) ? "video" : "doc"; };
  var caption = function (name) {
    var s = name.replace(/�|[‎‏⁦-⁩]/g, "").replace(/\.(pdf|pptx|jpe?g|png|heic|mp4|mov)$/i, "").trim();
    return /[ء-ي]/.test(s) ? s : "";
  };
  // f.i = ملف في Drive، f.src = ملف داخل الموقع (مجلد files) ومعه f.poster لصورة الفيديو
  var figure = function (f, extra, width) {
    var k = kind(f.t), cap = caption(f.n || ""), label = cap || (k === "video" ? "مقطع مرئي" : k === "doc" ? "ملف" : "صورة");
    var badge = k === "video" ? "▶ فيديو" : /pdf/.test(f.t) ? "PDF" : /presentation/.test(f.t) ? "عرض تقديمي" : "";
    var data = f.src ? 'data-src="' + f.src + '"' : 'data-id="' + f.i + '"', img = f.src ? (f.poster || f.src) : thumb(f.i, width || 500);
    return '<figure class="' + (k === "doc" ? "doc " : "") + (extra || "") + '"><button type="button" ' + data + ' data-kind="' + k + '" aria-label="' + esc(label) + '"><img loading="lazy" referrerpolicy="no-referrer" src="' + img + '" alt="' + esc(label) + '">' +
      (badge ? '<span class="badge">' + badge + "</span>" : "") + "</button>" + (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
  };

  var countFiles = function (list) { return list.reduce(function (n, f) { return n + (f.c ? countFiles(f.c) : 1); }, 0); };
  function folderView(key, more) {
    var list = DR[key] || [];
    var files = list.filter(function (f) { return !f.c; }), subs = list.filter(function (f) { return f.c; });
    var gal = function (a) { return '<div class="gallery">' + a.map(function (f) { return figure(f); }).join("") + "</div>"; };
    var extra = (more || []).reduce(function (n, b) { return n + b.files.length; }, 0);
    var html = '<div class="count">عدد الشواهد: ' + ar(countFiles(list) + extra) + "</div>" + extras(more);
    html += subs.map(function (s) {
      var body = s.c.length ? gal(s.c) : '<p>تعذّر عرض محتوى هذا المجلد.</p><div class="links"><a class="btn" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/' + s.i + '">فتحه في Drive ←</a></div>';
      return win(s.n.trim(), body);
    }).join("");
    if (files.length) html += win(subs.length ? "شواهد أخرى" : "الشواهد", gal(files));
    return html + folderBtn(key);
  }
  function cardsView(it) {
    return '<div class="count">' + it.countLabel + ": " + ar(it.cards.length) + "</div>" + it.cards.map(function (c, k) {
      var f = c.src ? { src: c.src, t: "image/jpeg" } : (DR[it.folder] || []).filter(function (x) { return x.i === c.file; })[0];
      return win("الشاهد " + ar(k + 1), '<div class="rep"><span class="rep-n">' + ar(k + 1) + "</span><h2>" + esc(c.name) + "</h2></div>" + facts(c.facts) +
        (f ? '<div class="gallery single cert">' + figure({ i: f.i, src: f.src, t: f.t, n: "" }, "", 1000) + "</div>" : ""));
    }).join("") + (it.folder ? folderBtn(it.folder) : "");
  }
  // شواهد مضافة من خارج مجلدات Drive (ملفات داخل الموقع أو روابط من الباركود)
  var extras = function (a) {
    return (a || []).map(function (b) { return win(b.h, (b.text ? paras(b.text) : "") + '<div class="gallery">' + b.files.map(function (f) { return figure(f); }).join("") + "</div>"); }).join("");
  };

  var top = function (it) {
    return '<div class="top"><a href="#"><img class="logo" src="logo.png" alt="علماء الغد"></a><span class="crumb">' +
      (it ? '<a href="#">ملف الإنجاز</a> ‹ <b>' + esc(it.title) + "</b>" : "<b>ملف الإنجاز</b>") + "</span></div>";
  };
  var foot = "<footer>ملف إنجاز المعلمة " + esc(D.teacher) + " · " + esc(D.subject) + " · " + esc(D.school) + " · " + esc(D.year) + "</footer>";
  var href = function (it) { return it.external ? D[it.external] : "#" + it.id; };
  var ext = function (it) { return it.external ? ' target="_blank" rel="noopener"' : ""; };

  function index() {
    var tiles = D.items.map(function (it) { return '<a class="tile" href="' + href(it) + '"' + ext(it) + '><span class="ico">' + svg(it.icon) + "</span><span>" + esc(it.title) + "</span></a>"; }).join("");
    return top() + '<div class="hero"><span class="tag"><span class="dot"></span>ملف الإنجاز الرقمي</span><h1>ملف إنجاز المعلمة ' + esc(D.teacher) + "</h1>" +
      '<div class="meta"><span>المادة: <b>' + esc(D.subject) + "</b></span><span>المدرسة: <b>" + esc(D.school) + "</b></span><span>مديرة المدرسة: <b>" + esc(D.principal) + "</b></span><span>العام: <b>" + esc(D.year) + "</b></span></div></div>" +
      win("فهرس الملف", '<div class="grid">' + tiles + "</div>") + foot;
  }

  function page(it) {
    var body = "";
    if (it.verse || it.text || it.points) body += win(it.title, paras(it.verse ? [it.verse] : [], "verse") + paras(it.text) + points(it.points) + (it.after ? '<div style="margin-top:14px">' + paras(it.after) + "</div>" : ""));
    if (it.blocks) body += it.blocks.map(function (b) { return win(b.h, paras(b.text) + points(b.points)); }).join("");
    if (it.facts) body += win(it.title, facts(it.facts));
    if (it.image) body += win("اللوحة", '<div class="gallery single"><figure><button type="button" data-src="' + it.image.src + '" data-kind="image"><img src="' + it.image.src + '" alt="' + esc(it.image.alt) + '"></button></figure></div>');
    if (it.cards) body += cardsView(it);
    if (it.drive) body += folderView(it.drive, it.extra);
    else if (it.extra) body += extras(it.extra);
    var pages = D.items.filter(function (x) { return !x.external; }), n = pages.indexOf(it), prev = pages[n - 1], next = pages[n + 1];
    var pager = '<nav class="pager">' + (prev ? '<a href="#' + prev.id + '"><small>→ السابق</small>' + esc(prev.title) + "</a>" : '<a href="#"><small>→ العودة</small>الفهرس</a>') +
      (next ? '<a href="#' + next.id + '"><small>التالي ←</small>' + esc(next.title) + "</a>" : '<a href="#"><small>العودة ←</small>الفهرس</a>') + "</nav>";
    return top(it) + '<div class="hero"><h1>' + esc(it.title) + "</h1></div>" + body + pager + foot;
  }

  /* عارض الشواهد */
  var lb = document.getElementById("lb"), lbBody = document.getElementById("lb-body"), lbOpen = document.getElementById("lb-open"), shots = [], at = 0, opener = null;
  function show(i) {
    at = (i + shots.length) % shots.length;
    var b = shots[at], id = b.getAttribute("data-id"), src = b.getAttribute("data-src"), k = b.getAttribute("data-kind");
    lbOpen.href = id ? "https://drive.google.com/file/d/" + id + "/view" : src;
    lbOpen.textContent = id ? "فتح في Drive" : "فتح الملف";
    lbBody.innerHTML = k === "image" ? '<img referrerpolicy="no-referrer" alt="" src="' + (id ? thumb(id, 1600) : src) + '">'
      : !id ? '<video controls autoplay playsinline src="' + src + '"></video>'
      : '<iframe allow="autoplay; fullscreen" allowfullscreen title="عرض الملف" src="https://drive.google.com/file/d/' + id + '/preview"></iframe>';
    document.getElementById("lb-prev").hidden = document.getElementById("lb-next").hidden = shots.length < 2;
  }
  function close() { lb.classList.remove("on"); lbBody.innerHTML = ""; document.body.style.overflow = ""; if (opener) opener.focus(); }
  app.addEventListener("click", function (e) {
    var b = e.target.closest(".gallery button"); if (!b) return;
    opener = b; shots = Array.prototype.slice.call(app.querySelectorAll(".gallery button"));
    lb.classList.add("on"); document.body.style.overflow = "hidden"; show(shots.indexOf(b));
    document.getElementById("lb-close").focus();
  });
  document.getElementById("lb-close").onclick = close;
  document.getElementById("lb-prev").onclick = function () { show(at - 1); };
  document.getElementById("lb-next").onclick = function () { show(at + 1); };
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbBody) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowRight") show(at - 1); else if (e.key === "ArrowLeft") show(at + 1);
  });

  function route() {
    if (lb.classList.contains("on")) close();
    var id = location.hash.slice(1), it = D.items.filter(function (x) { return x.id === id && !x.external; })[0];
    app.innerHTML = it ? page(it) : index();
    document.title = (it ? it.title : "ملف الإنجاز") + " | " + D.teacher;
    window.scrollTo(0, 0);
  }
  /* إعادة تحميل الصور اللي يرفضها Drive مؤقتًا بسبب كثرة الطلبات */
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (img.tagName !== "IMG" || img.src.indexOf("drive.google.com/thumbnail") < 0) return;
    var n = +(img.getAttribute("data-retry") || 0);
    if (n >= 5) return;
    img.setAttribute("data-retry", n + 1);
    setTimeout(function () { img.src = img.src.replace(/&r=\d+$/, "") + "&r=" + (n + 1); }, 1500 * (n + 1) + Math.random() * 2000);
  }, true);

  window.addEventListener("hashchange", route);
  route();
})();
