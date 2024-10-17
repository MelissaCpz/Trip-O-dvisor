const boutonsElements = document.querySelectorAll(".slider__btn");
const sliderContainer = document.querySelector(".slider");
const pictures = [
    "canyon.jpg",
    "city.jpg",
    "nature.jpg",
    "ocean.jpg",
    "road.jpg",
    "ski.jpg"
];
let imgElements;
let currentImg = 0;


const generate = function(){
    const fragment = document.createDocumentFragment();
    pictures.forEach(url => {
        const imgElement = document.createElement("img");
        imgElement.src = `./img/${url}`;
        imgElement.classList.add("slider__img");
        fragment.append(imgElement);
    });
    sliderContainer.append(fragment);
    imgElements = document.querySelectorAll(".slider__img");
    imgElements[currentImg].classList.add("slider__img--current");
}

const handleClickNext = function(){
    imgElements[currentImg].classList.remove("slider__img--current");
    if(currentImg === imgElements.length - 1){
        currentImg = 0;
    }else{
        currentImg ++;
    }
    imgElements[currentImg].classList.add("slider__img--current");

}
const handleClickPrev = function(){
    imgElements[currentImg].classList.remove("slider__img--current");
    if(currentImg === 0){
        currentImg = imgElements.length - 1;
    }else{
        currentImg --;
    }
    imgElements[currentImg].classList.add("slider__img--current");
}

export const init = function(){
    generate();
    boutonsElements[0].addEventListener("click", handleClickPrev);
    boutonsElements[1].addEventListener("click", handleClickNext);
}