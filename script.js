
// Select the total price
const totalPrice = document.querySelector(".total");

// Select all products
const products = document.querySelectorAll(".list-products > .card-body");

// Function to calculate the total price
function updateTotal() {
  let total = 0;

  products.forEach(function(product) {
    // Ignore deleted products
    if (!product.querySelector(".card")) return;

    let price = Number(
      product.querySelector(".unit-price").textContent.replace("$", "").trim()
    );

    let quantity = Number(
      product.querySelector(".quantity").textContent
    );

    total += price * quantity;
  });

  totalPrice.textContent = total + " $";
}

// Add events to each product
products.forEach(function(product) {

  const plusButton = product.querySelector(".fa-plus-circle");
  const minusButton = product.querySelector(".fa-minus-circle");
  const deleteButton = product.querySelector(".fa-trash-alt");
  const heartButton = product.querySelector(".fa-heart");
  const quantity = product.querySelector(".quantity");

  // Increase quantity
  plusButton.addEventListener("click", function() {
    quantity.textContent = Number(quantity.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusButton.addEventListener("click", function() {
    if (Number(quantity.textContent) > 0) {
      quantity.textContent = Number(quantity.textContent) - 1;
      updateTotal();
    }
  });

  // Delete product
  deleteButton.addEventListener("click", function() {
    product.remove();
    updateTotal();
  });

  // Like or unlike product
  heartButton.addEventListener("click", function() {
    heartButton.classList.toggle("liked");
  });

});

// Calculate total when page loads
updateTotal();
