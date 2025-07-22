// Get the Sidebar
var mySidebar = document.getElementById("mySidebar");
// Get the DIV with overlay effect
var overlayBg = document.getElementById("myOverlay");

// Toggle between showing and hiding the sidebar, and add overlay effect
function w3_open() {
  if (mySidebar.style.display === "block") {
    mySidebar.style.display = "none";
    overlayBg.style.display = "none";
  } else {
    mySidebar.style.display = "block";
    overlayBg.style.display = "block";
  }
}

// Close the sidebar with the close button
function w3_close() {
  mySidebar.style.display = "none";
  overlayBg.style.display = "none";
}

//==================== MY CODE ====================
const SUPER_MARKET_STORE_KEY = "superMarketStoreKey";
const SELECTED_SUPER_MARKET_KEY = "selSuperMarketData";
const CUSTOMER_STORE_KEY = "customerStoreData";
const SELECTED_CUSTOMER_KEY = "selCustomerdata";
const RIDER_STORE_KEY = "riderStoreData";
const SELECTED_RIDER_KEY = "selRiderdata";
const ORDER_STORE_KEY = "orderStoreData";
const STATUS = ["-- Select Status --", "Active", "Inactive"];
const SUP_STATES = [
  "-- Select State --",
  "Abia", 
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
  "FCT",
];



function getFromStore(storeName) {
  const items = JSON.parse(localStorage.getItem(storeName)) || [];
  //console.log(items);
  return items;
}

function saveToStore(storeName, item) {
  const items = JSON.parse(localStorage.getItem(storeName)) || [];
  items.push(item);
  //save back to store
  localStorage.setItem(storeName, JSON.stringify(items));
}

function setToStore(storeName, item) {
  localStorage.setItem(storeName, JSON.stringify(item));
}

function updateStore(storeName, item) {
  const items = JSON.parse(localStorage.getItem(storeName)) || [];
  const indx = items.findIndex((x) => x.id === item.id);
  if (indx < 0) {
    alert("Invalid Selected Item");
    return false;
  }

  items[indx] = item;
  //save back to store
  localStorage.setItem(storeName, JSON.stringify(items));
  return true;
}

function clearStore(storeName) {
  localStorage.setItem(storeName, JSON.stringify([]));
}

function isMobileNoValid(mobileNo) {
  if (mobileNo === "" || mobileNo.length !== 11) {
    alert("Kindly enter your Mobile Number");
    return false;
  }

  if (mobileNo.length !== 11) {
    alert("Invalid Mobile Number! Mobile Number must be 11 digits");
    return false;
  }

  if (isNaN(mobileNo)) {
    alert("Invalid Mobile Number! Mobile Number must be digits");
    return false;
  }

  // if (!mobileNo.startsWith(0)) {
  //   alert("Mobile Number must start from zero");
  //   return false;
  // }

  const chkArry = ["020", "021", "070", "071", "080", "081", "090", "091"];

  if (!chkArry.includes(mobileNo.substring(0, 3))) {
    alert("Kindly enter a valid Nigeria Mobile Number");
    return false;
  }

  return true;
}

function isEmailValid(email) {
  if (email === "" || email.length < 5) {
    alert("Empty / Invalid Email Address");
    return false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    alert("Invalid Email Address");
    return false;
  }
  return true;
}

function isDobValid(dobValue) {
  if (!dobValue) {
    alert("Please select your date of birth");
    return false;
  }

  const dob = new Date(dobValue);
  const today = new Date();

  // Check if DOB is today or in the future
  if (dob >= today) {
    alert("Date of birth cannot be in the future");
    return false;
  }

  // Check if user is at least 18 years old
  const age = getAge(dob);
  if (age < 18) {
    alert("You must be at least 18 years old");
    return false;
  }

  return true;
}

function getAge(dob) {
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}
