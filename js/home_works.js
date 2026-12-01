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

let position = 0;
const step = 2;
const maxPosition = parentBlock.clientWidth - childBlock.offsetWidth;

function moveRight() {
    position = Math.min(position + step, maxPosition);
    childBlock.style.left = `${position}px`;

    if (position < maxPosition) {
        requestAnimationFrame(moveRight); 
    }
}

moveRight();