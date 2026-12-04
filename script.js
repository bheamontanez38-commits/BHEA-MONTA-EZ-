
// =====================================
// FASHION WORLD - WEBSITE JAVASCRIPT
// =====================================

const products = [
  {
    id: 1,
    name: "Elegant Floral Dress",
    category: "Dresses",
    price: 850,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
    description: "A beautiful floral dress perfect for parties, celebrations, and special occasions. Designed for a lovely and elegant look."
  },
  {
    id: 2,
    name: "Casual Summer Dress",
    category: "Dresses",
    price: 750,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
    description: "A comfortable summer outfit with a fresh and stylish appearance. Perfect for casual outings and vacations."
  },
  {
    id: 3,
    name: "Premium Fashion Top",
    category: "Tops",
    price: 450,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
    description: "A versatile fashion top that pairs beautifully with jeans, skirts, and trousers."
  },
  {
    id: 4,
    name: "Classic White Blouse",
    category: "Tops",
    price: 550,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600",
    description: "A timeless blouse for a clean and polished appearance. Suitable for casual and semi-formal occasions."
  },
  {
    id: 5,
    name: "Classic Denim Jeans",
    category: "Bottoms",
    price: 750,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
    description: "Trendy denim jeans that provide a casual look and are easy to match with different tops."
  },
  {
    id: 6,
    name: "Chic Fashion Skirt",
    category: "Bottoms",
    price: 600,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600",
    description: "A stylish skirt for creating fashionable outfits. Great for everyday wear and special gatherings."
  },
  {
    id: 7,
    name: "Elegant Handbag",
    category: "Bags",
    price: 950,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    description: "A fashionable handbag with a versatile design for carrying your everyday essentials."
  },
  {
    id: 8,
    name: "Mini Shoulder Bag",
    category: "Bags",
    price: 650,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    description: "A compact and stylish shoulder bag for casual outings and everyday activities."
  },
  {
    id: 9,
    name: "Classic Fashion Heels",
    category: "Shoes",
    price: 1100,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
    description: "Elegant footwear that completes your outfit for formal events and special occasions."
  },
  {
    id: 10,
    name: "Casual Sneakers",
    category: "Shoes",
    price: 1200,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Comfortable and fashionable sneakers for everyday activities and casual outfits."
  },
  {
    id: 11,
    name: "Fashion Sunglasses",
    category: "Accessories",
    price: 350,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "A fashionable accessory that adds a finishing touch to your everyday look."
  },
  {
    id: 12,
    name: "Elegant Accessories",
    category: "Accessories",
    price: 250,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600",
    description: "Beautiful accessories that complement your outfits for casual and formal occasions."
  }
];

// =====================================
// PRODUCT DISPLAY
// =====================================

let cart = JSON.parse(localStorage.getItem("fashionCart") || "[]");

function displayProducts() {
  const grid = document.getElementById("productsGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <span class="category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">₱${product.price.toLocaleString("en-PH")}</div>
        <div class="card-actions">
          <button onclick="viewProduct(${product.id})">Details</button>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.getElementById("searchInput")
  .addEventListener("input", displayProducts);

document.getElementById("categoryFilter")
  .addEventListener("change", displayProducts);

// =====================================
// PRODUCT DETAILS
// =====================================

function viewProduct(id) {
  const product = products.find(p => p.id === id);

  document.getElementById("productDetails").innerHTML = `
    <img class="details-image" src="${product.image}" alt="${product.name}">
    <p class="category">${product.category}</p>
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <h3 class="price">₱${product.price.toLocaleString("en-PH")}</h3>
    <button class="primary-btn" onclick="addToCart(${product.id}); closeProduct();">
      Add to Shopping Cart
    </button>
  `;

  document.getElementById("productModal").classList.add("show");
}

function closeProduct() {
  document.getElementById("productModal").classList.remove("show");
}

// =====================================
// SHOPPING CART
// =====================================

function saveCart() {
  localStorage.setItem("fashionCart", JSON.stringify(cart));
  updateCart();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  alert(product.name + " added to cart!");
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;

  const container = document.getElementById("cartItems");
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your shopping cart is empty.</p>";
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      total += product.price * item.quantity;

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <b>${product.name}</b>
            <p>₱${product.price.toLocaleString("en-PH")}</p>
            <p>Quantity: ${item.quantity}</p>
            <button onclick="changeQuantity(${item.id}, -1)">−</button>
            <button onclick="changeQuantity(${item.id}, 1)">+</button>
            <button onclick="removeItem(${item.id})">Remove</button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cartTotal").textContent =
    total.toLocaleString("en-PH");
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
  document.getElementById("cartOverlay").style.display =
    document.getElementById("cartPanel").classList.contains("active")
      ? "block" : "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (sessionStorage.getItem("fashionLoggedIn") !== "true") {
    alert("Please login before proceeding to checkout.");
    openAuth();
    return;
  }

  alert(
    "Thank you for shopping at Fashion World!\n\n" +
    "This is a student project demonstration. " +
    "Real orders and payments are not yet connected."
  );
}

// =====================================
// LOGIN AND REGISTRATION DEMO
// =====================================

let registerMode = false;

// Demo accounts exist only during this browser session.
// Do not use real passwords in this front-end project.

function openAuth() {
  document.getElementById("authModal").classList.add("show");
}

function closeAuth() {
  document.getElementById("authModal").classList.remove("show");
}

function switchAuth() {
  registerMode = !registerMode;

  document.getElementById("authHeading").textContent =
    registerMode ? "Create Your Account" : "Login";

  document.getElementById("authSubmit").textContent =
    registerMode ? "Register" : "Login";

  document.getElementById("switchAuth").textContent =
    registerMode ? "Back to Login" : "Register Here";

  document.getElementById("authStatus").textContent = "";
}

document.getElementById("authForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("authUsername").value.trim();
  const password = document.getElementById("authPassword").value;
  const status = document.getElementById("authStatus");

  let users = JSON.parse(
    sessionStorage.getItem("fashionDemoUsers") || "[]"
  );

  if (registerMode) {
    if (users.some(user => user.username === username)) {
      status.textContent = "Username already exists.";
      return;
    }

    users.push({ username, password });

    sessionStorage.setItem("fashionDemoUsers", JSON.stringify(users));

    status.textContent = "Registration successful! You can now login.";
    registerMode = false;

    document.getElementById("authHeading").textContent = "Login";
    document.getElementById("authSubmit").textContent = "Login";
    document.getElementById("switchAuth").textContent = "Register Here";

    this.reset();
    return;
  }

  const user = users.find(
    item => item.username === username && item.password === password
  );

  if (!user) {
    status.textContent = "Incorrect username or password.";
    return;
  }

  sessionStorage.setItem("fashionLoggedIn", "true");
  sessionStorage.setItem("fashionUsername", username);

  status.textContent = "Welcome to Fashion World!";

  updateAccount();

  setTimeout(() => {
    closeAuth();
    this.reset();
  }, 700);
});

function updateAccount() {
  const loggedIn =
    sessionStorage.getItem("fashionLoggedIn") === "true";

  document.getElementById("loginButton").hidden = loggedIn;
  document.getElementById("logoutButton").hidden = !loggedIn;
}

function logout() {
  sessionStorage.removeItem("fashionLoggedIn");
  sessionStorage.removeItem("fashionUsername");

  updateAccount();

  alert("You have successfully logged out!");
}

// =====================================
// CONTACT FORM
// =====================================

document.getElementById("contactForm")
  .addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const status = document.getElementById("contactStatus");

    if (!name || !email || !subject || !message) {
      status.textContent = "Please complete all fields.";
      return;
    }

    status.textContent =
      "Thank you, " + name +
      "! Your message is ready. Connect an email service to deliver it.";

    this.reset();
});

// =====================================
// MOBILE NAVIGATION
// =====================================

document.getElementById("menuToggle")
  .addEventListener("click", function() {
    document.getElementById("navbar").classList.toggle("open");
  });

document.querySelectorAll("#navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navbar").classList.remove("open");
  });
});

// =====================================
// INITIALIZE WEBSITE
// =====================================

displayProducts();
updateCart();
updateAccount();
