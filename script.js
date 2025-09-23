// ==== 부트 래퍼: DOM 상태와 무관하게 항상 초기화(NEW) ====
(function boot() {
    const start = () => {
      console.log('[boot] init running'); // DEBUG
      initAnalytics();
      initScrollAnimations();
      initSmoothScroll();
      initHeaderScrollEffect();
      initFloatingNotes();
      initMobileMenu();
      initCtaTracking(); // CTA 트래킹
      initPhoneMockup();
      initScrollProgress();
    };
  
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  })();
  
  // --- 스크롤 애니메이션 ---
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
    document.querySelectorAll('.feature-card, .step, .section-title').forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }
  
  // --- 부드러운 스크롤 ---
  function initSmoothScroll() {
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = targetSection.offsetTop - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      });
    });
  }
  
  // --- 헤더 스크롤 효과 ---
  function initHeaderScrollEffect() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 100) {
        header.style.background = 'rgba(255,255,255,0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
      } else {
        header.style.background = 'rgba(255,255,255,0.95)';
        header.style.boxShadow = 'none';
      }
    });
  }
  
  // --- 떠다니는 음표 ---
  function initFloatingNotes() {
    document.querySelectorAll('.note').forEach((note, i) => {
      note.style.animationDelay = `${i * 1.5}s`;
      note.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
        this.style.transform = 'scale(1.2) rotate(15deg)';
        this.style.color = 'rgba(255,255,255,0.8)';
      });
      note.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
        this.style.transform = '';
        this.style.color = 'rgba(255,255,255,0.3)';
      });
    });
  }
  
  function initMobileMenu() { /* 필요 시 구현 */ }
  
  // --- 버튼 Ripple ---
  document.addEventListener('click', function(e) {
    const btn = e.target.classList?.contains('btn') ? e.target : e.target.closest?.('.btn');
    if (!btn) return;
    createRippleEffect(btn, e);
  });
  
  function createRippleEffect(button, event) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
  
  // Ripple CSS 주입
  const style = document.createElement('style');
  style.textContent = `
    .ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,0.6);transform:scale(0);animation:ripple .6s linear;pointer-events:none;}
    @keyframes ripple{to{transform:scale(4);opacity:0;}}
  `;
  document.head.appendChild(style);
  
  // --- 폰 목업 데모 ---
  function initPhoneMockup() {
    const phoneScreen = document.querySelector('.phone-screen');
    const recordingIndicator = document.querySelector('.recording-indicator');
    const practiceStats = document.querySelector('.practice-stats');
    if (!phoneScreen || !recordingIndicator || !practiceStats) return;
  
    let isRecording = false;
    phoneScreen.addEventListener('click', function() {
      isRecording = !isRecording;
      if (isRecording) {
        recordingIndicator.style.display = 'flex';
        practiceStats.style.display = 'flex';
        startRecordingSimulation();
      } else {
        recordingIndicator.style.display = 'none';
        practiceStats.style.display = 'none';
        stopRecordingSimulation();
      }
    });
  }
  function startRecordingSimulation() {
    const timeElement = document.querySelector('.stat-item span');
    let seconds = 0, minutes = 0;
    const timer = setInterval(() => {
      seconds++; if (seconds >= 60) { minutes++; seconds = 0; }
      if (timeElement) timeElement.textContent = `${minutes}분 ${seconds}초`;
    }, 1000);
    setTimeout(() => {
      clearInterval(timer);
      const phoneScreen = document.querySelector('.phone-screen');
      if (phoneScreen) phoneScreen.click();
    }, 10000);
  }
  function stopRecordingSimulation() {
    const phoneScreen = document.querySelector('.phone-screen');
    if (phoneScreen) {
      phoneScreen.style.transform = 'scale(0.95)';
      setTimeout(() => (phoneScreen.style.transform = 'scale(1)'), 200);
    }
  }
  
  // --- 스크롤 진행률 ---
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.style.cssText = `
      position:fixed;top:0;left:0;width:0%;height:3px;
      background:linear-gradient(45deg,#ff6b6b,#ffd93d);
      z-index:9999;transition:width .1s ease;
    `;
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const t = window.pageYOffset;
      const h = document.body.scrollHeight - window.innerHeight;
      bar.style.width = (t / h) * 100 + '%';
    });
  }
  
  // --- Hero 애니메이션 + 첫 page_view ---
  window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      heroTitle.style.opacity = '0';
      heroTitle.style.transform = 'translateY(30px)';
      heroTitle.style.transition = 'all .8s ease';
      setTimeout(() => {
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translateY(0)';
      }, 300);
    }
    trackPageView('landing'); // 수동 page_view
  });
  
  // ================= Analytics =================
  function initAnalytics() {
    const hasGA = typeof window.gtag === 'function' || typeof window.ga === 'function';
    window.__AKKI_ANALYTICS__ = { hasGA };
  }
  
  // page_view 수동 전송
  function trackPageView(name) {
    const title = name || document.title;
    const loc = window.location.href;
    const path = window.location.pathname + window.location.search;
  
    if (window.__AKKI_ANALYTICS__?.hasGA && typeof window.gtag === 'function') {
      gtag('event', 'page_view', {
        page_title: title,
        page_location: loc,
        page_path: path
      });
    } else if (typeof window.ga === 'function') {
      window.ga('send', 'pageview', path);
    } else {
      console.log('[Analytics] page_view', { title, path });
    }
  }
  
  // 범용 이벤트(보조)
  function trackEvent(name, params = {}) {
    if (window.__AKKI_ANALYTICS__?.hasGA && typeof window.gtag === 'function') {
      gtag('event', name, params);
    } else if (typeof window.ga === 'function') {
      window.ga('send', 'event', 'custom', name, JSON.stringify(params));
    } else {
      console.log('[Analytics]', { event: name, ...params });
    }
  }
  
  // === CTA → cta_click ===
    function initCtaTracking() {
        // 최근 전송 키/시간으로 중복 방지
        let last = { key: '', ts: 0 };
    
        document.addEventListener('click', (e) => {
        const cta = e.target.closest?.('[data-track="cta"]');
        if (!cta) return;
    
        // 기본 값
        const label = cta.getAttribute('data-cta') || 'unknown_cta';
        const location = cta.getAttribute('data-location') || 'default';
    
        // 1) 같은 요소(혹은 같은 라벨/위치)로 800ms 이내 중복 클릭 방지
        const key = `${label}|${location}`;
        const now = Date.now();
        if (last.key === key && now - last.ts < 800) {
            // console.debug('[cta] deduped', key);
            return;
        }
        last = { key, ts: now };
    
        // 2) 동일 버블링으로 두 번 들어오는 것 방지 (요소 플래그)
        if (cta.dataset.ctaTracked === '1') return;
        cta.dataset.ctaTracked = '1';
        setTimeout(() => { delete cta.dataset.ctaTracked; }, 1200);
    
        // 전송 (Debug 로그 포함)
        // console.log('[cta] send', { label, location });
        if (typeof window.gtag === 'function') {
            gtag('event', 'cta_click', {
            cta_label: label,
            cta_location: location,
            // 전환 직후 이동해도 유실 줄이기
            transport_type: 'beacon'
            });
        } else if (typeof window.ga === 'function') {
            window.ga('send', 'event', 'cta', 'cta_click', `${label}:${location}`);
        } else {
            console.log('[Analytics] cta_click', { cta_label: label, cta_location: location });
        }
        }, { capture: true }); // 캡처 단계에서 한 번만 처리
    }
  
  
  // --- 디바운스 ---
  function debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }
  const optimizedScrollHandler = debounce(() => {}, 10);
  window.addEventListener('scroll', optimizedScrollHandler);
  