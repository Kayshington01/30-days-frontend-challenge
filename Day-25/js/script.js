let count = 0;
const countDisplay = document.querySelector("#count-display");
const addButton = document.querySelector("#add-button");
const subtractButton = document.querySelector("#subtract-button");
const resetButton = document.querySelector("#reset-button");

function addOne() {
  count++;
  countDisplay.textContent = count;
}

function subtractOne() {
  count--;
  countDisplay.textContent = count;
}

function resetCount() {
  count = 0;
  countDisplay.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

const liveNameInput = document.querySelector("#live-name-input");
const livepreview = document.querySelector("#live-preview");

liveNameInput.addEventListener("input", () => {
    const typedName = liveNameInput.value.trim();
    livepreview.textContent = typedName ? `Hello, ${typedName}!` : "Hello, friend!";
});

const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name-input");
const emailInput = document.querySelector("#email-input");
const messageInput = document.querySelector("#message-input");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "error";
    } else {
        message.textContent = `Thanks, ${name}! you are signed up `;
        message.className = "success";
        form.reset();
    }
});
