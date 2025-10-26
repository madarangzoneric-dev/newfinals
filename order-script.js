// ✅ order-script.js (NA-AYOS NA VERSION)
document.addEventListener('DOMContentLoaded', () => {

  const menuGrid = document.getElementById('menuGrid');
  const orderModal = document.getElementById('orderModal');
  const cartModal = document.getElementById('cartModal');
  const closeOrderModal = document.getElementById('closeOrderModal');
  const closeCartModal = document.getElementById('closeCartModal');
  // Tinanggal ang cartIcon dito dahil gagamit tayo ng event delegation
  const cartCount = document.getElementById('cartCount');
  const addToCartBtn = document.getElementById('addToCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const signInModal = document.getElementById('signInModal');

  let cart = [];
  let currentProduct = {};

  function getCartKey() {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    return user ? `ericsonCart_${user.username}` : null;
  }

  function loadCart() {
    const key = getCartKey();
    if (!key) return;
    const saved = localStorage.getItem(key);
    cart = saved ? JSON.parse(saved) : [];
    updateCartIcon();
  }

  function saveCart() {
    const key = getCartKey();
    if (!key) return;
    localStorage.setItem(key, JSON.stringify(cart));
  }

  function updateCartIcon() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Updated to handle dynamic cart count element
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) cartCountEl.textContent = totalItems;
  }

  function openOrderModal(product) {
    currentProduct = product;
    document.getElementById('modalImg').src = product.img;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalPrice').textContent = `₱${product.price.toFixed(2)}`;
    document.getElementById('quantity').value = 1;
    orderModal.style.display = 'flex';
  }

  function addToCart() {
    const quantity = parseInt(document.getElementById('quantity').value);
    const existing = cart.find(item => item.name === currentProduct.name);
    if (existing) existing.quantity += quantity;
    else cart.push({ ...currentProduct, quantity });

    saveCart();
    updateCartIcon();
    orderModal.style.display = 'none';
    alert(`${quantity} x ${currentProduct.name} added to cart!`);
  }

  function displayCart() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      alert('Please sign in to view your cart.');
      signInModal.style.display = 'flex';
      return;
    }

    cartItemsList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p>Your cart is empty.</p>';
    } else {
      cart.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>₱${item.price.toFixed(2)} x ${item.quantity}</p>
          </div>
          <p class="price">₱${(item.price * item.quantity).toFixed(2)}</p>
          <button class="btn btn-secondary remove-item" data-name="${item.name}">Remove</button>
        `;
        cartItemsList.appendChild(div);
        total += item.price * item.quantity;
      });

      document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.name;
          cart = cart.filter(i => i.name !== name);
          saveCart();
          updateCartIcon();
          displayCart();
        });
      });
    }

    cartTotal.textContent = `₱${total.toFixed(2)}`;
    cartModal.style.display = 'flex';
  }

  // BAGONG checkout function
async function checkout() { // Ginawang async
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
      alert('Please sign in first.');
      signInModal.style.display = 'flex';
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // --- ITO ANG BAGONG LOGIC PARA MAG-SAVE SA DATABASE ---
    try {
        const orderData = {
            user_id: loggedInUser.id,
            total_price: total,
            order_details: cart // Ise-save ang buong cart array
        };
        const { error } = await supabaseClient.from('orders').insert([orderData]);
        if (error) throw error;

        // Tuloy pa rin ang loyalty points logic
        const earnedPoints = Math.floor(total / 100);
        const pointsKey = `ericsonPoints_${loggedInUser.username}`;
        const currentPoints = parseInt(localStorage.getItem(pointsKey)) || 0;
        localStorage.setItem(pointsKey, currentPoints + earnedPoints);

        alert(`Thank you for your order! It has been recorded. You earned ${earnedPoints} loyalty points ⭐`);
        
        cart = [];
        saveCart();
        updateCartIcon();
        cartModal.style.display = 'none';

        setTimeout(() => location.reload(), 500);

    } catch (err) {
        alert('An error occurred during checkout: ' + err.message);
    }
}
  
  // === ITO ANG MAHALAGANG PAGBABAGO PARA GUMANA LAGI ANG CART ICON ===
  // Ginamit natin ang 'document.body' para makinig sa clicks.
  // Titingnan nito kung ang pinindot na element ay ang #cartIcon o anak nito.
  // Gumagana ito kahit na ang cart icon ay ginawa ulit ng ibang script.
  // --- PALITAN MO NG ITO ---
document.body.addEventListener('click', function(event) {
    // Pinalitan na natin para sa buong container siya makinig
    if (event.target.closest('#cartContainer')) { 
        displayCart();
    }
});


  if (menuGrid) {
    menuGrid.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-order')) {
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (!loggedInUser) {
          alert('Please sign in or create an account before ordering.');
          signInModal.style.display = 'flex';
          return;
        }

        const card = e.target.closest('.product-card');
        const product = {
          name: card.dataset.name,
          price: parseFloat(card.dataset.price),
          img: card.dataset.img
        };
        openOrderModal(product);
      }
    });
  }

  if (addToCartBtn) addToCartBtn.addEventListener('click', addToCart);
  // Tinanggal ang original na cartIcon click listener dito.
  if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
  if (closeOrderModal) closeOrderModal.addEventListener('click', () => orderModal.style.display = 'none');
  if (closeCartModal) closeCartModal.addEventListener('click', () => cartModal.style.display = 'none');

  window.addEventListener('click', (e) => {
    if (e.target === orderModal) orderModal.style.display = 'none';
    if (e.target === cartModal) cartModal.style.display = 'none';
  });

  loadCart();
});