/* =========================================================================
   MINI PRODUCT STORE — STARTER FILE (this is the one YOU work in)
   -------------------------------------------------------------------------
   The data and the empty function "skeletons" are given to you.
   Your job is to fill in each TODO so the store works.

   RULES:
   - Do NOT hardcode products in the HTML. Use the `products` array below.
   - Do NOT write addApple() / addBanana(). Write ONE function that
     works for ANY product.
   - Keep your code readable. Add short comments explaining your logic.

   TIP: Open the browser Console (F12) to see your errors while you work.
   ========================================================================= */


/* -------------------------------------------------------------------------
   1) DATA  (this part is done for you)
      An ARRAY of OBJECTS. Each object is one product.
   ------------------------------------------------------------------------- */
 const products = [
  { name: "Apple",  price: 20 },
  { name: "Orange", price: 15 },
  { name: "Banana", price: 10 },
  { name: "Mango",  price: 25 },
];
// The cart changes over time, so total uses `let`.
const cart = [];
let total = 0;


/* -------------------------------------------------------------------------
   2) Get the empty containers from the page (done for you).
   ------------------------------------------------------------------------- */

// These variables connect JavaScript to the HTML page.
const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");


/* -------------------------------------------------------------------------
   FUNCTION #1 — createCard(product)
   Build and return ONE product card element for the given product.
   ------------------------------------------------------------------------- */

   // Create one product card
function createCard(product) {

    // Create a new div
  const card = document.createElement("div");
  card.className = "card";

  // Add the product name, price, and button
  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>₱${product.price}</p>
    <button>Add to cart</button>   
  `;

// TODO: Find the button inside the card (querySelector),
  const button = card.querySelector("button"); 

  button.addEventListener("click", () => { // then addEventListener("click", ...) so clicking it
    addToCart(product); // calls addToCart(product).
  });  
       
       
 // Return the completed card
     return card;
}


/* -------------------------------------------------------------------------
   FUNCTION #2 — renderProducts()
   Draw every product on the page using a `for` loop.
   ------------------------------------------------------------------------- */

// Display all products
   function renderProducts() {

// Clear the product list firt
   productListEl.innerHTML = ""; 
  
// Loop through every product and display it
    for (let i=0; i<products.length; i++){
    
// Get the current product
    const product = products[i];
    const card = createCard(product);

// Add the card to the page
    productListEl.appendChild(card);
  }
   
}

/* -------------------------------------------------------------------------
   FUNCTION #3 — addToCart(product)
   Add the product to the cart array, then refresh the cart display.
   ------------------------------------------------------------------------- */

// Add a product to the cart
   function addToCart(product) {
    
// Add the selected product to the cart array
    cart.push(product);

// Add the selected product to the cart array
    renderCart();
}

/* -------------------------------------------------------------------------
   FUNCTION #4 — renderCart()
   Draw the cart items and the total.
   ------------------------------------------------------------------------- */

// Display the cart and total
    function renderCart() {
  
  // Clear the current cart
     cartEl.innerHTML = "";

  // Reset the total
      total = 0;

 // Check if the cart is empty
  if (cart.length === 0) {
  cartEl.textContent = "Your cart is empty.";
  totalEl.textContent = "Total: ₱0";
  return;
}

 // Loop through every item in the cart
    cart.forEach((item) => {

// Create a list item
    const li = document.createElement("li");

// Show the item name and price
   li.textContent =`${item.name} — ₱${item.price}`

// Add the item to the cart
   cartEl.appendChild(li);

// Add the price to the total
   total += item.price;
});
 // Show the final total
totalEl.textContent = `Total: ₱${total}`;


  // TODO: Use an `if` statement. If cart.length === 0, show an
  //       "empty cart" message, set the total text to "Total: ₱0",
  //       then `return` early.

  // TODO: Use cart.forEach(...) to loop the cart. For each item:
  //         - create an <li>, set its textContent with a TEMPLATE LITERAL
  //           like `${item.name} — ₱${item.price}`
  //         - appendChild it to cartEl
  //         - add item.price to `total`

  // TODO: Show the final total using a template literal:
  //         totalEl.textContent = `Total: ₱${total}`;
}


/* -------------------------------------------------------------------------
   START THE APP (done for you) — runs your functions when the page loads.
   ------------------------------------------------------------------------- */
renderProducts();
renderCart();