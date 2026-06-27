let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2500,
    cat: "audio",
    rating: 4.5,
    image: "wireless-head-phone.jpg"
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    price: 1800,
    cat: "audio",
    rating: 4.4,
    image: "blutooth-speaker.png"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 3500,
    cat: "watch",
    rating: 4.3,
    image: "smartphone.jpg"
  },
  {
    id: 4,
    name: "Phone Cover",
    price: 499,
    cat: "accessories",
    rating: 4.2,
    image: "phonecoverjpg.jpg"
  },
  {
    id: 5,
    name: "Fast Charger",
    price: 799,
    cat: "accessories",
    rating: 4.4,
    image: "fast-charger.jpg"
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 1200,
    cat: "accessories",
    rating: 4.6,
    image: "gaming-mouse.jpg"
  },
  {
    id: 7,
    name: "Android Phone",
    price: 15000,
    cat: "phone",
    rating: 4.5,
    image: "android-phone.jpg"
  },
  {
    id: 8,
    name: "Laptop Stand",
    price: 999,
    cat: "accessories",
    rating: 4.1,
    image: "laptop-stand.jpg"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

// Toast Message
function toast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.style.display = "block";

  setTimeout(() => {
    t.style.display = "none";
  }, 1500);
}

// Display Products
function displayProducts(list = products) {
  productList.innerHTML = "";

  list.forEach((p) => {
    productList.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}" class="product-img">

        <h3>${p.name}</h3>

        <p>⭐ ${p.rating}</p>

        <p>₹${p.price}</p>

        <button onclick="addToCart(${p.id})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

// Add To Cart
function addToCart(id) {
  let item = cart.find(c => c.id === id);

  if (item) {
    item.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  toast("Added to Cart");
  updateCart();
}

// Update Cart
function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {

    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <div>
        <h4>${item.name}</h4>

        <p>₹${item.price} × ${item.qty}</p>

        <button onclick="changeQty(${item.id},-1)">-</button>

        <button onclick="changeQty(${item.id},1)">+</button>

        <button onclick="removeItem(${item.id})">
          Remove
        </button>

        <hr>
      </div>
    `;
  });

  totalPrice.innerText = total;
  cartCount.innerText = count;

  localStorage.setItem("cart", JSON.stringify(cart));
}

// Change Quantity
function changeQty(id, value) {

  const item = cart.find(c => c.id === id);

  item.qty += value;

  if (item.qty <= 0) {
    removeItem(id);
    return;
  }

  updateCart();
}

// Remove Item
function removeItem(id) {

  cart = cart.filter(item => item.id !== id);

  updateCart();
}

// Search + Filter
function applyFilters() {

  const text = search.value.toLowerCase();
  const category = filter.value;

  const filtered = products.filter(product => {

    return (
      product.name.toLowerCase().includes(text) &&
      (category === "all" || product.cat === category)
    );

  });

  displayProducts(filtered);
}

search.addEventListener("input", applyFilters);
filter.addEventListener("change", applyFilters);

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}

// Checkout
function checkout() {

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Order placed successfully!\n\nTotal: ₹" + totalPrice.innerText);

  cart = [];

  updateCart();
}

// Initial Load
displayProducts();
updateCart();