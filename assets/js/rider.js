// document.addEventListener("DOMContentLoaded", function () {
//     getRider();
// });

// const table = document.getElementById("tbRider");
// const tBody = document.querySelector("#tbRider tbody");

// // Load and display riders
// function getRider() {
//     let data = getFromStore(RIDER_STORE_KEY) || [];
//     if (data.length < 1) return;



//     // Optional: Re-index just in case old data is inconsistent
//     data = reIndexSuperMarkets(data);
//     setToStore(RIDER_STORE_KEY, data);

//     for (const obj of data) {
//         const formattedId = `DIS${obj.id.toString().padStart(3, '0')}`;
//         const newRow = tBody.insertRow();
//         newRow.innerHTML =
//             `<td>${formattedId}</td>` +
//             `<td>${obj.surname}</td>` +
//             `<td>${obj.firstName}</td>` +
//             `<td>${obj.otherNames}</td>` +
//             `<td>${obj.dob}</td>` +
//             `<td>${obj.mobile}</td>` +
//             `<td>${obj.address}</td>` +
//             `<td>${obj.email}</td>` +
//             `<td>
//              <input type='button' value='Edit' onclick='editSupMarketItem(${obj.id})' class='w3-button w3-dark-grey'>
//              <input type='button' value='Remove' onclick='removeSupMarketItem(${obj.id})' class='w3-button w3-red'>
//            </td>`;
//     }
// }

// // Show add form
// function showAddForm() {
//     window.location.href = "../../addRider.html";
// }

document.addEventListener("DOMContentLoaded", function () {
  getRider();
});

const table = document.getElementById("tbRider");
const tBody = document.querySelector("#tbRider tbody");

// Load and display riders
function getRider() {
  let data = getFromStore(RIDER_STORE_KEY) || [];
  if (data.length < 1) return;

  // Re-index IDs and codes (e.g., DIS001, DIS002)
  data = reIndexRiders(data);
  setToStore(RIDER_STORE_KEY, data);

  for (const obj of data) {
    const newRow = tBody.insertRow();
    newRow.innerHTML =
      `<td>${obj.code}</td>` +
      `<td>${obj.surname}</td>` +
      `<td>${obj.firstName}</td>` +
      `<td>${obj.otherNames}</td>` +
      `<td>${obj.dob}</td>` +
      `<td>${obj.mobile}</td>` +
      `<td>${obj.address}</td>` +
      `<td>${obj.email}</td>` +
      `<td>
         <input type='button' value='Edit' onclick='editRiderItem(${obj.id})' class='w3-button w3-dark-grey'>
         <input type='button' value='Remove' onclick='removeRiderItem(${obj.id})' class='w3-button w3-red'>
       </td>`;
  }
}

// Show add form
function showAddForm() {
  window.location.href = "../../addRider.html";
}

// Re-index rider list and regenerate codes
function reIndexRiders(data) {
  return data.map((item, index) => {
    item.id = index + 1;
    item.code = `DIS${item.id.toString().padStart(3, "0")}`;
    return item;
  });
}

// Edit rider
function editRiderItem(id) {
  const data = getFromStore(RIDER_STORE_KEY) || [];
  const selectedItem = data.find((r) => r.id === id);
  if (!selectedItem) {
    alert("Invalid selection");
    return;
  }
  setToStore(SELECTED_RIDER_KEY, selectedItem);
  window.location.href = "../../editRider.html";
}

// Remove rider
function removeRiderItem(id) {
  let data = getFromStore(RIDER_STORE_KEY) || [];
  if (!confirm("Are you sure you want to delete this rider permanently?")) return;

  data = data.filter((r) => r.id !== id);
  data = reIndexRiders(data); // reassign new IDs and codes
  setToStore(RIDER_STORE_KEY, data);
  window.location.href = "../../rider.html";
}

// Clear all riders
function clearRiderItems() {
  if (!confirm("All Riders will be deleted permanently. Continue?")) return;
  clearStore(RIDER_STORE_KEY);
  window.location.href = "../../rider.html";
}
