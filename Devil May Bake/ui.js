const startButton = document.getElementById("strtb");
const bakeryScreen = document.getElementById("bakeryScreen");

startButton.addEventListener("click", function () {
    bakeryScreen.classList.remove("hidden");
});