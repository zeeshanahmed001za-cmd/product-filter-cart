// Storing the product
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "electronics",
  },
  {
    id: 2,
    name: "Mouse",
    price: 800,
    category: "electronics",
  },
  {
    id: 3,
    name: "Keyboard",
    price: 2000,
    category: "electronics",
  },
  {
    id: 4,
    name: "Monitor",
    price: 12000,
    category: "electronics",
  },
  {
    id: 5,
    name: "Headphones",
    price: 3000,
    category: "electronics",
  },
  {
    id: 6,
    name: "T-Shirt",
    price: 1000,
    category: "clothing",
  },
  {
    id: 7,
    name: "Jeans",
    price: 2500,
    category: "clothing",
  },
  {
    id: 8,
    name: "Jacket",
    price: 4000,
    category: "clothing",
  },
  {
    id: 9,
    name: "Sneakers",
    price: 3500,
    category: "clothing",
  },
  {
    id: 10,
    name: "Backpack",
    price: 1800,
    category: "accessories",
  },
  {
    id: 11,
    name: "Watch",
    price: 5000,
    category: "accessories",
  },
  {
    id: 12,
    name: "Sunglasses",
    price: 1500,
    category: "accessories",
  },
  {
    id: 13,
    name: "Coffee Mug",
    price: 500,
    category: "home",
  },
  {
    id: 14,
    name: "Desk Lamp",
    price: 1200,
    category: "home",
  },
  {
    id: 15,
    name: "Water Bottle",
    price: 700,
    category: "home",
  },
];

let cart = [];

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const productContainer = document.querySelector("#products");

// Rendering Products
function renderProducts(products) {
  productContainer.innerHTML = "";

  products.forEach((product) => {
    const productElement = document.createElement("div");
    productElement.classList.add("product");

    productElement.innerHTML = `
    <h2>${product.name}</h2>
    <p>${product.price}</p>
    <p>${product.category}</p>
    <button class = "addCart" data-id="${product.id}">Add🛒</button>
    `;
    productContainer.append(productElement);
  });
}
renderProducts(products);

// filtering products
function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categorySelect.value;

  //filter through search
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(searchValue);
    // filter through category using 2 conditions
    const matchCategory =
      categoryValue === "all" || product.category === categoryValue;

    return matchSearch && matchCategory;
  });
  renderProducts(filteredProducts);
}

// React to User Input

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
// Cart logic
function findItem(productId) {
  return cart.find((item) => item.id === productId);
}
productContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("addCart")) {
    const productId = Number(event.target.dataset.id);

    const product = products.find((product) => product.id === productId);

    const existingItem = findItem(productId);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }
    console.log(JSON.stringify(cart, null, 2));

    renderCart();
  }
});
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

function renderCart() {
  cartItems.innerHTML = "";

  cart.forEach((item) => {
    const cartElement = document.createElement("div");

    cartElement.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: ₹${item.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <p>Sub Totals: ${calculateSubtotal(item)}</p>

      <button class="decreaseCart" data-id="${item.id}">−</button>
      <button class="increaseCart" data-id="${item.id}">+</button>
      <button class="removeCart" data-id="${item.id}">Remove</button>
`;

    cartItems.append(cartElement);
  });
  cartTotal.textContent = calculateTotals();
}

function removeItem(productId) {
  // Keep items whose ID is NOT equal to productId.
  cart = cart.filter((item) => item.id !== productId);
}
// Increasing and Decreasing
function increaseQuantity(productId) {
  const item = findItem(productId);

  if (item) {
    item.quantity++;
  }
}

function decreaseQuantity(productId) {
  const item = findItem(productId);

  if (!item) return;
  item.quantity--;
  if (item.quantity < 1) {
    removeItem(productId);
  }
}

cartItems.addEventListener("click", (event) => {
  const productId = Number(event.target.dataset.id);

  if (event.target.classList.contains("increaseCart")) {
    increaseQuantity(productId);
  }

  if (event.target.classList.contains("decreaseCart")) {
    decreaseQuantity(productId);
  }

  if (event.target.classList.contains("removeCart")) {
    removeItem(productId);
  }

  renderCart();
});
renderCart();
// sub totals
function calculateSubtotal(item) {
  return item.price * item.quantity;
}
function calculateTotals() {
  return cart.reduce((total, item) => {
    return total + calculateSubtotal(item);
  }, 0);
}
