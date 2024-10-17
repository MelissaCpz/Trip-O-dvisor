//  récupérer les éléments du dom
const navLinkElement = document.querySelector("#newsletterLink");
const containerElement = document.querySelector(".newsletter");
const closeBtnElement = document.querySelector(".newsletter__close");
// utiliser une variable comme un bouton qu'on active ou désactive au besoin
// let hasBeenToggleOnce = false;


//  faire une fonction pour gérer la visibilité de la newsletter
const handleClickVisibility = function(event){
    event.preventDefault();
    containerElement.classList.toggle("newsletter--hidden");
    // l'avantage des eventsListeners comparé aux onclick c'est que les eventsListeners sont désactivable
    window.removeEventListener("scroll", handleScrollVisibility);
}

const handleScrollVisibility = function(){
    //  si le scroll dépasse les 300 px et que la fenetre de newsletter n'est pas déjà ouverte je l'ouvre
    if(window.scrollY > 300 && containerElement.classList.contains("newsletter--hidden")){
        containerElement.classList.remove("newsletter--hidden");
        window.removeEventListener("scroll", handleScrollVisibility);
    }

    //  bonus si la fenetre a déjà été ouverte et fermé je ne fais cette action
}
//  faire une fonction init pour faire tourner nos events listeners
export const init = function(){
    navLinkElement.addEventListener("click", handleClickVisibility);
    closeBtnElement.addEventListener("click", handleClickVisibility);
    window.addEventListener("scroll", handleScrollVisibility)

    // un remove cible précisement un event et sa fonction, si un autre event de même type tourne il continuera de tourner à moins que je le supprime lui aussi spécifiquement, exemple malgré le remove du scroll sur la newsletter l'event ci dessous continuerai de marcher
    // window.addEventListener("scroll", () => {
    //     console.log("mon deuxieme scroll");
    // })
}