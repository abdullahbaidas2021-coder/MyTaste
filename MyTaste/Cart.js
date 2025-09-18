  const cartItems = [];

  function addToCart(itemName, price) {
    cartItems.push({ name: itemName, price: price });
    updateCartDisplay();
  }

  function updateCartDisplay() {
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = '';
    cartItems.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `${item.name} <span>${item.price} SAR</span>`;
      cartList.appendChild(li);
    });
  }
