/* Yacine TV Score Interactive Showcase & Compliance Client Logic */
(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // 1. Mobile navigation toggle
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Scroll reveal across sections
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealNodes.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    revealNodes.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealNodes.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 3. Interactive Hero Live Matchday Widget ([data-ui="hero-scoreboard"])
  var heroMatches = [
    {
      id: "atlas-casablanca",
      league: "North League",
      home: "Atlas United",
      away: "Casablanca SC",
      score: "2 : 1",
      minute: "74' LIVE",
      xgHome: "1.88",
      xgAway: "0.94",
      shots: "13 / 7",
      possession: "54% / 46%",
      standing: "1st vs 2nd (+3 pts)",
      formation: "4-2-3-1 vs 4-3-3"
    },
    {
      id: "madrid-catalonia",
      league: "Iberian Division",
      home: "Madrid White",
      away: "Catalonia FC",
      score: "3 : 2",
      minute: "81' LIVE",
      xgHome: "2.31",
      xgAway: "1.79",
      shots: "16 / 12",
      possession: "48% / 52%",
      standing: "Top Table Match",
      formation: "4-3-1-2 vs 4-3-3"
    },
    {
      id: "north-manchester",
      league: "Premier Division",
      home: "North London",
      away: "Manchester Sky",
      score: "1 : 1",
      minute: "62' LIVE",
      xgHome: "1.42",
      xgAway: "1.26",
      shots: "10 / 9",
      possession: "51% / 49%",
      standing: "Round 24 Standings",
      formation: "4-3-3 vs 4-2-3-1"
    }
  ];

  var selectedMatchId = heroMatches[0].id;
  var selectedHeroTab = "live";

  var matchButtons = document.querySelectorAll("[data-hero-match]");
  var heroTabButtons = document.querySelectorAll("[data-hero-tab]");

  function renderHeroDetail() {
    var detailBox = document.querySelector("[data-hero-detail]");
    if (!detailBox) return;
    var match = heroMatches.filter(function (m) {
      return m.id === selectedMatchId;
    })[0] || heroMatches[0];

    var titleEl = detailBox.querySelector("[data-detail-title]");
    var c1Label = detailBox.querySelector("[data-stat-1-label]");
    var c1Val = detailBox.querySelector("[data-stat-1-val]");
    var c2Label = detailBox.querySelector("[data-stat-2-label]");
    var c2Val = detailBox.querySelector("[data-stat-2-val]");
    var c3Label = detailBox.querySelector("[data-stat-3-label]");
    var c3Val = detailBox.querySelector("[data-stat-3-val]");

    if (!titleEl) return;

    if (selectedHeroTab === "live") {
      titleEl.textContent = match.home + " vs " + match.away + " (" + match.league + ")";
      c1Label.textContent = "Expected Goals (xG)";
      c1Val.textContent = match.xgHome + " vs " + match.xgAway;
      c2Label.textContent = "Shots Total";
      c2Val.textContent = match.shots;
      c3Label.textContent = "Possession";
      c3Val.textContent = match.possession;
    } else if (selectedHeroTab === "lineups") {
      titleEl.textContent = match.formation + " (" + match.home + ")";
      c1Label.textContent = "Tactical Shape";
      c1Val.textContent = match.formation;
      c2Label.textContent = "Match Clock";
      c2Val.textContent = match.minute;
      c3Label.textContent = "Scoreline";
      c3Val.textContent = match.score;
    } else {
      titleEl.textContent = "Table Context (" + match.league + ")";
      c1Label.textContent = "Division Tier";
      c1Val.textContent = match.league;
      c2Label.textContent = "Table Split";
      c2Val.textContent = match.standing;
      c3Label.textContent = "Data Scope";
      c3Val.textContent = "Scores & Stats Only";
    }
  }

  matchButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedMatchId = btn.getAttribute("data-hero-match") || heroMatches[0].id;
      matchButtons.forEach(function (b) {
        b.classList.toggle("is-selected", b === btn);
      });
      renderHeroDetail();
    });
  });

  heroTabButtons.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectedHeroTab = tab.getAttribute("data-hero-tab") || "live";
      heroTabButtons.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      renderHeroDetail();
    });
  });

  renderHeroDetail();

  // 4. Video Reel Chapter Seeking
  var promoVideo = document.querySelector("[data-promo-video]");
  var chapterBtns = document.querySelectorAll("[data-seek]");
  if (promoVideo && chapterBtns.length) {
    chapterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var seconds = parseFloat(btn.getAttribute("data-seek") || "0");
        chapterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        try {
          promoVideo.currentTime = seconds;
          promoVideo.play();
        } catch (err) {
          // Safe fallback if autoplay is blocked before metadata load
        }
      });
    });
  }

  // 5. Poisson Prediction Simulator (Generic Matchup Presets)
  var fixtures = {
    "derby": {
      label: "Atlas United vs Casablanca SC",
      homeLambda: 1.72,
      awayLambda: 1.08,
      homePct: 52,
      drawPct: 27,
      awayPct: 21,
      homeName: "Atlas United",
      awayName: "Casablanca SC",
      scores: [
        { score: "1 : 0", prob: "13.1%" },
        { score: "2 : 1", prob: "11.4%" },
        { score: "1 : 1", prob: "10.8%" }
      ]
    },
    "clasico": {
      label: "Madrid White vs Catalonia FC",
      homeLambda: 1.94,
      awayLambda: 1.46,
      homePct: 47,
      drawPct: 24,
      awayPct: 29,
      homeName: "Madrid White",
      awayName: "Catalonia FC",
      scores: [
        { score: "2 : 1", prob: "10.2%" },
        { score: "2 : 2", prob: "8.9%" },
        { score: "1 : 1", prob: "8.4%" }
      ]
    },
    "continental": {
      label: "Paris Athletic vs Munich Red",
      homeLambda: 1.61,
      awayLambda: 1.54,
      homePct: 39,
      drawPct: 26,
      awayPct: 35,
      homeName: "Paris Athletic",
      awayName: "Munich Red",
      scores: [
        { score: "1 : 1", prob: "11.2%" },
        { score: "2 : 1", prob: "9.4%" },
        { score: "1 : 2", prob: "8.9%" }
      ]
    },
    "national": {
      label: "Morocco XI vs Egypt XI",
      homeLambda: 1.85,
      awayLambda: 0.88,
      homePct: 58,
      drawPct: 25,
      awayPct: 17,
      homeName: "Morocco XI",
      awayName: "Egypt XI",
      scores: [
        { score: "1 : 0", prob: "14.6%" },
        { score: "2 : 0", prob: "13.5%" },
        { score: "2 : 1", prob: "11.1%" }
      ]
    }
  };

  var fixturePills = document.querySelectorAll("[data-fixture]");
  function renderFixture(key) {
    var data = fixtures[key] || fixtures.derby;
    var root = document.querySelector("[data-poisson-root]");
    if (!root) return;

    var homeName = root.querySelector("[data-p-home-name]");
    var awayName = root.querySelector("[data-p-away-name]");
    var homeVal = root.querySelector("[data-p-home-val]");
    var drawVal = root.querySelector("[data-p-draw-val]");
    var awayVal = root.querySelector("[data-p-away-val]");
    var homeBar = root.querySelector("[data-p-home-bar]");
    var drawBar = root.querySelector("[data-p-draw-bar]");
    var awayBar = root.querySelector("[data-p-away-bar]");
    var lambdaEl = root.querySelector("[data-p-lambda]");

    if (homeName) homeName.textContent = data.homeName;
    if (awayName) awayName.textContent = data.awayName;
    if (homeVal) homeVal.textContent = data.homePct + "%";
    if (drawVal) drawVal.textContent = data.drawPct + "%";
    if (awayVal) awayVal.textContent = data.awayPct + "%";
    if (homeBar) homeBar.style.width = data.homePct + "%";
    if (drawBar) drawBar.style.width = data.drawPct + "%";
    if (awayBar) awayBar.style.width = data.awayPct + "%";
    if (lambdaEl) lambdaEl.textContent = "xG " + data.homeLambda.toFixed(2) + " / " + data.awayLambda.toFixed(2);

    var slots = root.querySelectorAll("[data-score-slot]");
    slots.forEach(function (slot, idx) {
      var item = data.scores[idx];
      if (!item) return;
      var s = slot.querySelector("strong");
      var p = slot.querySelector("span");
      if (s) s.textContent = item.score;
      if (p) p.textContent = item.prob;
    });
  }

  fixturePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var key = pill.getAttribute("data-fixture") || "derby";
      fixturePills.forEach(function (p) {
        p.classList.toggle("is-active", p === pill);
      });
      renderFixture(key);
    });
  });

  if (fixturePills.length) {
    renderFixture("derby");
  }

  // 6. Competitions & Standings Region Filter
  var regionBtns = document.querySelectorAll("[data-region-filter]");
  var competitionRows = document.querySelectorAll("[data-region]");
  regionBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var region = btn.getAttribute("data-region-filter") || "all";
      regionBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      competitionRows.forEach(function (row) {
        var rowRegion = row.getAttribute("data-region");
        row.style.display = region === "all" || rowRegion === region ? "flex" : "none";
      });
    });
  });

  // 7. FAQ Accordion
  var faqButtons = document.querySelectorAll("[data-faq-trigger]");
  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 8. Client-side Support Composer (contact.html)
  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameVal = (document.getElementById("contact-name") || {}).value || "";
      var emailVal = (document.getElementById("contact-email") || {}).value || "";
      var topicVal = (document.getElementById("contact-topic") || {}).value || "General Support";
      var messageVal = (document.getElementById("contact-message") || {}).value || "";
      var deviceVal = (document.getElementById("contact-device") || {}).value || "";

      var subject = encodeURIComponent("[Yacine TV Score Support] " + topicVal);
      var body = encodeURIComponent(
        "Name: " + nameVal + "\n" +
        "Reply Email: " + emailVal + "\n" +
        "Device / iOS Version: " + deviceVal + "\n" +
        "Topic: " + topicVal + "\n\n" +
        messageVal
      );
      var mailtoHref = "mailto:l.aitfadil7392@uca.ac.ma?subject=" + subject + "&body=" + body;

      var notice = document.querySelector("[data-contact-notice]");
      var mailLink = document.querySelector("[data-contact-mailto]");
      if (mailLink) {
        mailLink.setAttribute("href", mailtoHref);
      }
      if (notice) {
        notice.classList.add("is-visible");
      }
      window.location.href = mailtoHref;
    });
  }
})();
