const menuBtnsElement = document.querySelector(".menu__color-switcher");
const bodyElement = document.querySelector("body");
const logoElement = document.querySelector(".logo__image");

const handleClickColor = function (event) {
    if (event.target.classList.contains("theme-button")) {
        const btn = event.target;
        const color = btn.id;
        bodyElement.classList.remove("theme-blue", "theme-red", "theme-green");
        bodyElement.classList.add(color);
        logoElement.src = `img/logo-${color}.png`
        localStorage.setItem("colorTheme", color);
    }
};

const initLocalState = function(){
    const savedTheme = localStorage.getItem("colorTheme");
    if(savedTheme){
        bodyElement.classList.add(savedTheme);
        logoElement.src = `img/logo-${savedTheme}.png`
    }
}

export const init = function () {
    menuBtnsElement.addEventListener("click", handleClickColor);
    initLocalState();
};
