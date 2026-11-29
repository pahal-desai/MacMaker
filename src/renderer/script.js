const btn = document.getElementById("getstarted");
const fixbtn = document.getElementById("fixbtn");

if (btn) {
    btn.addEventListener("click", () => {
        window.location.href = "deps.html";
    });
}

if (fixbtn) {
    fixbtn.addEventListener("click", () => {
        window.location.href = "fixboot.html";
    });
}
