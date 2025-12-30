const productImages = [
  "assets/images/product-1 (2).png",
  "assets/images/product-2.png",
  "assets/images/product-3.png"
];

const mainImage = document.getElementById("productMainImage");
const thumbs = document.querySelectorAll(".product-thumbs img");

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    mainImage.src = productImages[index];
  });
});
// STATS COUNT ANIMATION
const counters = document.querySelectorAll(".count");

counters.forEach(counter => {
  counter.innerText = "0"; // reset before animation

  const updateCount = () => {

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});

const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
const purchaseRadios = document.querySelectorAll('input[name="purchase"]');
const addToCartBtn = document.getElementById("addToCart");

function updateAddToCartLink() {
  const selectedFragrance = document.querySelector('input[name="fragrance"]:checked').value;
  const selectedPurchase = document.querySelector('input[name="purchase"]:checked').value;

  const link = `https://example.com/cart?fragrance=${selectedFragrance}&type=${selectedPurchase}`;
  addToCartBtn.href = link;
}

// Run once on page load
updateAddToCartLink();

// Update when user changes options
fragranceRadios.forEach(radio =>
  radio.addEventListener("change", updateAddToCartLink)
);

purchaseRadios.forEach(radio =>
  radio.addEventListener("change", updateAddToCartLink)
);
const singleBox = document.getElementById("singleDetails");
const doubleBox = document.getElementById("doubleDetails");

function updateSubscriptionUI() {
  const selectedPurchase = document.querySelector('input[name="purchase"]:checked').value;

  singleBox.style.display = "none";
  doubleBox.style.display = "none";

  if (selectedPurchase === "single") {
    singleBox.style.display = "block";
  } else if (selectedPurchase === "double") {
    doubleBox.style.display = "block";
  }
}

updateSubscriptionUI();

purchaseRadios.forEach(radio =>
  radio.addEventListener("change", updateSubscriptionUI)
);





