// 1. Ambil Nama Tamu dari URL (?to=Nama+Tamu)
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get('to');
if (guestParam) {
  document.getElementById('guest-name').textContent = guestParam;
}

// 2. Fungsi Buka Undangan
const openBtn = document.getElementById('open-btn');
const coverScreen = document.getElementById('cover');
const mainContent = document.getElementById('main-content');

openBtn.addEventListener('click', () => {
  coverScreen.style.display = 'none';
  mainContent.classList.remove('hidden');
});

// 3. Hitung Mundur Acara
const targetDate = new Date('May 20, 2027 10:00:00').getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff > 0) {
    document.getElementById('days').textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('hours').textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById('minutes').textContent = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById('seconds').textContent = Math.floor((diff / 1000) % 60);
  }
}, 1000);

// 4. Salin Nomor Rekening
function copyText(elementId) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text);
  alert('Nomor rekening berhasil disalin: ' + text);
}

// 5. Tambah Ucapan & RSVP
const wishForm = document.getElementById('wish-form');
const wishList = document.getElementById('wish-list');

wishForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value;
  const status = document.getElementById('attendance').value;
  const msg = document.getElementById('wish-message').value;

  const item = document.createElement('div');
  item.className = 'wish-item';
  item.innerHTML = `<strong>${name}</strong> (${status})<p>${msg}</p>`;

  wishList.prepend(item);
  wishForm.reset();
});
// Pemutar Musik Otomatis & Tombol Kontrol
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');

document.getElementById('open-btn').addEventListener('click', () => audio.play());
musicBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());

// Animasi Muncul Saat Halaman Digulir
window.addEventListener('scroll', () => {
  document.querySelectorAll('.section-box').forEach(el => {
    el.classList.add('reveal');
    if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add('active');
  });
});
