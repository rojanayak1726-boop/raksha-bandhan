/* =========================================
   ELEMENTS
========================================= */

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

const opening = document.getElementById("opening");
const intro = document.getElementById("intro");
const photoSection = document.getElementById("photoSection");
const envelopeSection = document.getElementById("envelopeSection");
const envelope = document.getElementById("envelope");
const letterSection = document.getElementById("letterSection");
const finalSection = document.getElementById("finalSection");

let envelopeOpened = false;


/* =========================================
   GLITTER CANVAS
========================================= */

const canvas = document.getElementById("glitter");
const ctx = canvas.getContext("2d");

let particles = [];

let width = 0;
let height = 0;


/* =========================================
   RESIZE CANVAS
========================================= */

function resizeCanvas() {

    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

}

resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas,
    { passive: true }
);


/* =========================================
   CREATE GLITTER PARTICLES
========================================= */

const particleCount =
    window.innerWidth <= 600 ? 55 : 90;


for (let i = 0; i < particleCount; i++) {

    particles.push({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        size: Math.random() * 2.5 + 0.5,

        speed: Math.random() * 0.25 + 0.05,

        opacity: Math.random(),

        direction:
            Math.random() > 0.5
                ? 1
                : -1

    });

}


/* =========================================
   ANIMATE GLITTER
========================================= */

function animateGlitter() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    particles.forEach((p) => {

        p.y -= p.speed;

        p.opacity +=
            0.01 * p.direction;


        if (p.opacity >= 1) {

            p.direction = -1;

        }


        if (p.opacity <= 0.1) {

            p.direction = 1;

        }


        if (p.y < -10) {

            p.y = height + 10;

            p.x =
                Math.random() * width;

        }


        ctx.beginPath();


        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(197, 151, 98, ${p.opacity})`;


        ctx.fill();

    });


    requestAnimationFrame(
        animateGlitter
    );

}


animateGlitter();


/* =========================================
   BEGIN EXPERIENCE
========================================= */

function beginExperience() {

    glitterBurst();

    opening.style.animation =
        "openingOut 0.9s ease forwards";


    setTimeout(() => {

        opening.classList.add("hidden");

        intro.classList.remove("hidden");

        scrollToTop();

    }, 850);

}


/* =========================================
   PHOTO
========================================= */

function showPhoto() {

    /*
        Start music after user interaction.
        This works better on mobile browsers.
    */

    startMusic();


    intro.classList.add("hidden");

    photoSection.classList.remove("hidden");


    glitterBurst();

    scrollToTop();

}


/* =========================================
   ENVELOPE SCREEN
========================================= */

function showEnvelope() {

    photoSection.classList.add("hidden");

    envelopeSection.classList.remove("hidden");


    glitterBurst();

    scrollToTop();

}


/* =========================================
   OPEN ENVELOPE
========================================= */

function openEnvelope() {

    if (envelopeOpened) {
        return;
    }


    envelopeOpened = true;


    envelope.classList.add("open");


    glitterBurst();


    const button =
        document.getElementById(
            "openLetterButton"
        );


    button.textContent =
        "Opening... ❤️";


    /*
        Wait for envelope animation.
    */

    setTimeout(() => {

        envelopeSection.classList.add("hidden");

        letterSection.classList.remove("hidden");

        scrollToTop();

    }, 1600);

}


/* =========================================
   KEYBOARD SUPPORT
========================================= */

function handleEnvelopeKey(event) {

    if (
        event.key === "Enter" ||
        event.key === " "
    ) {

        event.preventDefault();

        openEnvelope();

    }

}


/* =========================================
   FINAL SURPRISE
========================================= */

function showFinalSurprise() {

    letterSection.classList.add("hidden");

    finalSection.classList.remove("hidden");


    /*
        Multiple glitter bursts
        create the final reveal effect.
    */

    glitterBurst();


    setTimeout(() => {

        glitterBurst();

    }, 700);


    setTimeout(() => {

        glitterBurst();

    }, 1400);


    setTimeout(() => {

        glitterBurst();

    }, 2100);


    scrollToTop();

}


/* =========================================
   MUSIC
========================================= */

function startMusic() {

    music.volume = 0.45;


    const playPromise =
        music.play();


    if (
        playPromise !== undefined
    ) {

        playPromise
            .then(() => {

                musicButton.textContent =
                    "❚❚";

                musicButton.classList.add(
                    "playing"
                );

            })
            .catch(() => {

                /*
                    Some browsers may still
                    block playback.
                    User can use music button.
                */

                musicButton.textContent =
                    "♫";

            });

    }

}


/* =========================================
   TOGGLE MUSIC
========================================= */

function toggleMusic() {

    if (music.paused) {

        music.volume = 0.45;


        music.play()
            .then(() => {

                musicButton.textContent =
                    "❚❚";

            })
            .catch(() => {

                console.log(
                    "Music could not start."
                );

            });

    } else {

        music.pause();

        musicButton.textContent =
            "♫";

    }

}


/* =========================================
   GLITTER BURST
========================================= */

function glitterBurst() {

    /*
        Smaller bursts on mobile
        to keep performance smooth.
    */

    const amount =
        window.innerWidth <= 600
            ? 22
            : 35;


    for (let i = 0; i < amount; i++) {

        const glitter =
            document.createElement(
                "div"
            );


        glitter.innerHTML = "✦";


        glitter.style.position =
            "fixed";

        glitter.style.left =
            "50%";

        glitter.style.top =
            "50%";

        glitter.style.zIndex =
            "999";

        glitter.style.pointerEvents =
            "none";

        glitter.style.color =
            "#d7a86e";


        glitter.style.fontSize =
            (
                Math.random() * 12 + 8
            ) + "px";


        const angle =
            Math.random() *
            Math.PI * 2;


        const distance =
            Math.random() *
            250 + 100;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        const duration =
            Math.random() *
            900 + 900;


        const animation =
            glitter.animate(

                [

                    {
                        transform:
                            "translate(-50%, -50%) scale(0)",

                        opacity: 0
                    },


                    {
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                            ) scale(1)`,

                        opacity: 1
                    },


                    {
                        transform:
                            `translate(
                                calc(-50% + ${x * 1.3}px),
                                calc(-50% + ${y * 1.3}px)
                            ) scale(0)`,

                        opacity: 0
                    }

                ],

                {
                    duration: duration,

                    easing: "ease-out",

                    fill: "forwards"
                }

            );


        document.body.appendChild(
            glitter
        );


        animation.finished
            .then(() => {

                glitter.remove();

            })
            .catch(() => {

                glitter.remove();

            });

    }

}


/* =========================================
   SCROLL TO TOP
========================================= */

function scrollToTop() {

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });

}


/* =========================================
   OPENING ANIMATION
========================================= */

const style =
    document.createElement("style");


style.innerHTML = `

@keyframes openingOut {

    0% {
        opacity: 1;
        transform: scale(1);
    }

    100% {
        opacity: 0;
        transform: scale(1.05);
    }

}

`;


document.head.appendChild(style);


/* =========================================
   PREVENT DOUBLE-TAP ZOOM ON IMPORTANT
   INTERACTIVE ELEMENTS
========================================= */

document.querySelectorAll(
    "button, .envelope"
).forEach((element) => {

    element.addEventListener(
        "touchstart",
        () => {},
        { passive: true }
    );

});