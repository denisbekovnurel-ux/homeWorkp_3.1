const gmailInput = document.querySelector("#gmail_input");
const gmailButton = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
  const value = gmailInput.value.trim();

  if (gmailRegex.test(value)) {
    gmailResult.textContent = "Почта валидна";
    gmailResult.style.color = "green";
  } else {
    gmailResult.textContent = "Неверная gmail почта";
    gmailResult.style.color = "red";
  }
});

const parentBlock = document.querySelector(".parent_block");
const childBlock = document.querySelector(".child_block");

const maxX = parentBlock.clientWidth - childBlock.offsetWidth;
const maxY = parentBlock.clientHeight - childBlock.offsetHeight;
const step = 2;

let x = 0;
let y = 0;
let direction = "right";

function moveAround() {
  if (direction === "right") {
    x = Math.min(x + step, maxX);
    if (x >= maxX) direction = "down";
  } else if (direction === "down") {
    y = Math.min(y + step, maxY);
    if (y >= maxY) direction = "left";
  } else if (direction === "left") {
    x = Math.max(x - step, 0);
    if (x <= 0) direction = "up";
  } else if (direction === "up") {
    y = Math.max(y - step, 0);
    if (y <= 0) direction = "right";
  }

  childBlock.style.left = `${x}px`;
  childBlock.style.top = `${y}px`;

  requestAnimationFrame(moveAround);
}

moveAround();

const secondsEl = document.querySelector("#seconds");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");

let seconds = 0;
let intervalId = null;

startBtn.addEventListener("click", () => {
  if (intervalId !== null) return;
  intervalId = setInterval(() => {
    seconds++;
    secondsEl.textContent = seconds;
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  secondsEl.textContent = seconds;
});
