const emailForm = document.getElementById("emailForm");

const focusSection =
    document.getElementById("focusSection");

const focusSlider =
    document.getElementById("focusSlider");

const hourDisplay =
    document.getElementById("hourDisplay");

const startFocusBtn =
    document.getElementById("startFocusBtn");

const sessionTimer =
    document.getElementById("sessionTimer");

/* EMAIL SUBMIT */

emailForm.addEventListener("submit", (e) => {

    e.preventDefault();

    focusSection.classList.remove("hidden");

    focusSection.scrollIntoView({
        behavior: "smooth"
    });

});


focusSlider.addEventListener("input", () => {

    hourDisplay.textContent =
        focusSlider.value;

});


let countdown;

startFocusBtn.addEventListener("click", () => {

    clearInterval(countdown);

    let hours =
        parseInt(focusSlider.value);

    let totalSeconds =
        hours * 60 * 60;

    countdown = setInterval(() => {

        totalSeconds--;

        const hrs =
            String(Math.floor(totalSeconds / 3600))
            .padStart(2, "0");

        const mins =
            String(Math.floor((totalSeconds % 3600) / 60))
            .padStart(2, "0");

        const secs =
            String(totalSeconds % 60)
            .padStart(2, "0");

        sessionTimer.textContent =
            `${hrs}:${mins}:${secs}`;

        if (totalSeconds <= 0) {

            clearInterval(countdown);

            sessionTimer.textContent =
                "Session Complete";

        }

    }, 1000);

});

/* REVEAL ANIMATION */

const reveals =
    document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach((element) => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

});

