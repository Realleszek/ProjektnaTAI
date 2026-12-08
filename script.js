const result = document.getElementById("result");
let totalPrice = 54;
result.textContent = `Do zapłaty: ${totalPrice} zł`;

const button = document.getElementById("calculate");
const kkupon = document.getElementById("kupon");
button.addEventListener("click", function () {
const kod = kkupon.value;

if (kod === "asd") {
    totalPrice -= 3;
    
    result.textContent=`Do zapłaty: ${totalPrice}`;
} 

});

