
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

function showPasscode() {
    showScreen("passcodeScreen");
}

/* Passcode Keypad */

let enteredCode = "";
const correctCode = "2063";

function enterDigit(digit) {
    if (enteredCode.length >= 4) {
        return;
    }

    enteredCode += digit;
    updatePasscodeDots();

    if (enteredCode.length === 4) {
        setTimeout(() => {
            if (enteredCode === correctCode) {
                enteredCode = "";
                updatePasscodeDots();
                document.getElementById("passcodeMessage").textContent = "";
                showScreen("birthdayScreen");
            } else {
                document.getElementById("passcodeMessage").textContent =
                    "Wrong passcode! Try again 💗";

                setTimeout(() => {
                    enteredCode = "";
                    updatePasscodeDots();
                    document.getElementById("passcodeMessage").textContent = "";
                }, 900);
            }
        }, 250);
    }
}

function deleteDigit() {
    enteredCode = enteredCode.slice(0, -1);
    updatePasscodeDots();
}

function updatePasscodeDots() {
    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById("dot" + i);

        if (dot) {
            dot.textContent = i <= enteredCode.length ? "●" : "○";
        }
    }
}

/* Birthday Picture Screen */

function sayYes() {
    showScreen("balloonScreen");
}

function sayNo() {
    document.getElementById("noMessage").textContent =
        "No is not an option! Try again 😂💗";
}

/* Balloon Screen */

const balloonWords = ["YOU", "ARE", "SO", "SPECIAL"];
let poppedCount = 0;

function popBalloon(number) {
    const balloon = document.getElementById("balloon" + number);
    const word = document.getElementById("word" + number);

    if (balloon.classList.contains("popped") ||
        balloon.classList.contains("popping")) {
        return;
    }

    // Play popping animation first
    balloon.classList.add("popping");

    setTimeout(() => {
        balloon.classList.remove("popping");
        balloon.classList.add("popped");

        word.textContent = balloonWords[number];

        poppedCount++;

        if (poppedCount === 4) {
            document.getElementById("finalMessage").style.display = "block";
        }
    }, 350);
}

/* Cake Screen */

function showCakeScreen() {
    showScreen("cakeScreen");
}

let candlesBlown = false;

function blowCandles() {
    if (candlesBlown) {
        return;
    }

    candlesBlown = true;

    // Hide candle flames
    document.getElementById("flameCover2").style.display = "block";
    document.getElementById("flameCover0").style.display = "block";

    // Show smoke
    document.getElementById("smoke2").style.display = "block";
    document.getElementById("smoke0").style.display = "block";

    // Display birthday wish
    setTimeout(() => {
        document.getElementById("wishMessage").style.display = "block";
    }, 1200);
}
/* Floating roses and hearts on every screen */

function createFloatingDecoration() {
    const decorations = ["🌹", "💗", "💕", "❤️", "🌹", "💖"];

    const item = document.createElement("div");
    item.className = "floating-decoration";

    item.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (20 + Math.random() * 25) + "px";
    item.style.animationDuration = (6 + Math.random() * 4) + "s";

    document.body.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 10000);
}

setInterval(createFloatingDecoration, 550);
