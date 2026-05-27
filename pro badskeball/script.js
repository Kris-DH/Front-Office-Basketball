function showGMMode() {
    document.getElementById("mainMenu").classList.remove("active");
    document.getElementById("gmMenu").classList.add("active");
}

function showMainMenu() {
    document.getElementById("gmMenu").classList.remove("active");
    document.getElementById("createGMMenu").classList.remove("active");

    document.getElementById("mainMenu").classList.add("active");
}

function showCreateGM() {
    document.getElementById("gmMenu").classList.remove("active");
    document.getElementById("createGMMenu").classList.add("active");
}

function showGMMenu() {
    document.getElementById("createGMMenu").classList.remove("active");
    document.getElementById("gmMenu").classList.add("active");
}

function exitGame() {
    alert("Exit is disabled in browser prototype.");
}