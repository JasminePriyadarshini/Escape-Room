// =========================================
// THE WALL - PUZZLE 01
// COMPLETE JAVASCRIPT
// =========================================


// =========================================
// GET HTML ELEMENTS
// =========================================
const jasmineIntro = document.getElementById("jasmineIntro");
const dialogueText = document.getElementById("dialogueText");
const continueIntroButton = document.getElementById("continueIntroButton");
const wallPuzzle = document.getElementById("wallPuzzle");
const answerInput = document.getElementById("answerInput");
const submitButton = document.getElementById("submitButton");

const gameMessage = document.getElementById("gameMessage");
const nextButton = document.getElementById("nextButton");

const backgroundMusic = document.getElementById("backgroundMusic");

const letters = document.querySelectorAll(".letters span");


// =========================================
// JASMINE FULL DIALOGUE
// =========================================

const jasmineDialogue = `
Hey there! Welcome to the escape room. I'm Jasmine, and I'll be your guide. 
Something strange has happened in Hawkins, and the room you're standing in 
is trying to communicate with you. Look carefully at the wall. The lights 
will reveal a hidden message, but you have to watch carefully and remember 
every letter in the exact order. Once you figure out the hidden message, 
enter it in the answer box to unlock the next stage. Good luck... you'll need it.
`;


// =========================================
// INTRO SETTINGS
// =========================================

const introDelay = 1000;


// =========================================
// SHOW JASMINE + FULL PARAGRAPH
// =========================================

function showDialogue() {

    dialogueText.textContent =
        jasmineDialogue.trim();

    // Show Continue button
    continueIntroButton.style.display = "block";
}


// =========================================
// FINISH JASMINE INTRO
// =========================================
continueIntroButton.addEventListener("click", () => {
    finishIntroduction();
});
function finishIntroduction() {

    // Jasmine + dialogue box fade out
    jasmineIntro.classList.add("hide");


    // Fade-out complete hone ke baad
    setTimeout(() => {

        // Actual Wall game show
        wallPuzzle.classList.add("show");


        // Game visible hone ke baad
        setTimeout(() => {

            startLightSequence();

        }, 1000);

    }, 1300);
}


// =========================================
// PAGE LOAD
// =========================================

window.addEventListener("load", () => {

    // Jasmine show
    setTimeout(() => {

        showDialogue();

    }, introDelay);


    // Background music
    if (backgroundMusic) {

        backgroundMusic.volume = 0.35;

        backgroundMusic.play().catch(() => {

            console.log(
                "Music will start after user interaction."
            );

        });

    }

});


// =========================================
// MUSIC FALLBACK
// =========================================

document.addEventListener(
    "click",
    () => {

        if (
            backgroundMusic &&
            backgroundMusic.paused
        ) {

            backgroundMusic.volume = 0.35;

            backgroundMusic.play().catch(() => {});

        }

    },
    { once: true }
);


// =========================================
// SECRET MESSAGE
// =========================================

const secretWord = [
    "W",
    "I",
    "L",
    "L"
];


// =========================================
// DIFFERENT LIGHT COLOURS
// =========================================

const lightColors = [

    "#ff2020",  // RED
    "#00d9ff",  // BLUE
    "#ffd21f",  // YELLOW
    "#7cff4f"   // GREEN

];


// Current letter
let currentLight = 0;

// Current colour
let colorIndex = 0;


// =========================================
// LIGHT ONE LETTER
// =========================================

function lightLetter(letter) {

    // -------------------------------------
    // TURN OFF ALL OTHER LETTERS
    // -------------------------------------

    letters.forEach((item) => {

        item.classList.remove("active");

        item.style.removeProperty(
            "--light-color"
        );

    });


    // -------------------------------------
    // FIND REQUIRED LETTER
    // -------------------------------------

    const letterElement =
        document.querySelector(
            `.letters span[data-letter="${letter}"]`
        );


    // Agar letter mil gaya
    if (letterElement) {

        // ---------------------------------
        // GET CURRENT COLOUR
        // ---------------------------------

        const currentColor =
            lightColors[colorIndex];


        // ---------------------------------
        // SET COLOUR
        // ---------------------------------

        letterElement.style.setProperty(
            "--light-color",
            currentColor
        );


        // ---------------------------------
        // TURN LIGHT ON
        // ---------------------------------

        letterElement.classList.add("active");


        // ---------------------------------
        // NEXT COLOUR
        // ---------------------------------

        colorIndex++;

        if (
            colorIndex >=
            lightColors.length
        ) {

            colorIndex = 0;

        }


        // ---------------------------------
        // TURN LIGHT OFF
        // ---------------------------------

        setTimeout(() => {

            letterElement.classList.remove(
                "active"
            );

            letterElement.style.removeProperty(
                "--light-color"
            );

        }, 1000);

    }

}


// =========================================
// START W → I → L → L
// =========================================

function startLightSequence() {

    // Start from first letter
    currentLight = 0;

    // Start from first colour
    colorIndex = 0;


    function nextLight() {

        // ---------------------------------
        // STOP AFTER ALL LETTERS
        // ---------------------------------

        if (
            currentLight >=
            secretWord.length
        ) {

            return;

        }


        // ---------------------------------
        // GET LETTER
        // ---------------------------------

        const currentLetter =
            secretWord[currentLight];


        // ---------------------------------
        // LIGHT LETTER
        // ---------------------------------

        lightLetter(currentLetter);


        // ---------------------------------
        // MOVE TO NEXT LETTER
        // ---------------------------------

        currentLight++;


        // ---------------------------------
        // NEXT LIGHT
        // ---------------------------------

        setTimeout(() => {

            nextLight();

        }, 1500);

    }


    // Start
    nextLight();

}


// =========================================
// SUBMIT BUTTON
// =========================================

submitButton.addEventListener(
    "click",
    checkAnswer
);


// =========================================
// ENTER KEY
// =========================================

answerInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            checkAnswer();

        }

    }
);


// =========================================
// CHECK ANSWER
// =========================================

function checkAnswer() {

    // Get user's answer
    const playerAnswer =
        answerInput.value
            .trim()
            .toUpperCase();


    // -------------------------------------
    // EMPTY ANSWER
    // -------------------------------------

    if (playerAnswer === "") {

        gameMessage.textContent =
            "ENTER THE MESSAGE FIRST...";

        gameMessage.style.color =
            "#ff4444";

        return;

    }


    // -------------------------------------
    // CORRECT ANSWER
    // -------------------------------------

    if (
        playerAnswer ===
        secretWord.join("")
    ) {

        puzzleSolved();

    }


    // -------------------------------------
    // WRONG ANSWER
    // -------------------------------------

    else {

        wrongAnswer();

    }

}


// =========================================
// WRONG ANSWER
// =========================================

function wrongAnswer() {
    const wrongAnswerScreen = document.getElementById("wrongAnswerScreen");
    const part2Video = document.getElementById("part2Video");

    if (backgroundMusic) {
        backgroundMusic.pause();
    }

    wrongAnswerScreen.style.display = "flex";

    part2Video.pause();
    part2Video.currentTime = 0;
    part2Video.muted = false;

    part2Video.play().catch(error => {
        console.log("Video playback failed:", error);
    });
}
// =========================================
// PUZZLE SOLVED
// =========================================



    function puzzleSolved() {

    gameMessage.textContent =
        "✓ PUZZLE SOLVED — THE WALL HAS SPOKEN.";

    gameMessage.style.color = "#ffffff";

    answerInput.disabled = true;
    submitButton.disabled = true;

    // NEXT PUZZLE button show
    setTimeout(() => {
        nextButton.style.display = "inline-block";
    }, 1000);
}
   //function puzzleSolved() {
    //gameMessage.textContent =
    //    "✓ PUZZLE SOLVED — THE WALL HAS SPOKEN.";

    //gameMessage.style.color = "#ffffff";

    //answerInput.disabled = true;
    //submitButton.disabled = true;

    //letters.forEach((letter) => {

       // letter.style.setProperty(
        //    "--light-color",
         //   "#ff2020"
       // );

        l//etter.classList.add("active");

    //});

    //setTimeout(() => {

       // nextButton.style.display = "inline-block";

    //}, 500);
//}

/*function puzzleSolved() {

    gameMessage.textContent =
        "✓ PUZZLE SOLVED — THE WALL HAS SPOKEN.";

    gameMessage.style.color =
        "#ffffff";


    // Disable input
    answerInput.disabled = true;


    // Disable submit
    submitButton.disabled = true;


    // -------------------------------------
    // ALL LETTERS GLOW
    // -------------------------------------

    letters.forEach((letter) => {

        letter.style.setProperty(
            "--light-color",
            "#ff2020"
        );

        letter.classList.add("active");

    });*/


    // -------------------------------------
    // SHOW NEXT BUTTON
    // -------------------------------------

    setTimeout(() => {

        nextButton.style.display =
            "inline-block";

    }, 1000);





// =========================================
// WRONG ANSWER SHAKE ANIMATION
// =========================================

const shakeStyle =
    document.createElement("style");


shakeStyle.textContent = `

    #answerInput.wrong {

        animation:
            shakeInput 0.4s ease;

    }


    @keyframes shakeInput {

        0% {
            transform: translateX(0);
        }

        25% {
            transform: translateX(-8px);
        }

        50% {
            transform: translateX(8px);
        }

        75% {
            transform: translateX(-8px);
        }

        100% {
            transform: translateX(0);
        }

    }

`;


document.head.appendChild(shakeStyle);

const wrongContinueButton = document.getElementById("wrongContinueButton");

wrongContinueButton.addEventListener("click", () => {
    window.location.href = "gameover.html";
});
