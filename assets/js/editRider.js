// document.addEventListener("DOMContentLoaded", function () {
//     loadFields();
// });


// const disSurname = document.getElementById("surname");
// const disfirstName = document.getElementById("firstName");
// const disOthername = document.getElementById("otherNames");
// const disDob = document.getElementById("dob");
// const mobileNo = document.getElementById("mobileNo");
// const disAddress = document.getElementById("address")
// const disEmail = document.getElementById("email");


// function getSelItem() {
//     const selItem = getFromStore(SELECTED_CUSTOMER_KEY);

//     if (selItem === null || selItem.id < 1) {
//         alert("Invalid Selected Item");
//         window.location.href = "../../rider.html";
//         return;
//     }

//     return selItem;
// }

// function loadFields() {
//     const selItem = getSelItem();
//     disSurname.value = selItem.surname;
//     disfirstName.value = selItem.firstName;
//     disOthername.value = selItem.otherNames;
//     disDob.value = selItem.dob;
//     mobileNo.value = selItem.mobile;
//     disAddress.value = selItem.address;
//     disEmail.value = selItem.email;
// }

// function updateRider() {    
//   if (disSurname.value === "") {
//         alert("Kindly enter your surname");
//         return false;
//     }

//     if (disSurname.value.length < 2 || disSurname.value.length > 30) {
//         alert(
//             "Your surname is either too short or too long! Surname must be between 2 and 30 characters"
//         );
//         return false;
//     }

//     if (disfirstName.value === "") {
//         alert("Kindly enter your Firstname");
//         return false;
//     }

//     if (disfirstName.value.length < 2 || disfirstName.value.length > 30) {
//         alert(
//             "Your first name is either too short or too long! First name must be between 2 and 30 characters"
//         );
//     return false;
// }

// if (!isDobValid(disDob.value)) return;

// if (!isMobileNoValid(mobileNo.value)) return;

// if (disAddress.value === "" || disAddress.value.length < 5) {
//     alert("Kindly Enter Your Residential Address");
//     return false;
// }

// if (!isEmailValid(disEmail.value)) return;


// const obj = {
//     id: id,
//     code: code,
//     surname: disSurname.value,
//     firstName: disfirstName.value,
//     otherNames: disOthername.value,
//     dob: disDob.value,
//     mobile: mobileNo.value,
//     address: disAddress.value,
//     email: disEmail.value,



// };

//     updateStore(RIDER_STORE_KEY, obj);
//     alert(`${obj.surname} was updated successfully`);
//     window.location.href = "../../rider.html";

// }

document.addEventListener("DOMContentLoaded", function () {
    loadFields();
});

const disSurname = document.getElementById("surname");
const disfirstName = document.getElementById("firstName");
const disOthername = document.getElementById("otherNames");
const disDob = document.getElementById("dob");
const mobileNo = document.getElementById("mobileNo");
const disAddress = document.getElementById("address");
const disEmail = document.getElementById("email");

function getSelItem() {
    const selItem = getFromStore(SELECTED_RIDER_KEY);
    if (!selItem || !selItem.id) {
        alert("Invalid Selected Item");
        window.location.href = "../../rider.html";
        return;
    }
    return selItem;
}

function loadFields() {
    const selItem = getSelItem();

    disSurname.value = selItem.surname;
    disfirstName.value = selItem.firstName;
    disOthername.value = selItem.otherNames;

    // Format date to yyyy-mm-dd
    const dob = new Date(selItem.dob);
    disDob.value = dob.toISOString().split("T")[0];

    mobileNo.value = selItem.mobile;
    disAddress.value = selItem.address;
    disEmail.value = selItem.email;
}

function updateRider() {
    const selected = getSelItem();

    if (disSurname.value === "") {
        alert("Kindly enter your surname");
        return false;
    }

    if (disSurname.value.length < 2 || disSurname.value.length > 30) {
        alert("Surname must be between 2 and 30 characters");
        return false;
    }

    if (disfirstName.value === "") {
        alert("Kindly enter your Firstname");
        return false;
    }

    if (disfirstName.value.length < 2 || disfirstName.value.length > 30) {
        alert("First name must be between 2 and 30 characters");
        return false;
    }

    if (!isDobValid(disDob.value)) return;
    if (!isMobileNoValid(mobileNo.value)) return;

    if (disAddress.value === "" || disAddress.value.length < 5) {
        alert("Kindly Enter Your Residential Address");
        return false;
    }

    if (!isEmailValid(disEmail.value)) return;

    const obj = {
        id: selected.id,
        code: selected.code,
        surname: disSurname.value,
        firstName: disfirstName.value,
        otherNames: disOthername.value,
        dob: disDob.value,
        mobile: mobileNo.value,
        address: disAddress.value,
        email: disEmail.value
    };

    if (updateStore(RIDER_STORE_KEY, obj)) {
        alert(`${obj.surname} was updated successfully`);
        window.location.href = "../../rider.html";
    } else {
        alert("Update failed");
    }
}
