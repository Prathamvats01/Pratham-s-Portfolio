/* ============================================================
   PRATHAM VATS — Portfolio Script
   Author  : Pratham Vats
   Version : 2.0.0
   ============================================================ */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────
     1. PARTICLE CANVAS
  ────────────────────────────────────────────── */
  function initParticles() {
    var canvas = document.getElementById('sc');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W, H, pts = [];

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function mkPt() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1 + 0.2,
        a: Math.random() * 0.5 + 0.15,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1
      };
    }

    function populate() {
      pts = [];
      for (var i = 0; i < 110; i++) pts.push(mkPt());
    }

    resize();
    populate();
    window.addEventListener('resize', function () { resize(); populate(); }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,229,255,' + (p.a * 0.38) + ')';
        ctx.fill();
      }
      // Connection lines
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var dx = pts[i].x - pts[j].x;
          var dy = pts[i].y - pts[j].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < 75) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(0,229,255,' + ((1 - d / 75) * 0.055) + ')';
            ctx.lineWidth = 0.5;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ──────────────────────────────────────────────
     2. NAVIGATION — sticky + active link
  ────────────────────────────────────────────── */
  function initNav() {
    var nav   = document.getElementById('nav');
    var btt   = document.getElementById('btt');
    var links = document.querySelectorAll('#navLinks a');

    window.addEventListener('scroll', function () {
      if (nav) nav.classList.toggle('stuck', window.scrollY > 55);
      if (btt) btt.classList.toggle('show',  window.scrollY > 400);
    }, { passive: true });

    // Highlight active section link
    if (window.IntersectionObserver) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) {
              a.classList.toggle('active',
                a.getAttribute('href') === '#' + en.target.id);
            });
          }
        });
      }, { threshold: 0.35, rootMargin: '-10% 0px -60% 0px' });

      document.querySelectorAll('section[id]').forEach(function (s) {
        obs.observe(s);
      });
    }

    // Back-to-top button
    if (btt) {
      btt.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ──────────────────────────────────────────────
     3. MOBILE MENU
  ────────────────────────────────────────────── */
  function initMobileMenu() {
    var hb  = document.getElementById('hb');
    var mdr = document.getElementById('mdr');
    var mov = document.getElementById('mov');
    if (!hb || !mdr || !mov) return;

    function closeMenu() {
      hb.classList.remove('open');
      mdr.classList.remove('open');
      mov.classList.remove('open');
      document.body.style.overflow = '';
    }

    function openMenu() {
      hb.classList.add('open');
      mdr.classList.add('open');
      mov.classList.add('open');
      document.body.style.overflow = 'hidden'; // prevent background scroll
    }

    hb.addEventListener('click', function () {
      mdr.classList.contains('open') ? closeMenu() : openMenu();
    });

    mov.addEventListener('click', closeMenu);

    // Close on nav link click
    mdr.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ──────────────────────────────────────────────
     4. SCROLL REVEAL
  ────────────────────────────────────────────── */
  function initReveal() {
    if (!window.IntersectionObserver) {
      // Fallback: show everything
      document.querySelectorAll('.r').forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.r').forEach(function (el) {
      // Hero elements are already visible via CSS; still observe to be safe
      obs.observe(el);
    });
  }

  /* ──────────────────────────────────────────────
     5. TYPEWRITER
  ────────────────────────────────────────────── */
  function initTypewriter() {
    var roles = [
      'Software Engineer · SDET',
      'Selenium · Playwright · Appium',
      'Python & AI/ML Developer',
      'CI/CD Pipeline Architect',
      'Data Quality Engineer',
      'OpenAI · LangChain · RAG'
    ];
    var el = document.getElementById('twt');
    if (!el) return;

    var idx = 0, ci = 0, deleting = false;

    function tick() {
      var cur = roles[idx];
      if (!deleting) {
        el.textContent = cur.slice(0, ++ci);
        if (ci === cur.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 65);
      } else {
        el.textContent = cur.slice(0, --ci);
        if (ci === 0) {
          deleting = false;
          idx = (idx + 1) % roles.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, 35);
      }
    }
    tick();
  }

  /* ──────────────────────────────────────────────
     6. TICKER
  ────────────────────────────────────────────── */
  function initTicker() {
    var words = [
      'Selenium','Appium','Playwright','TestNG','Pytest',
      'Java 17','Python 3.11','SQLAlchemy','Docker','Jenkins',
      'Azure DevOps','GitHub Actions','OpenAI API','LangChain',
      'RestAssured','Postman','JIRA','Databricks','Allure',
      'WCAG 2.1','Cucumber BDD','Page Object Model'
    ];
    var el = document.getElementById('tki');
    if (!el) return;
    // Duplicate for seamless loop
    el.innerHTML = words.concat(words).map(function (w) {
      return '<span class="tw">' + w + '</span><span class="ts">✦</span>';
    }).join('');
  }

  /* ──────────────────────────────────────────────
     7. ORBIT ANIMATION
  ────────────────────────────────────────────── */
  function initOrbit() {
    var wrap = document.getElementById('orbitWrap');
    if (!wrap) return;

    var groups = [
      { r: 60,  spd: 18, rev: false, items: [
          { e: '🐍', l: 'Python' }, { e: '☕', l: 'Java' },
          { e: '🎭', l: 'Playwright' }, { e: '📱', l: 'Appium' }
        ]
      },
      { r: 100, spd: 28, rev: true, items: [
          { e: '🌐', l: 'Selenium' }, { e: '⚗️', l: 'Pytest' },
          { e: '🔧', l: 'TestNG' }, { e: '🔗', l: 'Jenkins' },
          { e: '☁️', l: 'Azure' }
        ]
      },
      { r: 145, spd: 40, rev: false, items: [
          { e: '🤖', l: 'OpenAI' }, { e: '🐼', l: 'Pandas' },
          { e: '🐳', l: 'Docker' }, { e: '📊', l: 'Allure' },
          { e: '🔬', l: 'Postman' }
        ]
      }
    ];

    var styleEl = document.createElement('style');
    var css = '';

    groups.forEach(function (g, gi) {
      var rw = document.createElement('div');
      rw.className = 'orw';
      rw.style.cssText =
        'left:50%;top:50%;width:0;height:0;transform-origin:0 0;' +
        'animation:ORB' + gi + ' ' + g.spd + 's linear infinite ' +
        (g.rev ? 'reverse' : 'normal');
      css += '@keyframes ORB' + gi + '{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';

      var cnt = g.items.length;
      g.items.forEach(function (s, idx) {
        var angle = (idx / cnt) * Math.PI * 2;
        var x = g.r * Math.cos(angle);
        var y = g.r * Math.sin(angle);
        var el = document.createElement('div');
        el.className = 'oitem';
        el.style.cssText =
          'left:' + (x - 20) + 'px;top:' + (y - 20) + 'px;' +
          'animation:CNT' + gi + ' ' + g.spd + 's linear infinite ' +
          (g.rev ? 'normal' : 'reverse');
        css += '@keyframes CNT' + gi +
               '{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';
        el.innerHTML = '<span>' + s.e + '</span><span class="olbl">' + s.l + '</span>';
        rw.appendChild(el);
      });
      wrap.appendChild(rw);
    });

    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* ──────────────────────────────────────────────
     8. SKILL BARS + PILLS
  ────────────────────────────────────────────── */
  function initSkills() {
    var groups = [
      { t: 'Automation & Testing', g: 'g1', s: [
          ['Selenium WebDriver', 92], ['Playwright', 86],
          ['Appium (Android/iOS)', 84], ['TestNG', 90],
          ['Pytest', 88], ['RestAssured', 78]
        ]
      },
      { t: 'Languages & CI/CD', g: 'g2', s: [
          ['Python 3.x', 88], ['Java 17', 85], ['SQL', 78],
          ['Jenkins', 82], ['Azure DevOps', 80], ['GitHub Actions', 85]
        ]
      },
      { t: 'AI / ML & Data', g: 'g3', s: [
          ['OpenAI API', 78], ['LangChain', 72], ['Pandas / NumPy', 82],
          ['Prompt Engineering', 75], ['RAG Pipelines', 65]
        ]
      },
      { t: 'Tools & Platforms', g: 'g4', s: [
          ['Postman / Bruno', 84], ['JIRA / Agile', 85],
          ['Docker', 55], ['MySQL / SQL Server', 78],
          ['Azure Data Factory', 72]
        ]
      }
    ];

    var cont = document.getElementById('skillBars');
    if (!cont) return;

    groups.forEach(function (g) {
      var d = document.createElement('div');
      d.className = 'skg r';
      var html = '<div class="sgt">' + g.t + '</div>';
      g.s.forEach(function (sk) {
        html +=
          '<div class="skrow">' +
            '<span class="skn">' + sk[0] + '</span>' +
            '<div class="sktr"><div class="skf ' + g.g + '" data-pct="' + sk[1] + '"></div></div>' +
            '<span class="skp">' + sk[1] + '%</span>' +
          '</div>';
      });
      d.innerHTML = html;
      cont.appendChild(d);
    });

    // Animate bars on scroll-in
    if (window.IntersectionObserver) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll('.skf').forEach(function (bar, i) {
            setTimeout(function () {
              bar.style.width = bar.dataset.pct + '%';
            }, i * 55);
          });
          obs.unobserve(e.target);
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.skg').forEach(function (g) { obs.observe(g); });
    }

    // Design-pattern pills
    var patterns = [
      'Page Object Model','Factory Pattern','BDD / Cucumber',
      'Self-Healing Locators','Hybrid Framework','ThreadLocal Parallelism',
      'Data-Driven Testing','ETL Validation','YAML-Driven Config',
      'RAG Architecture','Fluent ResponseValidator','Agile / Scrum'
    ];
    var pp = document.getElementById('patternPills');
    if (pp) {
      pp.innerHTML = patterns.map(function (p) {
        return '<span class="pill">' + p + '</span>';
      }).join('');
    }

    // ATS keyword pills
    var ats = [
      'SDET','Automation Engineer','QA Engineer','Software Engineer',
      'Selenium','Playwright','Appium','TestNG','Pytest','Python','Java',
      'Jenkins','Azure DevOps','CI/CD','REST API Testing','Postman','SQL',
      'Docker','GitHub Actions','OpenAI API','LangChain','ISTQB CTFL',
      'Agile','Scrum','JIRA','ETL Testing','Data Quality','WCAG',
      'Accessibility Testing','Mobile Automation','Web Automation','API Testing'
    ];
    var ap = document.getElementById('atsPills');
    if (ap) {
      ap.innerHTML = ats.map(function (a) {
        return '<span class="ats-pill">' + a + '</span>';
      }).join('');
    }
  }

  /* ──────────────────────────────────────────────
     9. ANIMATED COUNTERS
  ────────────────────────────────────────────── */
  function initCounters() {
    function animateEl(el) {
      var target = parseInt(el.dataset.count, 10);
      var suffix = el.dataset.s || '';
      var isDecimal = el.dataset.dec === '1';
      var duration = 1000;
      var step = 16;
      var inc = target / (duration / step);
      var v = 0;
      var timer = setInterval(function () {
        v = Math.min(v + inc, target);
        el.textContent = isDecimal
          ? (v / 10).toFixed(1) + suffix
          : Math.floor(v) + suffix;
        if (v >= target) clearInterval(timer);
      }, step);
    }

    if (!window.IntersectionObserver) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll('[data-count]').forEach(animateEl);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.25 });

    document.querySelectorAll('.hstats, .mstats').forEach(function (el) {
      obs.observe(el);
    });
  }

  /* ──────────────────────────────────────────────
     10. CGPA RING
  ────────────────────────────────────────────── */
  function initCgpaRing() {
    var ring = document.getElementById('cgpaRing');
    if (!ring) return;
    var circ = 2 * Math.PI * 28;
    ring.setAttribute('stroke-dasharray',  circ);
    ring.setAttribute('stroke-dashoffset', circ);

    if (!window.IntersectionObserver) {
      ring.style.strokeDashoffset = circ - (8.6 / 10) * circ;
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          ring.style.strokeDashoffset = circ - (8.6 / 10) * circ;
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });

    var parent = ring.closest('.crw');
    if (parent) obs.observe(parent);
  }

  /* ──────────────────────────────────────────────
     11. TERMINAL TYPEWRITER
  ────────────────────────────────────────────── */
  function initTerminal() {
    var body = document.getElementById('termBody');
    if (!body) return;

    var lines = [
      ['cmd', 'whoami'],
      ['out', '▸ Pratham Vats  |  SDET · Python Dev · AI/ML Builder'],
      ['cmd', 'cat current_role.txt'],
      ['out', '▸ Software Engineer @ Gen Z Solutions, Pune — Dec 2024 – Present'],
      ['cmd', 'stats --summary'],
      ['out', '▸ 100+ scripts · 25+ DB tables · 70+ API scenarios · 5 databases'],
      ['cmd', 'ls open_source/'],
      ['out', '▸ self-healing-web-automation-framework'],
      ['out', '▸ api-db-testing-framework'],
      ['out', '▸ appium-mobile-automation-framework'],
      ['cmd', 'echo $STATUS'],
      ['out', '▸ Open to SDET · Automation · Python · AI/ML roles ✓']
    ];

    var i = 0;

    function next() {
      if (i >= lines.length) {
        var cur = document.createElement('span');
        cur.className = 'tcur';
        body.appendChild(cur);
        return;
      }
      var type = lines[i][0];
      var txt  = lines[i][1];
      i++;

      var row = document.createElement('div');
      if (type === 'cmd') {
        var prompt = document.createElement('span');
        prompt.className = 'tp';
        prompt.textContent = '~/sdet $ ';
        row.appendChild(prompt);
      }
      var span = document.createElement('span');
      span.className = type === 'cmd' ? 'tc' : 'to';
      row.appendChild(span);
      body.appendChild(row);

      var ci = 0;
      var delay = type === 'cmd' ? 38 : 8;

      (function typeLetter() {
        span.textContent += txt[ci++];
        body.scrollTop = body.scrollHeight;
        if (ci < txt.length) {
          setTimeout(typeLetter, delay);
        } else {
          setTimeout(next, type === 'cmd' ? 220 : 55);
        }
      })();
    }

    // Start with a small delay so it catches the eye on scroll
    setTimeout(next, 600);
  }

  /* ──────────────────────────────────────────────
     12. CONTACT FORM (Formspree AJAX)
  ────────────────────────────────────────────── */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    var btn  = document.getElementById('formBtn');
    var ok   = document.getElementById('formOk');
    var err  = document.getElementById('formErr');
    if (!form) return;

    function showMsg(el, msg) {
      ok.style.display  = 'none';
      err.style.display = 'none';
      if (msg) el.textContent = msg;
      el.style.display = 'block';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var email   = form.querySelector('[name="email"]').value.trim();
      var message = form.querySelector('[name="message"]').value.trim();
      var fname   = form.querySelector('[name="first_name"]').value.trim();

      // Client-side validation
      if (!fname) {
        showMsg(err, 'Please enter your first name.');
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMsg(err, 'Please enter a valid email address.');
        return;
      }
      if (!message) {
        showMsg(err, 'Please write a message before sending.');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Sending…';
      ok.style.display  = 'none';
      err.style.display = 'none';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            showMsg(ok, '✓ Message sent! I\'ll reply within 24 hours.');
            form.reset();
          } else {
            res.json().then(function (data) {
              var msg = (data.errors && data.errors.map(function(e){ return e.message; }).join(', '))
                || 'Something went wrong. Email me directly: prathamvats94@gmail.com';
              showMsg(err, msg);
            }).catch(function () {
              showMsg(err, 'Something went wrong. Email me at prathamvats94@gmail.com');
            });
          }
        })
        .catch(function () {
          showMsg(err, 'Network error. Please email me at prathamvats94@gmail.com');
        })
        .finally(function () {
          btn.disabled = false;
          btn.textContent = 'Send Message →';
        });
    });
  }

  /* ──────────────────────────────────────────────
     INIT ALL
  ────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    try { initParticles();    } catch(e) { console.warn('[particles]',    e); }
    try { initNav();          } catch(e) { console.warn('[nav]',          e); }
    try { initMobileMenu();   } catch(e) { console.warn('[mobileMenu]',   e); }
    try { initReveal();       } catch(e) { console.warn('[reveal]',       e); }
    try { initTypewriter();   } catch(e) { console.warn('[typewriter]',   e); }
    try { initTicker();       } catch(e) { console.warn('[ticker]',       e); }
    try { initOrbit();        } catch(e) { console.warn('[orbit]',        e); }
    try { initSkills();       } catch(e) { console.warn('[skills]',       e); }
    try { initCounters();     } catch(e) { console.warn('[counters]',     e); }
    try { initCgpaRing();     } catch(e) { console.warn('[cgpaRing]',     e); }
    try { initTerminal();     } catch(e) { console.warn('[terminal]',     e); }
    try { initContactForm();  } catch(e) { console.warn('[contactForm]',  e); }
  });

})();
