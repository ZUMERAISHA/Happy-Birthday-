
// ==========================================
// COMPLETE BIRTHDAY WEBSITE JAVASCRIPT
// ==========================================


// ELEMENTS

const floating = document.getElementById("floating-elements");
const sparkleContainer = document.getElementById("sparkle-container");
const confettiContainer = document.getElementById("confetti-container");

const welcomePage = document.getElementById("welcomePage");
const firstPopup = document.getElementById("firstPopup");
const surpriseContainer = document.getElementById("surpriseContainer");

const letterPage = document.getElementById("letterPage");
const giftPage = document.getElementById("giftPage");

const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

const sections = Array.from(
    document.querySelectorAll(".surprise-section")
);

let currentSection = 0;


// ==========================================
// 1. TWINKLING STARS
// ==========================================

function createSparkles() {

    for (let i = 0; i < 45; i++) {

        const star = document.createElement("div");

        star.className = "sparkle";

        star.innerHTML = Math.random() > 0.5 ? "✦" : "✧";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (8 + Math.random() * 17) + "px";

        star.style.setProperty(
            "--duration",
            (2 + Math.random() * 4) + "s"
        );

        star.style.animationDelay =
            Math.random() * 5 + "s";

        sparkleContainer.appendChild(star);

    }

}


// ==========================================
// 2. FLOATING HEARTS AND FLOWERS
// ==========================================

function createFloatingHearts() {

    const decorations = [
        "💜", "💗", "✨", "🌸", "♡", "⭐", "🌷"
    ];

    for (let i = 0; i < 15; i++) {

        const element = document.createElement("div");

        element.className = "floating-heart";

        element.innerHTML =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        element.style.left = Math.random() * 100 + "%";

        element.style.fontSize =
            (14 + Math.random() * 18) + "px";

        element.style.animationDuration =
            (9 + Math.random() * 12) + "s";

        element.style.animationDelay =
            Math.random() * 10 + "s";

        floating.appendChild(element);

    }

}


// ==========================================
// 3. FALLING CONFETTI
// ==========================================

const colors = [
    "#c58af2",
    "#ff9ed2",
    "#ffd166",
    "#b9a0ff",
    "#ffb5a7",
    "#ffffff"
];

function createConfetti(amount = 20) {

    for (let i = 0; i < amount; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.width =
            (5 + Math.random() * 7) + "px";

        piece.style.height =
            (8 + Math.random() * 10) + "px";

        piece.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        confettiContainer.appendChild(piece);

        piece.addEventListener("animationend", () => {
            piece.remove();
        });

    }

}


// ==========================================
// 4. PARTY POPPER
// ==========================================

function partyPopper() {

    for (let i = 0; i < 90; i++) {

        const particle = document.createElement("div");

        particle.style.position = "fixed";
        particle.style.width = "8px";
        particle.style.height = "12px";
        particle.style.borderRadius = "3px";

        particle.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.left = "50%";
        particle.style.top = "50%";

        particle.style.zIndex = "150";
        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 300;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.animate(
            [
                {
                    transform: "translate(0,0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(${x}px, ${y}px) rotate(720deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 1200 + Math.random() * 900,
                easing: "cubic-bezier(.15,.7,.3,1)"
            }
        ).onfinish = () => {
            particle.remove();
        };

    }

}


// START BACKGROUND DECORATIONS

createSparkles();
createFloatingHearts();


// A LITTLE FALLING CONFETTI

setInterval(() => {
    createConfetti(8);
}, 1800);


// ==========================================
// 5. OPEN FIRST POPUP
// ==========================================

document.getElementById("openSurprise")
.addEventListener("click", () => {

    firstPopup.classList.add("active");

    partyPopper();

});


// ==========================================
// 6. SHOW ONE SURPRISE PAGE AT A TIME
// ==========================================

function showSection(index) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    if (index < 0 || index >= sections.length) {
        return;
    }

    currentSection = index;

    sections[currentSection].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// ==========================================
// 7. BEGIN JOURNEY + AUTOMATIC MUSIC
// ==========================================

document.getElementById("beginJourney")
.addEventListener("click", async () => {

    // CLOSE POPUP

    firstPopup.classList.remove("active");


    // HIDE WELCOME PAGE

    welcomePage.style.display = "none";


    // SHOW SURPRISE CONTAINER

    surpriseContainer.classList.add("active");


    // SHOW FIRST SURPRISE PAGE

    showSection(0);


    // SHOW MUSIC CONTROL

    musicButton.classList.add("visible");


    // PARTY EFFECT

    partyPopper();


    // AUTOMATICALLY START MUSIC

    music.volume = 0.5;

    try {

        await music.play();

        musicButton.innerHTML = "♫ Pause Music";

    } catch (error) {

        musicButton.innerHTML = "▶ Resume Music";

        console.log(
            "Music could not start. Check your audio file:",
            error
        );

    }

});


// ==========================================
// 8. NEXT SURPRISE BUTTONS
// ==========================================

document.querySelectorAll(".next-surprise")
.forEach(button => {

    button.addEventListener("click", () => {

        if (currentSection < sections.length - 1) {

            showSection(currentSection + 1);

            partyPopper();

        }

    });

});


// ==========================================
// 9. OPEN AND CLOSE LETTER
// ==========================================

document.getElementById("openLetter")
.addEventListener("click", () => {

    letterPage.classList.add("active");

    document.body.style.overflow = "hidden";

    letterPage.scrollTop = 0;

    partyPopper();

});


document.getElementById("closeLetter")
.addEventListener("click", () => {

    letterPage.classList.remove("active");

    document.body.style.overflow = "";

    partyPopper();

});


// ==========================================
// 10. OPEN AND CLOSE GIFT
// ==========================================

document.getElementById("openGift")
.addEventListener("click", () => {

    giftPage.classList.add("active");

    document.body.style.overflow = "hidden";

    giftPage.scrollTop = 0;

    partyPopper();

});


document.getElementById("closeGift")
.addEventListener("click", () => {

    giftPage.classList.remove("active");

    document.body.style.overflow = "";

    partyPopper();

});


// ==========================================
// 11. MUSIC PAUSE AND RESUME
// ==========================================

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicButton.innerHTML = "♫ Pause Music";

        } catch (error) {

            musicButton.innerHTML = "▶ Resume Music";

            console.log("Music could not resume:", error);

        }

    } else {

        music.pause();

        musicButton.innerHTML = "▶ Resume Music";

    }

});


// ==========================================
// 12. FINAL CELEBRATION
// ==========================================

document.getElementById("celebrateAgain")
.addEventListener("click", () => {

    // CLOSE ANY OPEN SCREENS

    letterPage.classList.remove("active");
    giftPage.classList.remove("active");
    firstPopup.classList.remove("active");


    // HIDE SURPRISE PAGES

    surpriseContainer.classList.remove("active");

    sections.forEach(section => {
        section.classList.remove("active");
    });


    // RETURN TO WELCOME PAGE

    welcomePage.style.display = "flex";

    currentSection = 0;

    document.body.style.overflow = "";

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });


    // KEEP MUSIC PLAYING

    // Music only stops if the visitor presses Pause.


    // PARTY POPPER

    partyPopper();

});
