
let password = "";

const correctPassword = "2063";

let poppedCount = 0;

let celebrationStarted = false;

const words = ["YOU", "ARE", "SO", "SPECIAL"];


// SHOW KEYPAD

function showKeypad() {

    document.getElementById("keypadSection")
        .classList.remove("hidden");

}


// ENTER PASSCODE

function enterDigit(digit) {

    if (password.length >= 4) return;

    password += digit;

    updateDots();

    if (password.length === 4) {
        setTimeout(checkPassword, 300);
    }

}


// UPDATE PASSWORD BOXES

function updateDots() {

    const boxes = document.querySelectorAll(
        "#passwordDots span"
    );

    boxes.forEach((box, index) => {

        box.innerText = password[index] ? "●" : "";

    });

}


// DELETE DIGIT

function deleteDigit() {

    password = password.slice(0, -1);

    document.getElementById("errorMessage")
        .innerText = "";

    updateDots();

}


// CHECK PASSCODE

function checkPassword() {

    if (password === correctPassword) {

        document.getElementById("welcomeScreen")
            .classList.add("hidden");

        document.getElementById("birthdayScreen")
            .classList.remove("hidden");

    } else {

        document.getElementById("errorMessage")
            .innerText = "Oops! Try again ❤️";

        password = "";

        updateDots();

    }

}


// YES BUTTON

function sayYes() {

    document.getElementById("birthdayScreen")
        .classList.add("hidden");

    document.getElementById("balloonScreen")
        .classList.remove("hidden");

    window.scrollTo(0, 0);

}


// NO BUTTON

function sayNo() {

    document.getElementById("answerMessage")
        .innerText =
        "Hehe, you're not allowed to say no! 😂❤️";

}


// POP BALLOONS

function popBalloon(index) {

    const balloons = document.querySelectorAll(".balloon");

    const balloon = balloons[index];

    // Prevent popping the same balloon twice

    if (balloon.classList.contains("popped")) {
        return;
    }

    // Pop the balloon

    balloon.classList.add("popped");

    // Reveal its word

    const word = document.getElementById("word" + index);

    word.innerText = words[index];

    word.classList.add("show");

    // Update counter

    poppedCount++;

    document.getElementById("balloonCounter")
        .innerText =
        "Balloons popped: " + poppedCount + " / 4";


    // When all balloons are popped

    if (poppedCount === 4) {

        setTimeout(showFinalMessage, 900);

    }

}


// SHOW FINAL MESSAGE

function showFinalMessage() {

    document.getElementById("finalMessage")
        .classList.remove("hidden");

    document.getElementById("balloonCounter")
        .innerText = "You popped all the balloons! 💗";

    if (!celebrationStarted) {

        celebrationStarted = true;

        // Start extra floating decorations

        setInterval(createRose, 500);

        setInterval(createHeart, 400);

    }

}


// CREATE FLOATING ROSES

function createRose() {

    const rose = document.createElement("div");

    rose.classList.add("rose");

    const roses = ["🌹", "🌸", "🌷"];

    rose.innerText =
        roses[Math.floor(Math.random() * roses.length)];

    rose.style.left = Math.random() * 100 + "vw";

    rose.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 10000);

}


// CREATE FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const hearts = ["💗", "💕", "💖", "❤️", "💓"];

    heart.innerText =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}


// ORIGINAL FLOATING ROSES

setInterval(createRose, 700);
