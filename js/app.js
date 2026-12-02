let pret = document.getElementById("pret");
let luni = document.getElementById("luni");
let err1 = document.getElementById("err1");
let err2 = document.getElementById("err2");
let calc = document.getElementById("calc");
let sterge = document.getElementById("sterge");
let rez = document.getElementById("rez");
let rata = document.getElementById("rata");
let verdict = document.getElementById("verdict");

calc.addEventListener("click", function () {
    let p = parseFloat(pret.value);
    let l = parseFloat(luni.value);
    let ok = true;

    if (isNaN(p) || p < 100 || p > 100000) {
        pret.classList.add("eroare");
        err1.style.display = "block";
        ok = false;
    } else {
        pret.classList.remove("eroare");
        err1.style.display = "none";
    }

    if (isNaN(l) || l < 3 || l > 36) {
        luni.classList.add("eroare");
        err2.style.display = "block";
        ok = false;
    } else {
        luni.classList.remove("eroare");
        err2.style.display = "none";
    }

    if (ok == false) {
        rez.style.display = "none";
        return;
    }

    let r = p / l;
    rata.textContent = "Rata lunară: " + r.toFixed(2) + " lei";

    rez.classList.remove("mica", "medie", "mare");

    if (r < 500) {
        verdict.textContent = "Rată mică";
        rez.classList.add("mica");
    } else if (r < 2000) {
        verdict.textContent = "Rată medie";
        rez.classList.add("medie");
    } else {
        verdict.textContent = "Rată mare: alegeți mai multe luni";
        rez.classList.add("mare");
    }

    rez.style.display = "block";
});

sterge.addEventListener("click", function () {
    pret.value = "";
    luni.value = "";
    pret.classList.remove("eroare");
    luni.classList.remove("eroare");
    err1.style.display = "none";
    err2.style.display = "none";
    rez.style.display = "none";
});