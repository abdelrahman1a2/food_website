$(".owl-carousel").owlCarousel({
  loop: true,
  margin: 20,
  nav: true,
  autoplay: true,
  responsive: {
    0: { items: 1 },
    768: { items: 1 },
    1200: { items: 1 },
  },
  autoplayTimeout: 3000,
});

var cartIcon = document.querySelector(".bracket-js");
var cartTab = document.querySelector(".cart-tab");
var cartList = document.querySelector(".cart-item");
var cartTotal = document.querySelector(".cart-total");
var cartValue = document.querySelector(".cart-value");
var cartValue2 = document.querySelector(".cart-value2");

var productList = [];
var cartProduct = [];

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantitys = 0;

  document.querySelectorAll(".cart-item-prod").forEach((item) => {
    const quantity = parseInt(
      item.querySelector(".quantity-value").textContent
    );
    const price = parseFloat(
      item.querySelector(".item-total").textContent.replace("$", "")
    );
    totalPrice += price;
    totalQuantitys += quantity;
  });
  cartTotal.textContent = `Total :$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantitys;
  cartValue2.textContent = totalQuantitys;
};

const showCards = () => {
  const orderCart = document.querySelector(".menu-production");
  orderCart.innerHTML = "";

  productList.forEach((product) => {
    const card = document.createElement("div");
    card.className = "col-md-2 col-sm-4 menu-prod";

    card.innerHTML = `
      <img src="${product.image}" class="img-fluid">
      <h2>${product.name}</h2>
      <p>$${product.price}</p>
      <button class="cart-btn">Add to Cart</button>
    `;

    orderCart.appendChild(card);

    const cartBtn = card.querySelector(".cart-btn");
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(product);
    });
  });
};

const addToCart = (product) => {
  const existingProduct = cartProduct.find((item) => item.id === product.id);

  if (existingProduct) {
  }

  cartProduct.push(product);
  var quantity = 1;
  var price = parseFloat(product.price.replace("$", ""));

  const cartItem = document.createElement("div");
  cartItem.classList.add("d-flex", "mb-3", "cart-item-prod");

  cartItem.innerHTML = `
  <img src="${product.image}" width="60">
     <div class="ms-2 d-flex align-items-center justify-content-between w-100">
          <div>
              <h6>${product.name}</h6>
              <p class="item-total">${product.price}</p>
          </div>

          <div class="cart-plus d-flex ">
              <i class="fa-solid fa-plus d-flex  justify-content-center plus"></i>
              <span class="d-flex  align-items-center quantity-value">${quantity}</span>
              <i class="fa-solid fa-minus d-flex  justify-content-center minus"></i>
          </div>
    </div>
`;
  cartList.appendChild(cartItem);

  updateTotals();

  const plusBtn = cartItem.querySelector(".plus");
  const minusBtn = cartItem.querySelector(".minus");
  const quantityValue = cartItem.querySelector(".quantity-value");
  const itemTotal = cartItem.querySelector(".item-total");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.classList.add("slide-out");
      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter((item) => item.id !== product.id);
        updateTotals();
      }, 400);
    }
  });
};

const initApp = () => {
  fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
      productList = data;
      showCards();
    });
};

initApp();
