const cartBtn = document.getElementById("cartBtn");
const cart = document.getElementById("cart");
const addBtn = document.getElementById("addToCart");
const cartContent = document.getElementById("cartContent");

const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const countEl = document.getElementById("count");

const mainImg = document.getElementById("mainImg");

const thumbsWrapper = document.getElementsByClassName("thumbs")[0];
const thumbs = thumbsWrapper.getElementsByTagName("img");

let count = 1;

cartBtn.addEventListener("click", function () {
  cart.classList.toggle("show");
});

function updateCartItem() {
  const cartItems = document.getElementsByClassName("cart-item");
  if (cartItems.length > 0) {
    const span = cartItems[0].getElementsByTagName("span")[0];
    span.innerHTML = `$125.00 x ${count} <strong>$${125 * count}.00</strong>`;
  }
}

plus.addEventListener("click", function () {
  count++;
  countEl.textContent = count;
  updateCartItem();
});

minus.addEventListener("click", function () {
  if (count > 1) {
    count--;
    countEl.textContent = count;
    updateCartItem();
  }
});

addBtn.addEventListener("click", function () {
  cartContent.innerHTML = `
    <div class="cart-item">
      <img src="assets/image-product-1.jpg" alt="Product Image">
      <div>
        <p>Fall Limited Edition Sneakers</p>
        <span>$125.00 x ${count} <strong>$${125 * count}.00</strong></span>
      </div>
      <button class="delete">🗑</button>
    </div>
    <button class="checkout">Checkout</button>
  `;

  const deleteBtn = document.getElementsByClassName("delete")[0];

  deleteBtn.addEventListener("click", function () {
    cartContent.textContent = "Your cart is empty.";
    count = 1;
    countEl.textContent = count;
  });
});

let currentIndex = 0;

for (let i = 0; i < thumbs.length; i++) {
  thumbs[i].addEventListener("click", function () {
    for (let j = 0; j < thumbs.length; j++) {
      thumbs[j].classList.remove("active");
    }
    thumbs[i].classList.add("active");
    mainImg.src = thumbs[i].src;
    currentIndex = i;
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

const lbThumbsWrapper = document.getElementsByClassName("lightbox-thumbs")[0];
const lbThumbs = lbThumbsWrapper.getElementsByTagName("img");

const images = [
  "assets/image-product-1.jpg",
  "assets/image-product-2.jpg",
  "assets/image-product-3.jpg",
  "assets/image-product-4.jpg"
];

mainImg.addEventListener("click", function () {
  lightbox.classList.add("show");
  updateLightbox();
});

closeLightbox.addEventListener("click", function () {
  lightbox.classList.remove("show");
});

function updateLightbox() {
  lightboxImg.src = images[currentIndex];
  for (let i = 0; i < lbThumbs.length; i++) {
    lbThumbs[i].classList.remove("active");
  }
  lbThumbs[currentIndex].classList.add("active");
}

for (let i = 0; i < lbThumbs.length; i++) {
  lbThumbs[i].addEventListener("click", function () {
    currentIndex = i;
    updateLightbox();
  });
}

next.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % images.length;
  updateLightbox();
});

prev.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightbox();
});
