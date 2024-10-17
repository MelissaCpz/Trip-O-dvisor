const switchBtnElement = document.querySelector("#theme-switch");
const bodyElement = document.querySelector("body");

const handleClickSwitch = function () {
    bodyElement.classList.toggle("theme-dark");
     // Sauvegarder l'état actuel dans localStorage
     if (bodyElement.classList.contains("theme-dark")) {
        localStorage.setItem("darkTheme", "theme-dark");
    } else {
        localStorage.setItem("darkTheme", "theme-light");
    }
};

const initLocalState = function(){
    const savedTheme = localStorage.getItem("darkTheme");

    if(savedTheme === "theme-dark"){
        bodyElement.classList.add("theme-dark");
    }
}

export const init = function () {
    switchBtnElement.addEventListener("click", handleClickSwitch);
    initLocalState();
};
