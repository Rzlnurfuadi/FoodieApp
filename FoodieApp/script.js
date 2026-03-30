const btnPesan = document.querySelector('.banner-btn'); //salah penyebutan yang awalnya banner-buttons jadi banner-btn sehingga tidak terbaca.

btnPesan.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Promo aktif! Ongkir gratis untuk pesanan pertama Anda.');
});


const judulBanner = document.getElementById('promo-heading'); //karena tidak memiliki id promo-heading pada file html.

judulBanner.innerText = '🎉 Promo Spesial Hari Ini!';


const cards = document.querySelectorAll('.restaurant-card'); //salah pengetikan restaurant-card yang awalnya restaurant-cards sehingga tidak terbaca.

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
} //menghilangkan "=" karena total sudah dideklarasikan dengan nilai awal 0 sehingga hanya perlu ditambah 1 setiap iterasi.

console.log('Jumlah restoran: ' + total);


const categories = document.querySelectorAll('.category-item');

categories.forEach(function(item) {
  item.addEventListener('click', function() {

    categories.forEach(function(el) {
      el.classList.remove('active');
    });

    item.classList.add('active');

  });
});


const searchInput = document.querySelector('.search-input');

searchInput.addEventListener('input', function() {

  const keyword = searchInput.value.toLowerCase();

  cards.forEach(function(card) {

    const nama = card.querySelector('h3').innerText.toLowerCase();

    if (nama.includes(keyword)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }

  });

});


const namaInput = document.getElementById('nama-reviewer');
const ulasanInput = document.getElementById('isi-ulasan');
const btnKirim = document.getElementById('btn-kirim-ulasan');
const pesan = document.getElementById('pesan-ulasan');

btnKirim.addEventListener('click', function() {

  const nama = namaInput.value.trim();
  const ulasan = ulasanInput.value.trim();

  if (nama === '') {
    pesan.textContent = 'Nama tidak boleh kosong!';
    pesan.style.color = '#ef4444';
    return;
  }

  if (ulasan === '') {
    pesan.textContent = 'Ulasan tidak boleh kosong!';
    pesan.style.color = '#ef4444';
    return;
    }
});