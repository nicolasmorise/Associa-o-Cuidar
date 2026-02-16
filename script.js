const toggle = document.getElementById('menuToggle');
const close = document.getElementById('menuClose');
const menu = document.getElementById('mobileMenu');
new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween: 30,
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView:1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    },
  }
});

toggle.addEventListener('click', () => {
  menu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

close.addEventListener('click', () => {
  menu.classList.remove('open');
  document.body.style.overflow = '';
});

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


  document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

