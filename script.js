document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.addcart');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');

      let cartStr = localStorage.getItem('cart') || '';

      if (cartStr && !cartStr.endsWith(',')) {
        cartStr += ',';
      }
      cartStr += `${name}|${price}`;

      localStorage.setItem('cart', cartStr);

      alert(`${name} added to cart!`);
    });
  });
});
