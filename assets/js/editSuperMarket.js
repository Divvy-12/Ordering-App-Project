document.addEventListener("DOMContentLoaded", function () {
    loadStates();
    loadStatus();
    loadFields();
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


function getSelItem() {
    const selItem = getFromStore(SELECTED_SUPER_MARKET_KEY);

    if (selItem === null || selItem.id < 1) {
        alert("Invalid Selected Item");
        window.location.href = "../../supMarket.html";
        return;
    }

    return selItem;
}

function loadFields() {
    const selItem = getSelItem();
    superMarketName.value = selItem.name;
    superMarketTitle.value = selItem.title;
    superMarketAddress.value = selItem.address;
    superMarketEmail.value = selItem.email;
    mobileNo.value = selItem.mobile;
    state.value = selItem.stateId;
    superMarketCity.value = selItem.city;
    superMarketStatus.value = selItem.statusId;
}


function updateSupMarket() {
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


    const selItem = getSelItem();
    if (selItem === null || selItem.id < 1) {
        alert("Invalid Selected Item");
        window.location.href = "../../supMarket.html";
        return;
    }
    const obj = {
        id: selItem.id,
        name: superMarketName.value,
        title: superMarketTitle.value,
        address: superMarketAddress.value,
        email: superMarketEmail.value,
        mobile: mobileNo.value,
        stateId: state.value,
        city: superMarketCity.value,
        statusId: superMarketStatus.value
    };

    if (updateStore(SUPER_MARKET_STORE_KEY, obj))
        alert(`${obj.name}  was updated successfully`);
    window.location.href = "../../supMarket.html";
}
