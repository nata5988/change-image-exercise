"use strict";

const changeImgBtn = document.getElementById("changeImage");
const getImageElem = document.getElementById("imagePlaceholder");

changeImgBtn.addEventListener("click", function() {
    if (changeImgBtn.textContent === "After") {
        getImageElem.src = "img/after.png";
        changeImgBtn.textContent = "Before";
    } else {
        getImageElem.src = "img/before.png";
        changeImgBtn.textContent = "After";
    }
});