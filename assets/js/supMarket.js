// document.addEventListener("DOMContentLoaded", function(){
//     getSupMarket()
// });

// const table = document.getElementById("tbSupMarket");
// const tBody = document.querySelector("#tbSupMarket tbody");


// function getSupMarket(){
//     const data = getFromStore(SUPER_MARKET_STORE_KEY) || [];
//     if (data.length < 1) return;

//     const states = SUP_STATES || [];
//     const statuses = STATUS || [];

//     for (const obj of data) {
//        const formattedId = `SUP${obj.id.toString().padStart(3, '0')}`;
//        const newRow = tBody.insertRow();
//        newRow.innerHTML =
//          `<td>${formattedId}</td>` +
//           `<td>${obj.name}</td>` +
//           `<td>${obj.title}</td>` +
//           `<td>${obj.address}</td>` +
//           `<td>${obj.email}</td>` +
//           `<td>${obj.mobile}</td>` +
//           `<td>${states[parseInt(obj.stateId)] || "-"}</td>` +
//           `<td>${obj.city}</td>` +
//           `<td>${statuses[parseInt(obj.statusId)] || "-"}</td>` +
//           `<td>
//              <input type='button' value='Edit' onclick='editSupMarketItem(${obj.id})' class='w3-button w3-dark-grey'>
//              <input type='button' value='Remove' onclick='removeSupMarketItem(${obj.id})' class='w3-button w3-red'>
//            </td>`;
//     }
// }


// function showAddForm() {
//   window.location.href = "../../addSupMarket.html";
// }


// function editSupMarketItem(id) {
//   id = parseInt(id);
//   if (isNaN(id) || id < 1) {
//     alert("Invalid Selection");
//     return;
//   }

//   const data = getFromStore(SUPER_MARKET_STORE_KEY);
//   const selectedItem = data.find((x) => x.id === id);

//   if (!selectedItem) {
//     alert("Item not found");
//     return;
//   }

//   setToStore(SELECTED_SUPER_MARKET_KEY, selectedItem);
//   window.location.href = "../../editSupMarket.html";
// }


// function removeSupMarketItem(id) {
//   id = parseInt(id);
//   if (isNaN(id) || id < 1) {
//     alert("Invalid Selection");
//     return;
//   }

//   const data = getFromStore(SUPER_MARKET_STORE_KEY);
//   if (!confirm("The selected item will be deleted permanently! Are you sure?")) return;

//   const remaining = data.filter((x) => x.id !== id);
//   setToStore(SUPER_MARKET_STORE_KEY, remaining);
//   window.location.href = "../../supMarket.html";
// }


// function clearSupMarketItems() {
//   if (!confirm("All Items would be cleared permanently! Are you sure?")) return;
//   clearStore(SUPER_MARKET_STORE_KEY);
//   window.location.href = "../../supMarket.html";
// }


document.addEventListener("DOMContentLoaded", function () {
  getSupMarket();
});

const table = document.getElementById("tbSupMarket");
const tBody = document.querySelector("#tbSupMarket tbody");

// Load and display supermarkets
function getSupMarket() {
  let data = getFromStore(SUPER_MARKET_STORE_KEY) || [];
  if (data.length < 1) return;

  const states = SUP_STATES || [];
  const statuses = STATUS || [];

  // Optional: Re-index just in case old data is inconsistent
  data = reIndexSuperMarkets(data);
  setToStore(SUPER_MARKET_STORE_KEY, data);

  data.forEach((obj) => {
    const formattedId = obj.code || `SUP${obj.id.toString().padStart(3, '0')}`;
    const newRow = tBody.insertRow();
    newRow.innerHTML =
      `<td>${formattedId}</td>` +
      `<td>${obj.name}</td>` +
      `<td>${obj.title}</td>` +
      `<td>${obj.address}</td>` +
      `<td>${obj.email}</td>` +
      `<td>${obj.mobile}</td>` +
      `<td>${states[parseInt(obj.stateId)] || "-"}</td>` +
      `<td>${obj.city}</td>` +
      `<td>${statuses[parseInt(obj.statusId)] || "-"}</td>` +
      `<td>
         <input type='button' value='Edit' onclick='editSupMarketItem(${obj.id})' class='w3-button w3-dark-grey'>
         <input type='button' value='Remove' onclick='removeSupMarketItem(${obj.id})' class='w3-button w3-red'>
       </td>`;
  });
}

// Show add form
function showAddForm() {
  window.location.href = "../../addSupMarket.html";
}

// Edit supermarket
function editSupMarketItem(id) {
  id = parseInt(id);
  if (isNaN(id) || id < 1) {
    alert("Invalid Selection");
    return;
  }

  const data = getFromStore(SUPER_MARKET_STORE_KEY);
  const selectedItem = data.find((x) => x.id === id);

  if (!selectedItem) {
    alert("Item not found");
    return;
  }

  setToStore(SELECTED_SUPER_MARKET_KEY, selectedItem);
  window.location.href = "../../editSupMarket.html";
}

// Remove supermarket and re-index remaining
function removeSupMarketItem(id) {
  id = parseInt(id);
  if (isNaN(id) || id < 1) {
    alert("Invalid Selection");
    return;
  }

  let data = getFromStore(SUPER_MARKET_STORE_KEY);
  if (!confirm("The selected item will be deleted permanently! Are you sure?")) return;

  let remaining = data.filter((x) => x.id !== id);

  // ✅ Re-index the remaining supermarkets
  remaining = reIndexSuperMarkets(remaining);

  setToStore(SUPER_MARKET_STORE_KEY, remaining);
  window.location.href = "../../supMarket.html";
}

// Clear all supermarkets
function clearSupMarketItems() {
  if (!confirm("All Items would be cleared permanently! Are you sure?")) return;
  clearStore(SUPER_MARKET_STORE_KEY);
  window.location.href = "../../supMarket.html";
}

// Re-index supermarkets and regenerate IDs + codes
function reIndexSuperMarkets(data) {
  return data.map((item, index) => ({
    ...item,
    id: index + 1,
    code: `SUP${(index + 1).toString().padStart(3, '0')}`
  }));
}
