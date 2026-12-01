
// START THE SURPRISE AND MUSIC

function startSurprise() {

    const music = document.getElementById("music");

    music.volume = 0.6;

    music.play().catch(error => {
        console.log("Music playback error:", error);
    });

    nextPage(2);
}


// CHANGE BETWEEN PAGES

function nextPage(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// FLOATING HEART ANIMATION

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = ["❤️", "💕", "💗", "💖", "💘"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}


// CREATE HEARTS CONTINUOUSLY

setInterval(createHeart, 450);
