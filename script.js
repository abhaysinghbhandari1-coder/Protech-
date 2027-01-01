// Apne products yahan badlein. Photo lagani ho to img: "photo.jpg" add karein.
const products = [
  { id: 1, name: "Royal Chronograph", cat: "Watches", price: 24999, icon: "⌚" },
  { id: 2, name: "Midnight Classic", cat: "Watches", price: 18499, icon: "🕰️" },
  { id: 3, name: "Heritage Handbag", cat: "Bags", price: 12999, icon: "👜" },
  { id: 4, name: "Voyager Briefcase", cat: "Bags", price: 15999, icon: "💼" },
  { id: 5, name: "Oud Noir", cat: "Perfume", price: 6499, icon: "🧴" },
  { id: 6, name: "Jasmine Gold", cat: "Perfume", price: 4999, icon: "🌼" }
];

const $ = (s) => document.querySelector(s);
const money = (n) => "₹" + n.toLocaleString("en-IN");

let cat = "All";
let cart = {}; // { productId: quantity }
try { cart = JSON.parse(localStorage.getItem("aurum-cart")) || {}; } catch (e) {}

function renderProducts() {
  const q = $("#search").value.trim().toLowerCase();
  const list = products.filter(p =>
    (cat === "All" || p.cat === cat) && p.name.toLowerCase().includes(q));

  $("#grid").innerHTML = list.map(p => `
    <article class="card">
      <div class="art">${p.img ? `<img src="${p.img}" alt="${p.name}">` : p.icon}</div>
      <h3>${p.name}</h3>
      <p>${money(p.price)}</p>
      <button class="btn-line" data-add="${p.id}">Add to cart</button>
    </article>`).join("") || "<p>No products found. Try another search.</p>";
}

function renderCart() {
  let total = 0, count = 0;
  const rows = products.filter(p => cart[p.id]).map(p => {
    const qty = cart[p.id];
    total += p.price * qty;
    count += qty;
    return `
      <div class="item row">
        <div>${p.name}<br><small>${money(p.price)}</small></div>
        <div class="qty">
          <button data-id="${p.id}" data-step="-1" aria-label="Decrease">−</button>
          ${qty}
          <button data-id="${p.id}" data-step="1" aria-label="Increase">+</button>
        </div>
      </div>`;
  });
  $("#items").innerHTML = rows.join("") || "<p>Your cart is empty.</p>";
  $("#total").textContent = money(total);
  $("#count").textContent = count;
  try { localStorage.setItem("aurum-cart", JSON.stringify(cart)); } catch (e) {}
}

function change(id, step) {
  cart[id] = (cart[id] || 0) + step;
  if (cart[id] <= 0) delete cart[id];
  $("#msg").textContent = "";
  renderCart();
}

function toggleCart(open) {
  $("#cart").classList.toggle("open", open);
  $("#overlay").classList.toggle("open", open);
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.add) { change(b.dataset.add, 1); toggleCart(true); }
  if (b.dataset.step) change(b.dataset.id, Number(b.dataset.step));
  if (b.dataset.cat) {
    cat = b.dataset.cat;
    document.querySelectorAll("[data-cat]").forEach(x => x.classList.toggle("active", x === b));
    renderProducts();
  }
});

$("#search").addEventListener("input", renderProducts);
$("#cartBtn").addEventListener("click", () => toggleCart(true));
$("#close").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleCart(false); });
$("#checkout").addEventListener("click", () => {
  $("#msg").textContent = Object.keys(cart).length
    ? "Demo checkout: yahan payment gateway jodna hoga."
    : "Pehle cart mein koi product add karein.";
});

renderProducts();
renderCart();
