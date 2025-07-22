document.addEventListener("DOMContentLoaded", function () {
   loadStates();
   loadStatus();
});

const superMarketName = document.getElementById("supermarketName");
const superMarketTitle = document.getElementById("supermarketTitle");
const superMarketAddress = document.getElementById("supermarketAddress");
const superMarketEmail = document.getElementById("supermarketEmail");
const mobileNo = document.getElementById("mobileNo");
const state = document.getElementById("sup-state");
const superMarketCity = document.getElementById("supermarketCity");
const superMarketStatus = document.getElementById("supermarketStatus");




function loadStates() {
   state.innerHTML = "";
   const states = SUP_STATES || [];
   states.forEach((x, index) => {
      option = document.createElement("option");
      option.textContent = x;
      option.value = index;
      state.appendChild(option);
   });
}

function loadStatus() {
   superMarketStatus.innerHTML = "";
   const statuses = STATUS || [];
   statuses.forEach((x, index) => {
      option = document.createElement("option");
      option.textContent = x;
      option.value = index;
      superMarketStatus.appendChild(option);
   });
}

function generateSupermarketCode(store) {
   const idNumber = store.length + 1;
   return `SUP${idNumber.toString().padStart(3, '0')}`; // e.g. SUP001
}



// formattedId
function addSupMarket() {
   if (superMarketName.value === "" || superMarketName.value < 3) {
      alert("Please enter a valid name");
      return;
   }

   if (superMarketTitle.value === "" || superMarketTitle.value < 3) {
      alert("Please enter a valid title");
      return;
   }

   if (superMarketAddress.value === "" || superMarketAddress.value < 3) {
      alert("Please enter a valid address");
      return;
   }

   if (!isEmailValid(superMarketEmail.value)) return;

   if (!isMobileNoValid(mobileNo.value)) return;

   if (state.value === "" || state.value === "0" || parseInt(state.value) < 1) {
      alert("Kindly Select Your State ");
      return false;
   }

   if (superMarketCity.value === "" || superMarketCity.value < 3) {
      alert("Please enter a valid city");
      return;
   }

   if (superMarketStatus.value === "" || superMarketStatus.value === "0" || parseInt(superMarketStatus.value) < 1) {
      alert("Kindly Select Your Status ");
      return false;
   }
   
const store = getFromStore(SUPER_MARKET_STORE_KEY) || [];
const id = store.length + 1;
const code = `SUP${id.toString().padStart(3, '0')}`; // e.g. SUP001

const obj = {
  id: id,
  code: code,
  name: superMarketName.value,
  title: superMarketTitle.value,
  address: superMarketAddress.value,
  email: superMarketEmail.value,
  mobile: mobileNo.value,
  stateId: state.value,
  city: superMarketCity.value,
  statusId: superMarketStatus.value
};

saveToStore(SUPER_MARKET_STORE_KEY, obj);

   alert(`${obj.name} (${obj.code}) was added successfully`);
   window.location.href = "../../supMarket.html";
}








