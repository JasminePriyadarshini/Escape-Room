const aboutMusic = document.getElementById("aboutMusic");

window.addEventListener("load", () => {

    aboutMusic.play().catch(() => {
        console.log("Waiting for user interaction...");
    });

});


document.addEventListener("click", () => {

    if (aboutMusic.paused) {
        aboutMusic.play();
    }

}, { once: true });