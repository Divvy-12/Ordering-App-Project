const supCount = document.getElementById("supCount");
const cusCount = document.getElementById("cusCount");
const dispCount = document.getElementById("dispCount");
const tranCount = document.getElementById("tranCount");


document.addEventListener("DOMContentLoaded", function(){
    loadCount();
});

function loadCount(){
  const supData = getFromStore(SUPER_MARKET_STORE_KEY);
  if (supData !== null) supCount.textContent = supData.length.toString();

    const cusData = getFromStore(CUSTOMER_STORE_KEY);
  if (cusData !== null) cusCount.textContent = cusData.length.toString();

    const dispData = getFromStore(RIDER_STORE_KEY);
  if (dispData !== null) dispCount.textContent = dispData.length.toString();

   const tranData = getFromStore(ORDER_STORE_KEY);
  if (tranData !== null) tranCount.textContent = tranData.length.toString();
};