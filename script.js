// ===== 네비게이션 =====
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// 스크롤 시 navbar 스타일 변경
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(26, 74, 107, 0.98)';
  } else {
    navbar.style.background = 'rgba(26, 74, 107, 0.95)';
  }
});

// ===== 예약 폼 =====
const roomPrices = {
  standard: { name: '오션뷰 스탠다드', weekday: 100000, weekend: 130000 },
  deluxe:   { name: '오션뷰 디럭스',   weekday: 150000, weekend: 190000 },
  family:   { name: '패밀리룸',         weekday: 200000, weekend: 250000 },
};

function isWeekend(date) {
  const d = date.getDay();
  return d === 5 || d === 6; // 금, 토
}

function calcNights() {
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  if (checkin && checkout) {
    const start = new Date(checkin);
    const end = new Date(checkout);
    if (end <= start) {
      document.getElementById('checkout').value = '';
      return;
    }
    updatePrice();
  }
}

function updatePrice() {
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const roomSel = document.querySelector('select');
  const roomVal = roomSel ? roomSel.value : '';

  if (!checkin || !checkout || !roomVal) {
    document.getElementById('priceSummary').style.display = 'none';
    return;
  }

  const start = new Date(checkin);
  const end = new Date(checkout);
  const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (nights <= 0) return;

  const room = roomPrices[roomVal];
  let total = 0;
  for (let i = 0; i < nights; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    total += isWeekend(d) ? room.weekend : room.weekday;
  }

  document.getElementById('summaryRoom').textContent = room.name;
  document.getElementById('summaryNights').textContent = `${nights}박`;
  document.getElementById('summaryPrice').textContent = total.toLocaleString() + '원';
  document.getElementById('priceSummary').style.display = 'block';
}

// 객실 select 이벤트
document.addEventListener('DOMContentLoaded', () => {
  const selects = document.querySelectorAll('select');
  if (selects[0]) {
    selects[0].addEventListener('change', updatePrice);
  }

  // 오늘 이전 날짜 비활성화
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('checkin').min = today;
  document.getElementById('checkout').min = today;

  document.getElementById('checkin').addEventListener('change', function() {
    document.getElementById('checkout').min = this.value;
    calcNights();
  });
});

function submitReservation(e) {
  e.preventDefault();
  alert('예약 신청이 완료되었습니다! 곧 연락드리겠습니다. 감사합니다 🌊');
  e.target.reset();
  document.getElementById('priceSummary').style.display = 'none';
}

// ===== 스크롤 애니메이션 =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  const animItems = document.querySelectorAll('.room-card, .intro-text, .intro-image, .location-item');
  animItems.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
