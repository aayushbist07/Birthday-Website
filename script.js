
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

    if (
        balloon.classList.contains("popped") ||
        balloon.classList.contains("popping")
    ) {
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

    // Open the separate Lily Bouquet screen
    setTimeout(() => {
        showScreen("lilyBouquetScreen");
    }, 3500);
}

/* Floating Roses and Hearts on Every Screen */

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
/* Sweet Memories Screen */

const memories = [
    { image: "photo1.jpg", caption: "You're my favourite person 💗" },
    { image: "photo2.jpg", caption: "Every moment with you is special 🌸" },
    { image: "photo3.jpg", caption: "Your smile makes everything better ❤️" },
    { image: "photo4.jpg", caption: "My favourite view, always 💕" },
    { image: "photo5.jpg", caption: "A little piece of happiness 🌷" },
    { image: "photo6.jpg", caption: "You make ordinary days beautiful ✨" },
    { image: "photo7.jpg", caption: "My favourite memories include you 💗" },
    { image: "photo8.jpg", caption: "You're one of a kind 🌹" },
    { image: "photo9.jpg", caption: "So many beautiful moments together 💞" },
    { image: "photo10.jpg", caption: "And many more memories to come ❤️" }
];

let currentMemory = 0;

function showMemoriesScreen() {
    currentMemory = 0;
    showScreen("memoriesScreen");
    displayMemory();
}

function displayMemory() {
    const memory = memories[currentMemory];

    document.getElementById("memoryImage").src = memory.image;
    document.getElementById("memoryCaption").textContent = memory.caption;

    document.getElementById("memoryCounter").textContent =
        (currentMemory + 1) + " / " + memories.length;

    document.querySelectorAll(".memory-dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentMemory);
    });
}

function nextMemory() {
    currentMemory = (currentMemory + 1) % memories.length;
    displayMemory();
}

function previousMemory() {
    currentMemory =
        (currentMemory - 1 + memories.length) % memories.length;
    displayMemory();
}

/* Create navigation dots */

const memoryDots = document.getElementById("memoryDots");

memories.forEach((memory, index) => {
    const dot = document.createElement("div");
    dot.className = "memory-dot";

    if (index === 0) {
        dot.classList.add("active");
    }

    memoryDots.appendChild(dot);
});

/* Swipe support */

let touchStartX = 0;

document.getElementById("memoriesScreen").addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
});

document.getElementById("memoriesScreen").addEventListener("touchend", (event) => {
    const touchEndX = event.changedTouches[0].screenX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 50) {
        if (difference > 0) {
            nextMemory();
        } else {
            previousMemory();
        }
    }
});
/* Open the Heart Letter */
function openLetter() {
    const envelope = document.getElementById("envelope");
    const instruction = document.getElementById("envelopeInstruction");
    const letter = document.getElementById("loveLetter");

    if (envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");
    instruction.style.display = "none";

    setTimeout(() => {
        letter.classList.add("show");

        setTimeout(() => {
            letter.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 200);

    }, 900);
}
