// script.js

function openWelcome() {

  document
    .getElementById("screen1")
    .classList
    .remove("active");

  document
    .getElementById("screen2")
    .classList
    .add("active");
}

function checkPassword() {

  const pass =
    document.getElementById("password").value;

  if (pass === "522003") {

    document
      .getElementById("screen2")
      .classList
      .remove("active");

    document
      .getElementById("screen3")
      .classList
      .add("active");

  } else {

    document.getElementById("wrong").innerHTML =
      "Wrong Password 😭";
  }
}

function sayYes() {

  document.getElementById("finalMessage").innerHTML =

    `
    😭❤️ I LOVE YOU MEENZY ❤️😭
    <br><br>

    🌸 THANK YOU SO MUCH 🌸

    <br><br>

    💍 FOREVER YOURS — KARTIK 💍

    <br><br>

    ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️
    `;
}

/* RUNNING NO BUTTON */

const noBtn =
  document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

  const x =
    Math.random() * 400 - 200;

  const y =
    Math.random() * 250 - 120;

  noBtn.style.transform =
    `translate(${x}px, ${y}px)`;
});