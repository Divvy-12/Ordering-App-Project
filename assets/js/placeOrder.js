document.addEventListener("DOMContentLoaded", function () {
  loadCustomer();
  loadSupMarket();
  loadRider();

});

// Element references
const customerSelect = document.getElementById("customerId");
const supermarketSelect = document.getElementById("supermarketId");
const dispatchSelect = document.getElementById("dispatchId");
const itemsInput = document.getElementById("items");
const totalAmountInput = document.getElementById("totalAmount");
const dispatchAmountInput = document.getElementById("dispatchAmount");
const notification = document.getElementById("notification");

// Load customers into the select
function loadCustomer() {
  customerSelect.innerHTML = "";

  const customers = getFromStore(CUSTOMER_STORE_KEY);
  if (customers.length < 1) {
    alert("Customer list is empty");
    window.location.href = "../../order.html";
    return;
  }

  let option = document.createElement("option");
  option.textContent = "-- Select Customer --";
  option.value = 0;
  customerSelect.appendChild(option);

  customers.forEach((x) => {
    option = document.createElement("option");
    option.textContent = `${x.code} ${x.firstName}`;
    option.value = x.id;
    customerSelect.appendChild(option);
  });
}

// Load supermarkets
function loadSupMarket() {
  supermarketSelect.innerHTML = "";

  const supermarkets = getFromStore(SUPER_MARKET_STORE_KEY);
  if (supermarkets.length < 1) {
    alert("Supermarket list is empty");
    window.location.href = "../../order.html";
    return;
  }

  let option = document.createElement("option");
  option.textContent = "-- Select Supermarket --";
  option.value = 0;
  supermarketSelect.appendChild(option);

  supermarkets.forEach((x) => {
    option = document.createElement("option");
    option.textContent = `${x.code} ${x.title}`;
    option.value = x.id;
    supermarketSelect.appendChild(option);
  });
}

// Load riders
function loadRider() {
  dispatchSelect.innerHTML = "";

  const riders = getFromStore(RIDER_STORE_KEY);
  if (riders.length < 1) {
    alert("Rider list is empty");
    window.location.href = "../../order.html";
    return;
  }

  let option = document.createElement("option");
  option.textContent = "-- Select Rider --";
  option.value = 0;
  dispatchSelect.appendChild(option);

  riders.forEach((x) => {
    option = document.createElement("option");
    option.textContent = `${x.code} ${x.surname}`;
    option.value = x.id;
    dispatchSelect.appendChild(option);
  });
}


// placeOrder.js

// ==================== IMPROVED ORDER FUNCTIONS ====================
function placeOrder() {
  const customerId = document.getElementById("customerId").value;
  const supermarketId = document.getElementById("supermarketId").value;
  const dispatchId = document.getElementById("dispatchId").value;
  const itemsStr = document.getElementById("items").value;
  const totalAmount = document.getElementById("totalAmount").value;
  const dispatchAmount = document.getElementById("dispatchAmount").value;

  if (!customerId || !supermarketId || !dispatchId || !itemsStr || !totalAmount || !dispatchAmount) {
    alert("All fields are required");
    return;
  }

  const items = itemsStr.split(",").map(i => i.trim()).filter(i => i !== "");

  const newOrder = {
    id: Date.now(),
    customerId: customerId,
    supermarketId: supermarketId,
    dispatchId: dispatchId,
    items: Array.isArray(items) ? items : [],
    totalAmount: totalAmount,
    dispatchAmount: dispatchAmount,
    date: new Date().toLocaleString(),
    status: "Pending"
  };


let orders = getFromStore(ORDER_STORE_KEY) || [];
orders.push(newOrder);
localStorage.setItem(ORDER_STORE_KEY, JSON.stringify(orders));


  alert("Order saved successfully");
  showNotification("Order placed successfully!", "success");
  resetOrderForm();
}




function showNotification(message, type = "error") {
  const notification = document.getElementById("notification");
  if (!notification) return;

  notification.innerHTML = message; // Use innerHTML to support <br> tags
  notification.className = `notification ${type}`;
  notification.style.display = 'block';

  setTimeout(() => {
    notification.style.display = 'none';
  }, 5000);
}

function resetOrderForm() {
  const form = document.getElementById("orderForm");
  if (form) {
    form.reset();
    document.getElementById("orderCustomerId").value = "0";
    document.getElementById("orderSupermarketId").value = "0";
    document.getElementById("orderDispatchId").value = "0";
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      placeOrder();
    });
  }
});


