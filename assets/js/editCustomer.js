document.addEventListener("DOMContentLoaded", function () {
    loadStates();
    loadStatus();
    loadFields();
});


const cusSurname = document.getElementById("surname");
const cusfirstName = document.getElementById("firstName");
const cusOthername = document.getElementById("otherNames");
const cusEmail = document.getElementById("email");
const mobileNo = document.getElementById("mobileNo");
const cusAddress = document.getElementById("address")
const state = document.getElementById("sup-state");
const cusCity = document.getElementById("city");
const cusStatus = document.getElementById("status");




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
    cusStatus.innerHTML = "";
    const statuses = STATUS || [];
    statuses.forEach((x, index) => {
        option = document.createElement("option");
        option.textContent = x;
        option.value = index;
        cusStatus.appendChild(option);
    });
}

function getSelItem() {
    const selItem = getFromStore(SELECTED_CUSTOMER_KEY);

    if (selItem === null || selItem.id < 1) {
        alert("Invalid Selected Item");
        window.location.href = "../../customer.html";
        return;
    }

    return selItem;
}

function loadFields() {
    const selItem = getSelItem();
    cusSurname.value = selItem.surname;
    cusfirstName.value = selItem.firstName;
    cusOthername.value = selItem.otherNames;
    cusEmail.value = selItem.email;
    mobileNo.value = selItem.mobile;
    cusAddress.value = selItem.address;
    state.value = selItem.stateId;
    cusCity.value = selItem.city;
    cusStatus.value = selItem.statusId;
}

function updateCustomer() {
    if (cusSurname.value === "") {
        alert("Kindly enter your surname");
        return false;
    }

    if (cusSurname.value.length < 2 || cusSurname.value.length > 30) {
        alert(
            "Your surname is either too short or too long! Surname must be between 2 and 30 characters"
        );
        return false;
    }

    if (cusfirstName.value === "") {
        alert("Kindly enter your Firstname");
        return false;
    }

    if (cusfirstName.value.length < 2 || cusfirstName.value.length > 30) {
        alert(
            "Your first name is either too short or too long! First name must be between 2 and 30 characters"
        );
        return false;
    }


    if (!isEmailValid(cusEmail.value)) return;

    if (!isMobileNoValid(mobileNo.value)) return;

    if (cusAddress.value === "" || cusAddress.value.length < 5) {
        alert("Kindly Enter Your Residential Address");
        return false;
    }


    if (state.value === "" || state.value === "0" || parseInt(state.value) < 1) {
        alert("Kindly Select Your State ");
        return false;
    }

    if (cusCity.value === "" || cusCity.value < 3) {
        alert("Please enter a valid city");
        return;
    }

    if (cusStatus.value === "" || cusStatus.value === "0" || parseInt(cusStatus.value) < 1) {
        alert("Kindly Select Your Status ");
        return false;
    }

    const selItem = getSelItem();
    if (selItem === null || selItem.id < 1) {
        alert("Invalid Selected Item");
        window.location.href = "../../customer.html";
        return;
    }


    const obj = {
        id: selItem.id,
        surname: cusSurname.value,
        firstName: cusfirstName.value,
        otherNames: cusOthername.value,
        email: cusEmail.value,
        mobile: mobileNo.value,
        address: cusAddress.value,
        stateId: state.value,
        city: cusCity.value,
        statusId: cusStatus.value
    };

    updateStore(CUSTOMER_STORE_KEY, obj);
    alert(`${obj.surname} was updated successfully`);
    window.location.href = "../../customer.html";
}


