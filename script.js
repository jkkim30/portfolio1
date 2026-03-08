(function () {
  'use strict';

  // 모바일 네비게이션 토글
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // 네비 링크 클릭 시 메뉴 닫기 (모바일)
    var navLinks = nav.querySelectorAll('a');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', '메뉴 열기');
        document.body.style.overflow = '';
      });
    });
  }

  // Contact 폼 제출
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name').value.trim();
      var email = form.querySelector('#email').value.trim();
      var message = form.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        alert('모든 필드를 입력해 주세요.');
        return;
      }

      // 실제 백엔드가 없으므로 시뮬레이션
      alert('메시지가 전송되었습니다. (데모)');
      form.reset();
    });
  }

  // 스크롤 시 헤더 배경 강조 (선택)
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(15, 15, 18, 0.95)';
      } else {
        header.style.background = 'rgba(15, 15, 18, 0.85)';
      }
    });
  }
})();
