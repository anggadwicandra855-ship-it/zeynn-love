const HER_NAME = "SOMEONE";
const ASSETS = {
    question: "assets/cat-question.png",
    maybe: "assets/cat-maybe.png",
    runaway: "assets/cat-runaway.png",
    happy: "assets/cat-happy.png",
    final: "assets/cat-final.png",
    song: "assets/song.mp3"
};

/* AUDIO SYSTEM - TOTAL LOOP FIX */
let loveMusic = null;

function setupMusic() {
    if (loveMusic) return;
    loveMusic = new Audio(ASSETS.song);
    loveMusic.volume = 0.5;
    
    // Paksa looping lewat timeupdate
    loveMusic.addEventListener('timeupdate', function() {
        if (this.duration - this.currentTime < 0.5) {
            this.currentTime = 0;
            this.play();
        }
    });
}

function startMusic() {
    if (!loveMusic) setupMusic();
    loveMusic.play().catch(e => console.log("Audio waiting..."));
}

/* BOOT SYSTEM */
const bootMessages = ["INITIALIZING SYSTEM FOR SOMEONE...", "LOADING SWEET MEMORIES...", "CLEARING OVERTHINKING...", "PREPARING SPECIAL MESSAGE...", "SYSTEM READY FOR SOMEONE ♡"];
let progress = 0;

function boot() {
    const bootProgress = document.getElementById("boot-progress");
    const bootPercent = document.getElementById("boot-percent");
    const bootStatus = document.getElementById("boot-status");
    const interval = setInterval(() => {
        progress += 1;
        if (bootProgress) bootProgress.style.width = progress + "%";
        if (bootPercent) bootPercent.textContent = progress + "%";
        if (progress % 20 === 0 && bootStatus) bootStatus.textContent = bootMessages[Math.min(Math.floor(progress/20)-1, 4)];
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById("boot-screen").classList.remove("active");
                document.getElementById("envelope-screen").classList.add("active");
            }, 800);
        }
    }, 30);
}

/* TYPEWRITER */
function typeMessage() {
    const typedElement = document.getElementById("typed-message");
    const nextBtn = document.getElementById("next-message");
    const message = `Hai kamu semesta ku... ♥\n\nMaaf yaa kalau sempat bikin kamu overthinking atau kesal...\nJujur, kamu itu sosok yang berharga banget buat aku.\n\nSetiap hari bareng kamu itu selalu spesial,\ndan aku cuma mau kamu tersenyum terus tanpa perlu ragu lagi.\n\nAda satu hal kecil yang mau aku tanyain ke kamu... ♡`;
    let index = 0;
    typedElement.textContent = "";
    function type() {
        if (index < message.length) {
            typedElement.textContent += message.charAt(index);
            index++;
            setTimeout(type, 35);
        } else if (nextBtn) nextBtn.classList.add("show");
    }
    type();
}

/* LOGIC BUTTONS */
let maybeDodgeCount = 0;
function dodgeMaybeButton() {
    const maybeBtn = document.getElementById("maybe-button");
    const coupleImg = document.getElementById("couple-image");
    maybeDodgeCount++;
    if (coupleImg) coupleImg.src = ASSETS.maybe;
    maybeBtn.style.transform = `translate(${(Math.random()-0.5)*220}px, ${(Math.random()-0.5)*140}px)`;
    if (maybeDodgeCount === 2) maybeBtn.textContent = "GAK BISA DIKLIK 😜";
    else if (maybeDodgeCount === 4) maybeBtn.textContent = "HARUS KLIK YES! ♡";
}

function createHeartBurst() {
    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("div");
        heart.className = "floating-heart";
        heart.textContent = "♥";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDelay = Math.random() * 0.8 + "s";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3200);
    }
}

/* EVENT LISTENERS */
document.addEventListener("DOMContentLoaded", () => {
    boot();
    setupMusic();

    document.getElementById("envelope").addEventListener("click", () => {
        document.getElementById("envelope").classList.add("opened");
        setTimeout(() => {
            document.getElementById("envelope-screen").classList.remove("active");
            document.getElementById("love-screen").classList.add("active");
        }, 1100);
    });

    document.getElementById("continue-button").addEventListener("click", () => {
        document.getElementById("love-screen").classList.remove("active");
        document.getElementById("message-screen").classList.add("active");
        typeMessage();
    });

    document.getElementById("next-message").addEventListener("click", () => {
        document.getElementById("message-screen").classList.remove("active");
        document.getElementById("question-screen").classList.add("active");
    });

    document.getElementById("yes-button").addEventListener("click", () => {
        startMusic();
        document.getElementById("couple-image").src = ASSETS.happy;
        createHeartBurst();
        setTimeout(() => {
            document.getElementById("question-screen").classList.remove("active");
            document.getElementById("happy-screen").classList.add("active");
            document.getElementById("happy-image").src = ASSETS.final;
            createHeartBurst();
        }, 900);
    });

    const maybeBtn = document.getElementById("maybe-button");
    maybeBtn.addEventListener("mouseover", dodgeMaybeButton);
    maybeBtn.addEventListener("touchstart", (e) => { e.preventDefault(); dodgeMaybeButton(); });
    maybeBtn.addEventListener("click", () => {
        startMusic();
        document.getElementById("question-screen").classList.remove("active");
        document.getElementById("maybe-screen").classList.add("active");
        document.getElementById("maybe-image").src = ASSETS.runaway;
    });

    document.getElementById("back-to-question").addEventListener("click", () => {
        document.getElementById("maybe-screen").classList.remove("active");
        document.getElementById("question-screen").classList.add("active");
        maybeDodgeCount = 0;
        maybeBtn.style.transform = "translate(0px, 0px)";
        maybeBtn.textContent = "MAYBE... 😜";
        document.getElementById("couple-image").src = ASSETS.question;
    });
});
