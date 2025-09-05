// ==== TOGGLE NAVBAR ====
const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#saladbuah-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// ==== MODAL ELEMENTS ====
const searchBtn = document.getElementById("search");
const cartBtn = document.getElementById("shopping-cart");
const searchModal = document.getElementById("searchModal");
const cartModal = document.getElementById("cartModal");
const closeBtns = document.querySelectorAll(".close");

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cart-count");

let cart = [];

// ==== MODAL PENCARIAN ====
searchBtn.onclick = (e) => {
  e.preventDefault();
  searchModal.style.display = "flex";
  searchInput.value = "";
  searchResults.innerHTML = "";
  searchInput.focus();
};

// ==== MODAL KERANJANG ====
cartBtn.onclick = (e) => {
  e.preventDefault();
  cartModal.style.display = "flex";
};

// ==== CLOSE ALL MODALS ====
closeBtns.forEach((btn) => {
  btn.onclick = () => {
    cartModal.style.display = "none";
    searchModal.style.display = "none";
  };
});
window.onclick = (e) => {
  if (e.target === cartModal) cartModal.style.display = "none";
  if (e.target === searchModal) searchModal.style.display = "none";
};

// ==== FUNGSI PENCARIAN ====
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  searchResults.innerHTML = "";

  if (keyword.length > 1) {
    document.querySelectorAll(".menu-card-title").forEach((title) => {
      if (title.innerText.toLowerCase().includes(keyword)) {
        const li = document.createElement("li");
        li.textContent = title.innerText;
        li.onclick = () => {
          title.scrollIntoView({ behavior: "smooth", block: "center" });
          searchModal.style.display = "none";
        };
        searchResults.appendChild(li);
      }
    });
  }
});

// ==== TOAST NOTIFICATION ====
const toast = document.getElementById("toast");
function showToast(message) {
  toast.textContent = message;
  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

// ==== TAMBAH KE KERANJANG ====
const addButtons = document.querySelectorAll(".add-to-cart");
addButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".menu-card");
    const title = card.querySelector(".menu-card-title").innerText;
    const price = parseInt(
      card.querySelector(".menu-card-price").dataset.price
    );

    const existing = cart.find((item) => item.title === title);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ title, price, qty: 1 });
    }
    updateCart();

    // tampilkan toast
    showToast(`${title} berhasil ditambahkan ke keranjang`);
  });
});

// ==== UPDATE KERANJANG ====
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.title} x ${item.qty} = IDR ${(
      item.price * item.qty
    ).toLocaleString()}
      <div class="qty-controls">
        <button class="decrease" data-index="${index}">-</button>
        <span>${item.qty}</span>
        <button class="increase" data-index="${index}">+</button>
        <button class="remove-item" data-index="${index}">❌</button>
      </div>
    `;
    cartItems.appendChild(li);
    total += item.price * item.qty;
  });

  cartTotal.textContent = `Total: IDR ${total.toLocaleString()}`;
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  // event qty
  document.querySelectorAll(".increase").forEach((btn) => {
    btn.onclick = () => {
      cart[btn.dataset.index].qty++;
      updateCart();
    };
  });
  document.querySelectorAll(".decrease").forEach((btn) => {
    btn.onclick = () => {
      if (cart[btn.dataset.index].qty > 1) {
        cart[btn.dataset.index].qty--;
      } else {
        cart.splice(btn.dataset.index, 1);
      }
      updateCart();
    };
  });
  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.onclick = () => {
      cart.splice(btn.dataset.index, 1);
      updateCart();
    };
  });
}

// ==== ORDER VIA WHATSAPP ====
document.getElementById("orderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const paymentMethod = document.getElementById("paymentMethod").value;

  let message = "Halo, saya ingin pesan:\n";
  cart.forEach((item) => {
    message += `- ${item.title} x ${item.qty} = IDR ${(
      item.price * item.qty
    ).toLocaleString()}\n`;
  });
  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  message += `\nTotal: IDR ${total.toLocaleString()}\n`;
  message += `Metode Pembayaran: ${paymentMethod}`;

  const phone = "6282172248608";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});
