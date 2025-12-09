const products = [
  {
    id: 1,
    name: "Marie Biscuit",
    price: "₱35",
    category: "biscuits",
    supplier: "Bulan Grocery Supply",
    image: "https://i.imgur.com/bFGyLwO.jpg",
  },
  {
    id: 2,
    name: "Century Tuna",
    price: "₱50",
    category: "canned",
    supplier: "Tuna Masters PH",
    image: "https://i.imgur.com/EpD4Y9W.jpg",
  },
  {
    id: 3,
    name: "Lucky Me Pancit Canton",
    price: "₱12",
    category: "noodles",
    supplier: "Monde Nissin Distributor",
    image: "https://i.imgur.com/GxwCs3F.jpg",
  },
  {
    id: 4,
    name: "Zesto Orange Juice",
    price: "₱10",
    category: "beverages",
    supplier: "Zesto Corp Bulan",
    image: "https://i.imgur.com/Fx6fLtD.jpg",
  },
];

const grid = document.getElementById("productGrid");
const renderProducts = (list) => {
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button data-id="${p.id}">View Details</button>
    `;
    grid.appendChild(card);
  });
};
renderProducts(products);

document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter((p) => p.name.toLowerCase().includes(value));
  renderProducts(filtered);
});

document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.category;
    if (cat === "all") renderProducts(products);
    else renderProducts(products.filter((p) => p.category === cat));
  });
});

const modal = document.getElementById("productModal");
const closeBtn = document.getElementById("closeModal");
const proceedBtn = document.getElementById("proceedBtn");

document.addEventListener("click", (e) => {
  if (e.target.matches(".product-card button")) {
    const id = e.target.getAttribute("data-id");
    const prod = products.find((p) => p.id == id);
    document.getElementById("modalImage").src = prod.image;
    document.getElementById("modalName").textContent = prod.name;
    document.getElementById("modalSupplier").textContent = "Supplier: " + prod.supplier;
    document.getElementById("modalPrice").textContent = "Price: " + prod.price;
    modal.style.display = "flex";
  }
});

closeBtn.addEventListener("click", () => (modal.style.display = "none"));
proceedBtn.addEventListener("click", () => {
  const prodName = document.getElementById("modalName").textContent;
  const product = products.find((p) => p.name === prodName);
  localStorage.setItem("selected_product", JSON.stringify(product));
  window.location.href = "product-selection.html";
});

