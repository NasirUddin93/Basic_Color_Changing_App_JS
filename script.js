const colorBox = document.getElementById("colorBox");
const changeBtn = document.getElementById("changeBtn");

const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

changeBtn.addEventListener("click", () => {
    const randomColor =colors[Math.floor(Math.random() * colors.length)];    
    colorBox.style.backgroundColor = randomColor;
});


