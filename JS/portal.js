const enterButton = document.getElementById("enterButton");
const continueButton = document.getElementById("continueButton");
const submitButton = document.getElementById("submitButton");
const crossPortalButton = document.getElementById("crossPortalButton");

const enterScreen = document.getElementById("enterScreen");
const guideScreen = document.getElementById("guideScreen");
const riddleScreen = document.getElementById("riddleScreen");
const portalScreen = document.getElementById("portalScreen");

const answer = document.getElementById("answer");

const clockMusic = document.getElementById("clockMusic");
const backgroundMusic = document.getElementById("backgroundMusic");

/* ================= ENTER ================= */

enterButton.addEventListener("click", function () {

    /* Start clock music */
    clockMusic.play();

    /* Hide ENTER screen */
    enterScreen.classList.add("hidden");

    /* Show Simran guide */
    guideScreen.classList.remove("hidden");

});


/* ================= CONTINUE ================= */

continueButton.addEventListener("click", function () {

    guideScreen.classList.add("hidden");
    riddleScreen.classList.remove("hidden");

});


/* ================= CROSS THE PORTAL ================= */

crossPortalButton.addEventListener("click", function () {

    window.location.href = "escaped.html";

});


/* ================= SUBMIT ANSWER ================= */


/* ================= SUBMIT ANSWER ================= */

submitButton.addEventListener("click", function () {

    let userAnswer = answer.value.trim().toLowerCase();


    /* ================= CORRECT ANSWER ================= */

    if (userAnswer === "music") {

        /* Hide riddle */
        riddleScreen.classList.add("hidden");

        /* Stop clock music */
        clockMusic.pause();
        clockMusic.currentTime = 0;

        /* Show portal */
        portalScreen.classList.remove("hidden");

        /* Start Running Up That Hill */
        escapeMusic.play();

    }


  
/* ================= WRONG ANSWER ================= */

else {

    /* STOP CLOCK MUSIC */
    clockMusic.pause();
    clockMusic.currentTime = 0;

    /* HIDE RIDDLE */
    riddleScreen.classList.add("hidden");

    /* GET WRONG ANSWER SCREEN */
    const wrongVideoScreen =
        document.getElementById("wrongVideoScreen");

    const wrongVideo =
        document.getElementById("wrongVideo");

    const wrongMessage =
        document.querySelector(".wrong-message");

    const tapContinueButton =
        document.getElementById("tapContinueButton");


    /* SHOW WRONG VIDEO SCREEN */
    wrongVideoScreen.classList.remove("hidden");


    /* SHOW MESSAGE */
    wrongMessage.style.display = "flex";


    /* FORCE BUTTON TO SHOW */
    tapContinueButton.style.display = "block";
    tapContinueButton.style.visibility = "visible";
    tapContinueButton.style.opacity = "1";


    /* START VECNUSSY VIDEO */
    wrongVideo.currentTime = 0;

    wrongVideo.play();


    /* BUTTON → GAME OVER */
    tapContinueButton.onclick = function () {

        window.location.href = "gameover.html";

    };

}
});