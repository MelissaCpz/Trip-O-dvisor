const filters = document.querySelector(".filters");

const handleClickFilter = function(event){
    if(event.target.name === "rating"){
        const inputElement = event.target;
        const reviewsElements = document.querySelectorAll(`[data-rating='${inputElement.value}']`);
        reviewsElements.forEach(review => {
            review.classList.toggle("review--hidden");
        });
    }
}
export const init = function(){
    filters.addEventListener("click", handleClickFilter);
}