let pret = document.getElementById("pret");
let luni = document.getElementById("luni");
let err1 = document.getElementById("err1");
let err2 = document.getElementById("err2");
let calc = document.getElementById("calc");

calc.addEventListener("click", function () {
    let p = parseFloat(pret.value);
    let l = parseFloat(luni.value);

    if (isNaN(p) || p < 100 || p > 100000) {
        pret.classList.add("eroare");
        err1.style.display = "block";
    } else {
        pret.classList.remove("eroare");
        err1.style.display = "none";
    }

    if (isNaN(l) || l < 3 || l > 36) {
        luni.classList.add("eroare");
        err2.style.display = "block";
    } else {
        luni.classList.remove("eroare");
        err2.style.display = "none";
    }
});