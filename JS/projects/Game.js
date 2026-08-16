// DOM Element Initial Selections
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true = Player O, false = Player X
let count = 0;    // Tracks total moves to check for a draw

// All 8 possible winning combinations rewritten using safe object properties
const winPatterns = [
    { p1: 0, p2: 1, p3: 2 }, // Horizontal top
    { p1: 3, p2: 4, p3: 5 }, // Horizontal middle
    { p1: 6, p2: 7, p3: 8 }, // Horizontal bottom
    { p1: 0, p2: 3, p3: 6 }, // Vertical left
    { p1: 1, p2: 4, p3: 7 }, // Vertical middle
    { p1: 2, p2: 5, p3: 8 }, // Vertical right
    { p1: 0, p2: 4, p3: 8 }, // Diagonal top-left to bottom-right
    { p1: 2, p2: 4, p3: 6 }  // Diagonal top-right to bottom-left
];

// Click Handling Initialization Loop
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "#33658a"; // Blue color for O marks
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#b0413e"; // Red color for X marks
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        // If all 9 slots are full and there is no winner, declare a draw
        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

// Resets global state parameters to launch a clean layout board match
const resetgame = () => {
    turnO = true;
    count = 0;
    enableboxes();
    msgcontainer.classList.add("hide");
};

// Locks down active user clicks once an outcome concludes
const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Clears layout paths and resets button interfaces for fresh interaction
const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Displays winner banner message on screen
const showWinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
};

// Handle tie scenarios
const gameDraw = () => {
    msg.innerText = "Game ended in a Draw!";
    msgcontainer.classList.remove("hide");
    disableboxes();
};

// Loops grid lines checking for successful three-in-a-row marks
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern.p1].innerText;
        let pos2val = boxes[pattern.p2].innerText;
        let pos3val = boxes[pattern.p3].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};

// Assign Click Target Event Handlers
newGameBtn.addEventListener("click", resetgame);
resetBtn.addEventListener("click", resetgame);
