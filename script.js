// DOM이 로드되면 실행
document.addEventListener('DOMContentLoaded', function() {
    // 분석/트래킹 초기화
    initAnalytics();
    // 스크롤 애니메이션
    initScrollAnimations();
    
    // 부드러운 스크롤
    initSmoothScroll();
    
    // 헤더 스크롤 효과
    initHeaderScrollEffect();
    
    // 떠다니는 음표 애니메이션
    initFloatingNotes();
    
    // 모바일 메뉴 (필요시)
    initMobileMenu();
    
    // CTA 클릭 트래킹
    initCtaTracking();
});

// 스크롤 애니메이션 초기화
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 애니메이션할 요소들 선택
    const animatedElements = document.querySelectorAll('.feature-card, .step, .section-title');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 부드러운 스크롤 초기화
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 헤더 스크롤 효과
function initHeaderScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollY = currentScrollY;
    });
}

// 떠다니는 음표 애니메이션
function initFloatingNotes() {
    const notes = document.querySelectorAll('.note');
    
    notes.forEach((note, index) => {
        // 각 음표에 다른 애니메이션 지연시간 설정
        note.style.animationDelay = `${index * 1.5}s`;
        
        // 마우스 호버 효과
        note.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.2) rotate(15deg)';
            this.style.color = 'rgba(255, 255, 255, 0.8)';
        });
        
        note.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
            this.style.color = 'rgba(255, 255, 255, 0.3)';
        });
    });
}

// 모바일 메뉴 초기화 (필요시 확장)
function initMobileMenu() {
    // 모바일에서 네비게이션 메뉴 토글 기능
    // 현재는 기본 네비게이션만 구현
}

// 버튼 클릭 효과
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
        const button = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        
        // 리플 효과 생성
        createRippleEffect(button, e);
    }
});

// 리플 효과 생성 함수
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
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// CSS에 리플 효과 스타일 추가
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 폰 목업 인터랙션
function initPhoneMockup() {
    const phoneScreen = document.querySelector('.phone-screen');
    const recordingIndicator = document.querySelector('.recording-indicator');
    const practiceStats = document.querySelector('.practice-stats');
    
    if (phoneScreen && recordingIndicator && practiceStats) {
        // 녹음 시뮬레이션
        let isRecording = false;
        let recordingTime = 0;
        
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
}

// 녹음 시뮬레이션 시작
function startRecordingSimulation() {
    const timeElement = document.querySelector('.stat-item span');
    let seconds = 0;
    let minutes = 0;
    
    const timer = setInterval(() => {
        seconds++;
        if (seconds >= 60) {
            minutes++;
            seconds = 0;
        }
        
        if (timeElement) {
            timeElement.textContent = `${minutes}분 ${seconds}초`;
        }
    }, 1000);
    
    // 10초 후 자동으로 녹음 중지 (데모용)
    setTimeout(() => {
        clearInterval(timer);
        const phoneScreen = document.querySelector('.phone-screen');
        if (phoneScreen) {
            phoneScreen.click();
        }
    }, 10000);
}

// 녹음 시뮬레이션 중지
function stopRecordingSimulation() {
    // 녹음 중지 시 애니메이션 효과
    const phoneScreen = document.querySelector('.phone-screen');
    if (phoneScreen) {
        phoneScreen.style.transform = 'scale(0.95)';
        setTimeout(() => {
            phoneScreen.style.transform = 'scale(1)';
        }, 200);
    }
}

// 폰 목업 초기화
initPhoneMockup();

// 스크롤 진행률 표시 (선택사항)
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(45deg, #ff6b6b, #ffd93d);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// 스크롤 진행률 초기화
initScrollProgress();

// 키보드 네비게이션 지원
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // ESC 키로 모달이나 메뉴 닫기 (필요시)
    }
});

// 페이지 로드 완료 후 추가 애니메이션
window.addEventListener('load', function() {
    // 페이지 로드 완료 후 실행할 애니메이션들
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        heroTitle.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    // 첫 화면 페이지뷰 트래킹
    trackPageView('landing');
});

// 간단한 분석 유틸리티
function initAnalytics() {
    // GA가 존재하면 사용하고, 없으면 console로 폴백
    const hasGA = typeof window.gtag === 'function' || typeof window.ga === 'function';
    window.__AKKI_ANALYTICS__ = { hasGA };
    // UTM 등 추후 확장 가능
}

function trackPageView(name) {
    const payload = { type: 'page_view', name, ts: Date.now() };
    if (window.__AKKI_ANALYTICS__ && window.__AKKI_ANALYTICS__.hasGA && typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', { page_title: name });
    } else if (typeof window.ga === 'function') {
        window.ga('send', 'pageview', name);
    } else {
        console.log('[Analytics]', payload);
    }
}

function trackEvent(category, action, label) {
    const payload = { type: 'event', category, action, label, ts: Date.now() };
    if (window.__AKKI_ANALYTICS__ && window.__AKKI_ANALYTICS__.hasGA && typeof window.gtag === 'function') {
        window.gtag('event', action, { event_category: category, event_label: label });
    } else if (typeof window.ga === 'function') {
        window.ga('send', 'event', category, action, label);
    } else {
        console.log('[Analytics]', payload);
    }
}

function initCtaTracking() {
    document.addEventListener('click', function(e) {
        const cta = e.target.closest('[data-track="cta"]');
        if (!cta) return;
        const label = cta.getAttribute('data-cta') || 'unknown_cta';
        trackEvent('cta', 'click', label);
    });
}

// 성능 최적화를 위한 디바운스 함수
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 스크롤 이벤트 최적화
const optimizedScrollHandler = debounce(() => {
    // 스크롤 관련 최적화된 로직
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);