// Ganti foto utama kartu produk saat thumbnail varian diklik.
document.querySelectorAll('.product-variants').forEach(function (group) {
  var card = group.closest('.product-card');
  var main = card.querySelector('img.product-main');
  group.querySelectorAll('.variant-thumb').forEach(function (btn) {
    btn.addEventListener('click', function () {
      main.src = btn.dataset.src;
      main.alt = btn.dataset.alt;
      group.querySelectorAll('.variant-thumb').forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
    });
  });
});
