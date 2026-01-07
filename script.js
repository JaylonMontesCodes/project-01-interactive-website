// Project 01: Jaylon's Interactive Website
// Features:
// - Background color toggle
// - Text size toggle
// - Button interactions
// Built by Jaylon Montes 😎

const button = document.getElementById("changeBtn");

let isGreen = true;

const green = "#2ecc71";
const blue = "#1e90ff";

button.addEventListener("click", function () {
  if (isGreen) {
    document.body.style.backgroundColor = blue;
    button.textContent = "Go back to green 🌱";
    isGreen = false;
  } else {
    document.body.style.backgroundColor = green;
    button.textContent = "Click me & I'll turn blue 😎";
    isGreen = true;
  }
});

const textButton = document.getElementById("textBtn");
const paragraphs = document.querySelectorAll("p");

let bigText = false;

textButton.addEventListener("click", function () {
  paragraphs.forEach(function (p) {
    p.style.fontSize = bigText ? "24px" : "36px";
  });

  textButton.textContent = bigText
    ? "Make text bigger 🔍"
    : "Make text smaller 🔎";

  bigText = !bigText;
});

