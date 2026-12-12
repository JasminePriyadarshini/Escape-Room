/* =========================================================
   GUIDE SCREEN
========================================================= */

const guideScreen =
    document.getElementById("guideScreen");

const continueBtn =
    document.getElementById("continueBtn");


continueBtn.addEventListener(
    "click",
    function () {

        guideScreen.classList.add("hide");


        /* START BACKGROUND MUSIC */

        const backgroundMusic =
            document.getElementById("backgroundMusic");


        if (backgroundMusic) {

            backgroundMusic.volume = 0.5;

            backgroundMusic.play().catch(
                function () {

                    console.log(
                        "Audio could not start."
                    );

                }
            );

        }

    }
);



/* =========================================================
   ELEMENTS
========================================================= */

const puzzleBoard =
    document.getElementById("puzzleBoard");

const piecesArea =
    document.getElementById("piecesArea");

const shuffleButton =
    document.getElementById("shuffle");

const resetButton =
    document.getElementById("reset");

const hintButton =
    document.getElementById("hint");

const timeDisplay =
    document.getElementById("time");

const message =
    document.getElementById("message");

const nextPuzzleBtn =
    document.getElementById("nextPuzzleBtn");

const tryAgainBtn =
    document.getElementById("tryAgainBtn");


/* =========================================================
   TIME UP VIDEO
========================================================= */

const timeUpScreen =
    document.getElementById("timeUpScreen");

const timeUpVideo =
    document.getElementById("timeUpVideo");

/*-- =====================================================
         TIME UP AUDIO
    ====================================================== */

const timeUpAudio =
    document.getElementById("timeUpAudio");


/* =========================================================
   PUZZLE SETTINGS
========================================================= */

const rows = 7;

const cols = 5;

const totalPieces =
    rows * cols;



/* =========================================================
   VARIABLES
========================================================= */

let pieces = [];

let timer;

let timeLeft = 240;

let gameOver = false;



/* =========================================================
   CREATE PUZZLE
========================================================= */

function createPuzzle() {

    /* GAME ACTIVE */

    gameOver = false;


    /* STOP OLD TIMER */

    clearInterval(timer);


    /* RESET TIMER TO 1 MINUTE */

    timeLeft = 240;

    updateTimer();


    /* =====================================================
       REMOVE TRY AGAIN OVERLAY
    ====================================================== */

    document.body.classList.remove(
        "try-again-active"
    );


    /* =====================================================
       HIDE TIME UP VIDEO
    ====================================================== */

    timeUpScreen.style.display =
        "none";


    timeUpVideo.pause();

    timeUpVideo.currentTime = 0;

    timeUpVideo.onended = null;



    /* =====================================================
       CLEAR OLD PUZZLE
    ====================================================== */

    puzzleBoard.innerHTML = "";

    piecesArea.innerHTML = "";

    pieces = [];

    message.innerHTML = "";



    /* =====================================================
       HIDE BUTTONS
    ====================================================== */

    nextPuzzleBtn.style.display =
        "none";

    tryAgainBtn.style.display =
        "none";



    /* =====================================================
       ENABLE CONTROLS
    ====================================================== */

    shuffleButton.disabled =
        false;

    resetButton.disabled =
        false;

    hintButton.disabled =
        false;



    /* =====================================================
       CREATE 35 BOARD SLOTS
    ====================================================== */

    for (
        let i = 0;
        i < totalPieces;
        i++
    ) {

        const slot =
            document.createElement("div");


        slot.classList.add("slot");


        slot.dataset.position =
            i;



        /* =================================================
           DRAG OVER
        ================================================= */

        slot.addEventListener(
            "dragover",
            function (event) {

                if (gameOver) return;

                event.preventDefault();

            }
        );



        /* =================================================
           DROP
        ================================================= */

        slot.addEventListener(
            "drop",
            function (event) {

                if (gameOver) return;

                event.preventDefault();


                const pieceId =
                    event.dataTransfer
                        .getData("pieceId");


                const piece =
                    document.getElementById(
                        pieceId
                    );


                if (!piece) return;


                /* SLOT ALREADY HAS A PIECE */

                if (
                    slot.children.length > 0
                ) {

                    return;

                }


                slot.appendChild(piece);


                checkPuzzle();

            }
        );


        puzzleBoard.appendChild(slot);

    }



    /* =====================================================
       CREATE 35 PUZZLE PIECES
    ====================================================== */

    for (
        let i = 0;
        i < totalPieces;
        i++
    ) {

        const piece =
            document.createElement("div");


        piece.classList.add("piece");


        piece.id =
            "piece-" + i;


        piece.draggable =
            true;


        piece.dataset.correctPosition =
            i;



        /* =================================================
           CALCULATE IMAGE POSITION
        ================================================= */

        const row =
            Math.floor(i / cols);


        const col =
            i % cols;


        const x =
            (col / (cols - 1)) * 100;


        const y =
            (row / (rows - 1)) * 100;


        piece.style.backgroundPosition =
            `${x}% ${y}%`;



        /* =================================================
           DRAG START
        ================================================= */

        piece.addEventListener(
            "dragstart",
            function (event) {

                if (gameOver) {

                    event.preventDefault();

                    return;

                }


                event.dataTransfer.setData(
                    "pieceId",
                    piece.id
                );

            }
        );



        pieces.push(piece);


        piecesArea.appendChild(piece);

    }



    /* SHUFFLE */

    shufflePieces();


    /* START TIMER */

    startTimer();

}



/* =========================================================
   SHUFFLE ONLY PIECES IN PIECES BOX
========================================================= */

function shufflePieces() {

    const boxPieces =
        Array.from(
            piecesArea.querySelectorAll(
                ".piece"
            )
        );


    for (
        let i = boxPieces.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );


        [
            boxPieces[i],
            boxPieces[j]
        ] =
        [
            boxPieces[j],
            boxPieces[i]
        ];

    }


    boxPieces.forEach(
        function (piece) {

            piecesArea.appendChild(
                piece
            );

        }
    );

}



/* =========================================================
   SHUFFLE BUTTON
========================================================= */

shuffleButton.addEventListener(
    "click",
    function () {

        if (gameOver) return;


        shufflePieces();

    }
);



/* =========================================================
   CHECK PUZZLE
========================================================= */

function checkPuzzle() {

    if (gameOver) return;


    const slots =
        document.querySelectorAll(
            ".slot"
        );


    let correctPieces = 0;



    slots.forEach(
        function (slot, index) {

            if (
                slot.children.length === 0
            ) {

                return;

            }


            const piece =
                slot.children[0];


            const correctPosition =
                Number(
                    piece.dataset
                        .correctPosition
                );



            if (
                correctPosition === index
            ) {

                correctPieces++;


                piece.classList.add(
                    "correct"
                );

            }

            else {

                piece.classList.remove(
                    "correct"
                );

            }

        }
    );



    /* =====================================================
       PUZZLE COMPLETED
    ====================================================== */

    if (
        correctPieces === totalPieces
    ) {

        gameOver = true;


        clearInterval(timer);


        /* SUCCESS MESSAGE */

        message.innerHTML =
            "🎉 YOU ESCAPED THE UPSIDE DOWN! 🎉";


        message.style.color =
            "#00ff66";


        message.style.textShadow =
            "0 0 15px #00ff66";


        /* DISABLE CONTROLS */

        shuffleButton.disabled =
            true;

        resetButton.disabled =
            true;

        hintButton.disabled =
            true;


        /* SHOW NEXT PUZZLE */

        nextPuzzleBtn.style.display =
            "inline-block";

    }

}



/* =========================================================
   RESET BUTTON
========================================================= */

resetButton.addEventListener(
    "click",
    function () {

        if (gameOver) return;


        createPuzzle();

    }
);



/* =========================================================
   HINT BUTTON
========================================================= */

hintButton.addEventListener(
    "click",
    function () {

        if (gameOver) return;


        const slots =
            document.querySelectorAll(
                ".slot"
            );


        for (
            let i = 0;
            i < totalPieces;
            i++
        ) {

            const slot =
                slots[i];


            if (
                slot.children.length === 0
            ) {

                const correctPiece =
                    pieces.find(
                        function (piece) {

                            return Number(
                                piece.dataset
                                    .correctPosition
                            ) === i;

                        }
                    );


                if (correctPiece) {

                    correctPiece.style.outline =
                        "3px solid yellow";


                    correctPiece.style.boxShadow =
                        "0 0 20px yellow";


                    setTimeout(
                        function () {

                            correctPiece.style.outline =
                                "";

                            correctPiece.style.boxShadow =
                                "";

                        },
                        2500
                    );

                }


                break;

            }

        }

    }
);



/* =========================================================
   START TIMER
========================================================= */

function startTimer() {

    clearInterval(timer);


    timer = setInterval(
        function () {

            if (gameOver) {

                clearInterval(timer);

                return;

            }


            /* REMOVE ONE SECOND */

            timeLeft--;


            updateTimer();



            /* =================================================
               TIME'S UP
            ================================================== */

            if (timeLeft <= 0) {

                clearInterval(timer);


                gameOver = true;


                /* FORCE 00:00 */

                timeLeft = 0;

                updateTimer();



                /* =================================================
                   MESSAGE
                ================================================== */

                message.innerHTML =
                    "⏰ TIME'S UP!";


                message.style.color =
                    "#ff0000";


                message.style.textShadow =
                    "0 0 15px #ff0000";



                /* =================================================
                   DISABLE CONTROLS
                ================================================== */

                shuffleButton.disabled =
                    true;

                resetButton.disabled =
                    true;

                hintButton.disabled =
                    true;



                /* =================================================
                   DISABLE PIECES
                ================================================== */

                document
                    .querySelectorAll(".piece")
                    .forEach(
                        function (piece) {

                            piece.draggable =
                                false;


                            piece.style.cursor =
                                "not-allowed";


                            piece.style.opacity =
                                "0.55";

                        }
                    );



                /* =================================================
                   HIDE TRY AGAIN
                ================================================== */

                tryAgainBtn.style.display =
                    "none";



                /* =================================================
                   HIDE NEXT PUZZLE
                ================================================== */

                nextPuzzleBtn.style.display =
                    "none";



                /* =================================================
                   SHOW TIME UP VIDEO
                ================================================= */

                timeUpScreen.style.display =
                    "flex";


                timeUpVideo.currentTime =
                    0;



            /* PLAY TIME UP VIDEO */

                    timeUpVideo.play().catch(
                    function (error) {

                    console.log(
                      "Time up video could not play:",
                    error
               );

                 }
            );


            /* PLAY TIME UP AUDIO */

                    if (timeUpAudio) {

                        timeUpAudio.currentTime = 0;

                        timeUpAudio.volume = 1.0;

                        timeUpAudio.play().catch(
                            function (error) {

                                console.log(
                                    "Time up audio could not play:",
                                    error
                                );

                            }
                        );

                    }


                /* =================================================
                   VIDEO FINISHED
                ================================================= */

                timeUpVideo.onended =
                    function () {

                        /* STOP TIME UP AUDIO */

                            if (timeUpAudio) {

                                timeUpAudio.pause();

                                timeUpAudio.currentTime = 0;

                            }


                        /* HIDE VIDEO */

                        timeUpScreen.style.display =
                            "none";


                        /* ADD DARK OVERLAY */

                        document.body.classList.add(
                            "try-again-active"
                        );


                        /* SHOW BIG TRY AGAIN */

                        tryAgainBtn.style.display =
                            "inline-block";

                    };

            }

        },
        1000
    );

}



/* =========================================================
   UPDATE TIMER
========================================================= */

function updateTimer() {

    const minutes =
        Math.floor(
            timeLeft / 60
        );


    const seconds =
        timeLeft % 60;



    timeDisplay.textContent =

        String(minutes)
            .padStart(2, "0")

        +

        ":"

        +

        String(seconds)
            .padStart(2, "0");

}



/* =========================================================
   TRY AGAIN BUTTON
========================================================= */

tryAgainBtn.addEventListener(
    "click",
    function () {


        /* REMOVE DARK OVERLAY */

        document.body.classList.remove(
            "try-again-active"
        );


        /* START A COMPLETELY NEW GAME */

        createPuzzle();

    }
);



/* =========================================================
   START GAME WHEN PAGE LOADS
========================================================= */

window.addEventListener(
    "load",
    function () {

        createPuzzle();

    }
);