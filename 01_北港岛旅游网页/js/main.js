/* ============================================================
   北港岛全域游玩指南 - 全站交互脚本
   功能：导航渲染 / 站内搜索 / 轮播 / 灯箱 / 提示弹窗 /
        收藏分享 / 评价留言 / 入场动画 / 返回顶部
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 站点索引（供搜索使用，可按需扩充） ---------- */
  var SITE_INDEX = [
    { t: "海岛概况", d: "地理位置 · 岛屿面积 · 生态资源 · 荣誉资质", k: "概况 位置 面积 红树林 生态 东寨港 演丰 美兰", u: "island.html" },
    { t: "历史人文", d: "1605大地震 · 海底村庄 · 北港庙 · 渔村记忆", k: "历史 人文 地震 海底村庄 北港庙 项羽 鲸鱼 非遗 渔家", u: "history.html" },
    { t: "游玩攻略", d: "必玩景点 · 游玩贴士 · FAQ · 图集视频 · 评价打卡", k: "攻略 景点 观鸟 赶海 村史馆 贴士 faq 图集 视频 评价 打卡", u: "guide.html" },
    { t: "美食餐饮", d: "本地海鲜 · 商户推荐 · 美食体验攻略", k: "美食 餐饮 海鲜 餐厅 港明 市集 小吃 人均", u: "food.html" },
    { t: "交通指南", d: "自驾路线 · 停车 · 公交 · 岛内交通", k: "交通 自驾 停车 公交 码头 轮渡 海文大桥 路线 车程", u: "traffic.html" },
    { t: "特色活动", d: "赶海 · 观鸟 · 研学 · 四季活动 · 参与须知", k: "活动 赶海 观鸟 研学 季节 节假日 体验 民俗 渔网", u: "activities.html" },
    { t: "游玩路线", d: "1日精简 · 2日深度 · 小众打卡路线", k: "路线 一日 两日 深度 小众 打卡 行程 亲子", u: "routes.html" },
    { t: "最佳游玩季节", d: "10月至次年4月气候最舒适", k: "季节 天气 穿搭 什么时候", u: "guide.html#tips" },
    { t: "赶海时间与潮汐", d: "看潮汐表 · 退潮前后2小时最佳", k: "潮汐 赶海时间 涨潮 退潮 农历", u: "guide.html#tips" },
    { t: "停车信息", d: "游客中心停车场 · 节假日错峰建议", k: "停车 停车场 自驾 费用", u: "traffic.html#parking" },
    { t: "是否收门票", d: "免门票，部分体验项目单独收费", k: "门票 收费 免费 价格", u: "guide.html#faq" },
    { t: "能否露营", d: "暂无专门露营区，建议入住岛上民宿", k: "露营 帐篷 过夜 住宿 民宿", u: "guide.html#faq" },
    { t: "研学实践教育基地", d: "2025年获评海口市级中小学生研学实践教育基地", k: "研学 教育 基地 学生 课程 学校", u: "activities.html#study" },
    { t: "住宿民宿", d: "岛上8家民宿，鹭栖民宿等", k: "住宿 民宿 酒店 鹭栖 过夜", u: "guide.html#faq" },
    { t: "安全须知", d: "潮水 · 防晒 · 防蚊 · 文明赶海公约", k: "安全 注意 须知 危险 防晒", u: "guide.html#tips" }
  ];

  /* ---------- 头部 / 页脚模板 ---------- */
  var NAV_ITEMS = [
    { t: "首页", u: "index.html" },
    { t: "海岛概况", u: "island.html" },
    { t: "游玩攻略", u: "guide.html" },
    { t: "美食餐饮", u: "food.html" },
    { t: "交通指南", u: "traffic.html" },
    { t: "特色活动", u: "activities.html" },
    { t: "游玩路线", u: "routes.html" },
    { t: "历史人文", u: "history.html" }
  ];

  function currentPage() {
    var p = location.pathname.split("/").pop() || "index.html";
    return p.replace(/\.html?$/, "");
  }

  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount) return;
    var cur = currentPage();
    var links = NAV_ITEMS.map(function (n) {
      var active = n.u.replace(/\.html?$/, "") === cur ? " class=\"active\"" : "";
      return "<a href=\"" + n.u + "\"" + active + ">" + n.t + "</a>";
    }).join("");
    mount.outerHTML =
      '<header class="site-header"><div class="header-inner">' +
      '<a class="brand" href="index.html"><div class="brand-logo">北港</div>' +
      '<div class="brand-text"><div class="brand-name">北港岛</div>' +
      '<div class="brand-slogan">小众原生渔村 · 海口近海秘境</div></div></a>' +
      '<nav class="main-nav" id="mainNav">' + links + "</nav>" +
      '<div class="header-tools"><div class="search-box">' +
      '<input type="text" id="siteSearch" placeholder="搜索：赶海 / 美食 / 路线…" autocomplete="off">' +
      '<div class="search-results" id="searchResults"></div></div>' +
      '<button class="nav-toggle" id="navToggle" aria-label="菜单"><span></span><span></span><span></span></button>' +
      "</div></div></header>";
  }

  function renderFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;
    mount.outerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      "<div><h4>关于北港岛</h4>" +
      "<p>北港岛位于海口市美兰区演丰镇，四面环海，紧邻东寨港红树林。全岛约2000亩，坐拥975亩红树林、72种鸟类，是集赶海拾趣、生态观鸟、渔村人文于一体的原生态海岛，被誉为海口的\"近海秘境\"。</p></div>" +
      "<div><h4>快捷导航</h4><ul>" +
      '<li><a href="island.html">海岛概况</a></li><li><a href="guide.html">游玩攻略</a></li>' +
      '<li><a href="routes.html">游玩路线</a></li><li><a href="traffic.html">交通指南</a></li>' +
      '<li><a href="activities.html">特色活动</a></li><li><a href="history.html">历史人文</a></li></ul></div>' +
      "<div><h4>温馨提示</h4><ul>" +
      "<li>赶海请留意潮汐时间</li><li>勿进入红树林核心区</li>" +
      "<li>海边活动注意安全</li><li>垃圾请随身带走</li></ul></div>" +
      "<div><h4>联系我们</h4><ul>" +
      "<li>咨询时间：09:00 - 18:00</li>" +
      '<li>意见反馈：<a class="footer-feedback-btn" href="javascript:void(0)" onclick="alert(\'感谢您的反馈！\\n\\n请将意见发送至官方邮箱（占位）。我们会认真阅读每一条建议。\')">点击反馈</a></li>' +
      "<li>数据来源：ima知识库「项目先导课-北港岛」及公开报道</li></ul></div>" +
      "</div>" +
      '<div class="footer-bottom">免责声明：本站为演示性旅游介绍网页，图片均为占位图，天气/潮汐为演示数据；出行前请以官方发布信息为准，注意人身与财物安全。<br>' +
      "© 2026 北港岛全域游玩指南 · 仅用于学习交流 · 素材来源于共享知识库「项目先导课-北港岛」整理</div>" +
      "</div></footer>";
  }

  /* ---------- 移动端菜单 ---------- */
  function initNavToggle() {
    var btn = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () { nav.classList.toggle("open"); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
  }

  /* ---------- 站内搜索 ---------- */
  function initSearch() {
    var input = document.getElementById("siteSearch");
    var box = document.getElementById("searchResults");
    if (!input || !box) return;
    function render(list) {
      if (!list.length) {
        box.innerHTML = '<div class="sr-empty">没有找到相关内容，试试“赶海”“路线”“美食”</div>';
      } else {
        box.innerHTML = list.map(function (r) {
          return '<a class="sr-item" href="' + r.u + '"><div class="sr-title">' + r.t +
            '</div><div class="sr-desc">' + r.d + "</div></a>";
        }).join("");
      }
      box.classList.add("show");
    }
    input.addEventListener("input", function () {
      var q = this.value.trim().toLowerCase();
      if (!q) { box.classList.remove("show"); return; }
      var hit = SITE_INDEX.filter(function (r) {
        return (r.t + r.d + r.k).toLowerCase().indexOf(q) > -1;
      });
      render(hit);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var q = this.value.trim().toLowerCase();
        var hit = SITE_INDEX.filter(function (r) { return (r.t + r.d + r.k).toLowerCase().indexOf(q) > -1; });
        if (hit.length) location.href = hit[0].u;
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".search-box")) box.classList.remove("show");
    });
  }

  /* ---------- 首页轮播 ---------- */
  function initCarousel() {
    var hero = document.getElementById("hero");
    if (!hero) return;
    var slides = hero.querySelectorAll(".hero-slide");
    var dotsWrap = hero.querySelector(".hero-dots");
    if (!slides.length) return;
    var idx = 0, timer = null, DELAY = 5500;

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var d = document.createElement("span");
        d.className = "dot" + (i === 0 ? " active" : "");
        d.addEventListener("click", function () { go(i); });
        dotsWrap.appendChild(d);
      });
    }
    function go(n) {
      slides[idx].classList.remove("active");
      if (dotsWrap) dotsWrap.children[idx].classList.remove("active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
      if (dotsWrap) dotsWrap.children[idx].classList.add("active");
    }
    function play() { timer = setInterval(function () { go(idx + 1); }, DELAY); }
    function stop() { clearInterval(timer); }

    var prev = hero.querySelector(".hero-arrow.prev");
    var next = hero.querySelector(".hero-arrow.next");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", play);

    var touchX = null;
    hero.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; stop(); }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) go(dx < 0 ? idx + 1 : idx - 1);
      touchX = null; play();
    }, { passive: true });
    play();
  }

  /* ---------- 图片灯箱 ---------- */
  function initLightbox() {
    var mask = document.createElement("div");
    mask.className = "lightbox-mask";
    mask.innerHTML = '<div class="lightbox-stage"></div>';
    document.body.appendChild(mask);
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-lightbox]") : null;
      if (t) {
        var clone = t.cloneNode(true);
        clone.classList.remove("reveal");
        mask.querySelector(".lightbox-stage").innerHTML = "";
        mask.querySelector(".lightbox-stage").appendChild(clone);
        mask.classList.add("show");
        e.preventDefault();
      } else if (e.target === mask) {
        mask.classList.remove("show");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") mask.classList.remove("show");
    });
  }

  /* ---------- 温馨提示弹窗（天气 / 潮汐演示数据） ---------- */
  function initTipModal() {
    if (sessionStorage.getItem("bg-tip-shown")) return;
    var mask = document.createElement("div");
    mask.className = "modal-mask";
    mask.innerHTML =
      '<div class="modal"><button class="modal-close">×</button>' +
      "<h3>🌤 出行温馨提示</h3>" +
      '<div class="weather-row"><span>今日天气（演示数据）</span><b>多云 26℃ · 东南风3级 · 适宜游玩</b></div>' +
      '<div class="weather-row"><span>今日潮汐（演示数据）</span><b>低潮约 14:30 · 建议 12:30-16:30 赶海</b></div>' +
      '<div class="weather-row"><span>紫外线指数</span><b>较强 · 请做好防晒</b></div>' +
      '<div class="notice warn" style="margin-top:16px"><strong>安全提示</strong>' +
      "赶海请勿走到离岸过远的滩涂，留意涨潮时间；勿进入红树林核心区；照看好随行儿童。</div>" +
      '<button class="btn btn-primary" style="width:100%" id="tipOk">我知道了，开启旅程</button>' +
      "</div>";
    document.body.appendChild(mask);
    requestAnimationFrame(function () { mask.classList.add("show"); });
    function close() { mask.classList.remove("show"); sessionStorage.setItem("bg-tip-shown", "1"); }
    mask.querySelector(".modal-close").addEventListener("click", close);
    mask.querySelector("#tipOk").addEventListener("click", close);
  }

  /* ---------- 一键收藏 / 分享 ---------- */
  function initActions() {
    document.querySelectorAll("[data-fav]").forEach(function (btn) {
      var key = "bg-fav-" + currentPage();
      function refresh() {
        var on = localStorage.getItem(key) === "1";
        btn.classList.toggle("faved", on);
        btn.textContent = on ? "❤ 已收藏" : "♡ 一键收藏";
      }
      btn.addEventListener("click", function () {
        localStorage.setItem(key, localStorage.getItem(key) === "1" ? "0" : "1");
        refresh();
      });
      refresh();
    });
    document.querySelectorAll("[data-share]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var data = { title: document.title, text: "北港岛全域游玩指南 · 小众原生渔村，海口近海秘境", url: location.href };
        if (navigator.share) {
          navigator.share(data).catch(function () {});
        } else {
          var done = function () { btn.textContent = "✓ 链接已复制"; setTimeout(function () { btn.textContent = "↗ 一键分享"; }, 2000); };
          if (navigator.clipboard) { navigator.clipboard.writeText(data.url).then(done); }
          else { alert("分享链接：" + data.url); }
        }
      });
    });
  }

  /* ---------- 用户评价 ---------- */
  var PRESET_REVIEWS = [
    { n: "赶海小分队", s: 5, d: "2026-08-16", t: "带娃赶海太快乐了！退潮后的滩涂到处是小螃蟹和贝类，孩子玩到不想走。人不多，体验感比热门海湾好太多。" },
    { n: "镜头里的海南", s: 5, d: "2026-07-30", t: "观鸟漫道日落绝美，白鹭起飞的瞬间按下了几十次快门。原生态渔村的质感，摄影党强烈推荐。" },
    { n: "阿May", s: 4, d: "2026-07-02", t: "从海口市区开车过来很方便，海文大桥一路风景很好。渔家海鲜新鲜实惠，就是夏天要注意防晒防蚊。" },
    { n: "研学李老师", s: 5, d: "2026-06-18", t: "带学生来做研学，红树林科普、渔网编织体验课程都很扎实，村史馆的“海底村庄”历史让人震撼。" },
    { n: "慢生活爱好者", s: 4, d: "2026-05-21", t: "在岛上民宿住了一晚，清晨被海鸟叫醒，傍晚在码头看日落，是真正远离闹市的慢生活。" }
  ];

  function initReviews() {
    var wrap = document.getElementById("reviewList");
    if (!wrap) return;
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
    function load() {
      var extra = [];
      try { extra = JSON.parse(localStorage.getItem("bg-reviews") || "[]"); } catch (e) {}
      var all = extra.concat(PRESET_REVIEWS);
      wrap.innerHTML = all.map(function (r) {
        var stars = "★★★★★".slice(0, r.s) + "☆☆☆☆☆".slice(0, 5 - r.s);
        return '<div class="grid-2 reveal" style="gap:14px"><div class="review-card"><div class="stars">' + stars +
          '</div><p class="review-text">' + esc(r.t) + '</p><div class="reviewer">' + esc(r.n) + " · " + esc(r.d) + "</div></div></div>";
      }).join("");
      wrap.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
    }
    var form = document.getElementById("reviewForm");
    if (form) {
      var starPick = form.querySelector(".star-pick");
      var picked = 5;
      if (starPick) {
        starPick.innerHTML = "";
        for (var i = 1; i <= 5; i++) {
          (function (i) {
            var s = document.createElement("span");
            s.textContent = "★";
            s.addEventListener("click", function () {
              picked = i;
              starPick.querySelectorAll("span").forEach(function (el, j) { el.classList.toggle("on", j < i); });
            });
            starPick.appendChild(s);
          })(i);
        }
        starPick.querySelectorAll("span").forEach(function (el, j) { el.classList.toggle("on", j < 5); });
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (form.querySelector("#rvName") || {}).value || "匿名游客";
        var text = (form.querySelector("#rvText") || {}).value || "";
        if (!text.trim()) { alert("写点什么再分享吧～"); return; }
        var extra = [];
        try { extra = JSON.parse(localStorage.getItem("bg-reviews") || "[]"); } catch (err) {}
        extra.unshift({
          n: name.trim().slice(0, 20), s: picked, t: text.trim().slice(0, 300),
          d: new Date().toISOString().slice(0, 10)
        });
        localStorage.setItem("bg-reviews", JSON.stringify(extra.slice(0, 30)));
        form.reset();
        if (starPick) starPick.querySelectorAll("span").forEach(function (el, j) { el.classList.toggle("on", j < 5); });
        picked = 5;
        load();
        alert("分享成功！感谢你的打卡～（评价保存在本地浏览器中）");
      });
    }
    load();
  }

  /* ---------- 入场动画 ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 返回顶部 ---------- */
  function initBackTop() {
    var btn = document.createElement("button");
    btn.className = "back-top";
    btn.innerHTML = "↑";
    btn.title = "返回顶部";
    document.body.appendChild(btn);
    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 420);
    }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    initNavToggle();
    initSearch();
    initCarousel();
    initLightbox();
    initActions();
    initReviews();
    initReveal();
    initBackTop();
    setTimeout(initTipModal, 800);
  });
})();
