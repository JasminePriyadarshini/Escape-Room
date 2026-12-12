/* =========================================================
   GET ELEMENTS
========================================================= */

const introScreen = document.getElementById("introScreen");
const radioScreen = document.getElementById("radioScreen");

const continueButton = document.getElementById("continueButton");

const playButton = document.getElementById("playButton");
const radioBeep = document.getElementById("radioBeep");
const soundEffect = document.getElementById("soundEffect");

const hintButton = document.getElementById("hintButton");
const hintBox = document.getElementById("hintBox");

const answerInput = document.getElementById("answerInput");
const enterButton = document.getElementById("enterButton");

const successMessage = document.getElementById("successMessage");

const nextLevelArea = document.getElementById("nextLevelArea");


/* =========================================================
   CONTINUE BUTTON
   EVA SCREEN → RADIO SCREEN
========================================================= */

continueButton.addEventListener("click", function () {

    introScreen.style.display = "none";

    radioScreen.style.display = "block";

});


/* =========================================================
   PLAY RADIO BEEP
========================================================= */

playButton.addEventListener("click", function () {

    // Start sound from beginning
    radioBeep.currentTime = 0;

    // Play Morse code audio
    radioBeep.play();

    // Show visual BEEP effect
    soundEffect.classList.add("active");

});


/* =========================================================
   WHEN RADIO SOUND FINISHES
========================================================= */

radioBeep.addEventListener("ended", function () {

    // Remove visual BEEP effect
    soundEffect.classList.remove("active");

});


/* =========================================================
   HINT BUTTON
========================================================= */

hintButton.addEventListener("click", function () {

    // Show / hide hint
    hintBox.classList.toggle("show");

});


/* =========================================================
   ENTER BUTTON
========================================================= */

enterButton.addEventListener("click", function () {

    checkAnswer();

});


/* =========================================================
   ENTER KEY
   User can press keyboard ENTER
========================================================= */

answerInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        checkAnswer();

    }

});


/* =========================================================
   CHECK ANSWER
========================================================= */

function checkAnswer() {

    // Get user's answer
    const answer = answerInput.value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "");


    /* =====================================================
       CORRECT ANSWER
       CLOSE THE GATE
    ===================================================== */

    if (answer === "closethegate") {

        // Show correct message
        successMessage.classList.add("show");


        // After 700ms show Next Level screen
        setTimeout(function () {

            nextLevelArea.classList.add("show");

        }, 700);


    }


    /* =====================================================
       WRONG ANSWER
    ===================================================== */

    else {

        // Nothing happens for now
        // We can add Mind Flayer / red screen animation later

    }

}