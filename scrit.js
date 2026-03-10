const button = document.getElementById("showImg");
const image = document.getElementById("randomImage");

button.addEventListener("click", function () {

    const random = Math.floor(Math.random() * 9) + 1;
    const imageName = `${random}.png`;

    image.src = `img/${random}.png`;
    console.log("Current image:", imageName);

});