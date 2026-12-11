
console.log("js connected");

let boxes = document.querySelectorAll(".first, .second, .third");
let multiplayer = document.getElementById("multiBtn");
let computer = document.getElementById("computerBtn");

let mode = "";
let turn = "X";
let gameOver = false;

let wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let combination of wins) {
        let a = boxes[combination[0]].innerText;
        let b = boxes[combination[1]].innerText;
        let c = boxes[combination[2]].innerText;

        if (a !== "" && a === b && b === c)
            return a;
    }

    return null;
}

function checkDraw() {
    for (let box of boxes) {
        if (box.innerText === "") {
            return false;
        }
    }

    return true;
}

function findMoves(symbol) {
    for (let combination of wins) {
        let a = boxes[combination[0]].innerText;
        let b = boxes[combination[1]].innerText;
        let c = boxes[combination[2]].innerText;

        if (a === symbol && b === symbol && c === "")
            return combination[2];

        if (a === symbol && b === "" && c === symbol)
            return combination[1];

        if (a === "" && b === symbol && c === symbol)
            return combination[0];
    }

    return -1;
}

// Reset game
function resetGame() {
    turn = "X";
    gameOver = false;

    boxes.forEach(function(box) {
        box.innerText = "";
        box.classList.remove("X", "O");
    });
}

// Check game result
function checkGameResult() {
    let winner = checkWinner();

    if (winner) {
        alert(winner + " wins! 😊");
        gameOver = true;
        return true;
    }

    if (checkDraw()) {
        alert("Match Draw! 🤝");
        gameOver = true;
        return true;
    }

    return false;
}

// Computer mode
computer.addEventListener("click", () => {
    mode = "computer";

    computer.classList.add("selected");
    multiplayer.classList.remove("selected");

    resetGame();
});

// Multiplayer mode
multiplayer.addEventListener("click", () => {
    mode = "multiPlayer";

    multiplayer.classList.add("selected");
    computer.classList.remove("selected");

    resetGame();
});

// Box click event
boxes.forEach(function(box, index) {

    box.addEventListener("click", () => {

        if (mode === "") {
            alert("First Select the Mode...");
            return;
        }

        if (gameOver || box.innerText !== "") {
            return;
        }

        // Player move
        box.innerText = turn;
        box.classList.add(turn);

        // Check player result
        if (checkGameResult()) {
            return;
        }

        // Computer mode
        if (mode === "computer") {

            turn = "O";

            // 1. Computer winning move
            let move = findMoves("O");

            // 2. Block opponent winning move
            if (move === -1) {
                move = findMoves("X");
            }

            // 3. Random move
            if (move === -1) {

                let emptyBoxes = [];

                boxes.forEach(function(box, index) {
                    if (box.innerText === "") {
                        emptyBoxes.push(index);
                    }
                });

                if (emptyBoxes.length > 0) {
                    move = emptyBoxes[
                        Math.floor(Math.random() * emptyBoxes.length)
                    ];
                }
            }

            setTimeout(() => {

                if (gameOver) return;

                if (move !== -1) {
                    boxes[move].innerText = "O";
                    boxes[move].classList.add("O");
                }

                // Check computer result
                if (checkGameResult()) {
                    return;
                }

                turn = "X";

            }, 300);

        }

        // Multiplayer mode
        else {
            turn = (turn === "X") ? "O" : "X";
        }

    });

});
