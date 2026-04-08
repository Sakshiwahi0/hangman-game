// Hangman Game
// Sakshi A01474988

let game = {
    word: "",
    hint: "",
    guessed: [],
    wrong: 0,
    maxWrong: 6,
    over: false
};

// START GAME
function startGame() {

    fetch("data/words.json")
    .then(res => res.json())
    .then(data => {

        let random = data[Math.floor(Math.random() * data.length)];

        game.word = random.word.toLowerCase().trim();
        game.hint = random.hint;

        game.guessed = [];
        game.wrong = 0;
        game.over = false;

        // reset UI
        document.getElementById("hint").innerText = "Hint: " + game.hint;
        document.getElementById("message").innerText = "";
        document.getElementById("usedLetters").innerText = "";

        let input = document.getElementById("letterInput");
        input.disabled = false;
        input.value = "";
        input.focus();

        updateWord();
        updateImage();
    });
}

// DISPLAY WORD
function updateWord() {

    let display = "";

    for (let l of game.word) {
        if (game.guessed.includes(l)) {
            display += l + " ";
        } else {
            display += "_ ";
        }
    }

    document.getElementById("wordDisplay").innerText = display;
}

// IMAGE UPDATE
function updateImage() {

    let img = document.getElementById("hangmanImg");

    img.src = "images/" + game.wrong + ".png";

    img.style.opacity = 0;
    setTimeout(() => {
        img.style.opacity = 1;
    }, 150);
}

// GUESS LETTER
function guessLetter() {

    if (game.over) return;

    let input = document.getElementById("letterInput");
    let letter = input.value.toLowerCase().trim();

    if (!letter || letter.length !== 1 || !/[a-z]/.test(letter)) {
        document.getElementById("message").innerText = "Enter valid letter";
        input.value = "";
        return;
    }

    if (game.guessed.includes(letter)) {
        document.getElementById("message").innerText = "Already used";
        input.value = "";
        return;
    }

    game.guessed.push(letter);

    document.getElementById("usedLetters").innerText =
        "Used: " + game.guessed.join(", ");

    input.value = "";

    if (game.word.includes(letter)) {
        document.getElementById("message").innerText = "Correct";
    } else {
        game.wrong++;
        document.getElementById("message").innerText = "Wrong";
    }

    updateWord();
    updateImage();
    checkGame();
}

// CHECK WIN/LOSE
function checkGame() {

    let win = true;

    for (let l of game.word) {
        if (!game.guessed.includes(l)) {
            win = false;
            break;
        }
    }

    if (win) {
        document.getElementById("message").innerText = "You Won!";
        endGame();
    }

    if (game.wrong >= game.maxWrong) {
        document.getElementById("message").innerText =
            "You Lost! Word was: " + game.word;
        endGame();
    }
}

// END GAME
function endGame() {
    game.over = true;
    document.getElementById("letterInput").disabled = true;
}

// EVENTS (THIS FIXES PLAY AGAIN)
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("guessBtn").addEventListener("click", guessLetter);

    document.getElementById("letterInput").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            guessLetter();
        }
    });

    document.getElementById("playAgainBtn").addEventListener("click", function() {
        startGame();
    });

    startGame(); // start first game
});