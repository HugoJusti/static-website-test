const img = document.querySelector("img");
const caption = document.getElementById("caption");
let on = false;

img.addEventListener("click", () => {
  on = !on;
  img.style.filter = on ? "grayscale(1)" : "none";
  caption.textContent = on ? "Black & white" : "Click the image";
});
