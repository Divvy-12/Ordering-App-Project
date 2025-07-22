document.addEventListener("DOMContentLoaded", function(){
   getCustomer()
});

const table = document.getElementById("tbCustomer");
const tBody = document.querySelector("#tbCustomer tbody");


function getCustomer(){
    const data = getFromStore(CUSTOMER_STORE_KEY) || [];
    if (data.length < 1) return;

    const states = SUP_STATES || [];
    const statuses = STATUS || [];

    for (const obj of data) {
       const formattedId = `CUS${obj.id.toString().padStart(3, '0')}`;
       const newRow = tBody.insertRow();
       newRow.innerHTML =
         `<td>${formattedId}</td>` +
          `<td>${obj.surname}</td>` +
          `<td>${obj.firstName}</td>` +
          `<td>${obj.otherNames}</td>` +
          `<td>${obj.email}</td>` +
          `<td>${obj.mobile}</td>` +
         `<td>${obj.address}</td>`+
          `<td>${states[parseInt(obj.stateId)] || "-"}</td>` +
          `<td>${obj.city}</td>` +
          `<td>${statuses[parseInt(obj.statusId)] || "-"}</td>` +
          `<td>
             <input type='button' value='Edit' onclick='editSupMarketItem(${obj.id})' class='w3-button w3-dark-grey'>
             <input type='button' value='Remove' onclick='removeSupMarketItem(${obj.id})' class='w3-button w3-red'>
           </td>`;
    }
}


function showAddForm() {
  window.location.href = "../../addCustomer.html";
}


function editSupMarketItem(id) {
  id = parseInt(id);
  if (isNaN(id) || id < 1) {
    alert("Invalid Selection");
    return;
  }

  const data = getFromStore(CUSTOMER_STORE_KEY);
  const selectedItem = data.find((x) => x.id === id);

  if (!selectedItem) {
    alert("Item not found");
    return;
  }

  setToStore(SELECTED_CUSTOMER_KEY, selectedItem);
  window.location.href = "../../editCustomer.html";
}


function removeSupMarketItem(id) {
  id = parseInt(id);
  if (isNaN(id) || id < 1) {
    alert("Invalid Selection");
    return;
  }

  let data = getFromStore(CUSTOMER_STORE_KEY);
  if (!confirm("The selected item will be deleted permanently! Are you sure?")) return;

  let remaining = data.filter((x) => x.id !== id);

  // ✅ Re-index the remaining customers
  remaining = reIndexCustomers(remaining);

  setToStore(CUSTOMER_STORE_KEY, remaining);
  window.location.href = "../../customer.html";
}

function clearItems() {
  if (!confirm("All Items would be cleared permanently! Are you sure?")) return;
  clearStore(CUSTOMER_STORE_KEY);
  window.location.href = "../../customer.html";
}


function reIndexCustomers(data) {
  return data.map((item, index) => ({
    ...item,
    id: index + 1,
    code: `CUS${(index + 1).toString().padStart(3, '0')}`
  }));
}
