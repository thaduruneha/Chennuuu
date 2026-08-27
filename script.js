// ==========================================
// MUSIC
// ==========================================

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");


// Start music

function startMusic() {

    music.volume = 0.8;

    music.play()
        .then(function () {

            musicButton.innerHTML = "🔊";

            console.log("Music started");

        })
        .catch(function (error) {

            console.log("Music error:", error);

        });
}


// Music ON / OFF

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(function () {

                musicButton.innerHTML = "🔊";

            })
            .catch(function (error) {

                console.log("Music error:", error);

            });

    } else {

        music.pause();

        musicButton.innerHTML = "🎵";
    }
}



// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageNumber) {

    const pages =
        document.querySelectorAll(".page");


    pages.forEach(function (page) {

        page.classList.remove("active");

        page.style.display = "none";

    });


    const selectedPage =
        document.getElementById(
            "page" + pageNumber
        );


    if (selectedPage) {

        selectedPage.style.display = "flex";

        setTimeout(function () {

            selectedPage.classList.add("active");

        }, 10);

    }
}



// ==========================================
// OPEN IT
// ==========================================

function startSurprise() {

    // Start song after user clicks
    startMusic();

    // Go to Page 2
    showPage(2);
}



// ==========================================
// NEXT PAGE
// ==========================================

function nextPage(pageNumber) {

    showPage(pageNumber);

}



// ==========================================
// NO BUTTON
// ==========================================

function moveButton(button) {

    const x =
        Math.random() * 200 - 100;

    const y =
        Math.random() * 100 - 50;


    button.style.transform =
        `translate(${x}px, ${y}px)`;
}



// ==========================================
// GIFTS
// ==========================================

function openGift(giftNumber) {

    const title =
        document.getElementById("giftTitle");

    const text =
        document.getElementById("giftText");


    if (giftNumber === 1) {

        title.innerHTML =
            "Gift No. 1 ❤️";

        text.innerHTML =
            "You are my favourite brother! 😂❤️";

    }


    else if (giftNumber === 2) {

        title.innerHTML =
            "Gift No. 2 🎁";

        text.innerHTML =
            "Thank you for always being there for me. ❤️";

    }


    else if (giftNumber === 3) {

        title.innerHTML =
            "Gift No. 3 🥹";

        text.innerHTML =
            "No matter how much we fight, you will always be special to me. ❤️";

    }


    // Go to Page 5

    showPage(5);
}



// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const pages =
            document.querySelectorAll(".page");


        pages.forEach(function (page) {

            page.style.display = "none";

            page.classList.remove("active");

        });


        const firstPage =
            document.getElementById("page1");


        if (firstPage) {

            firstPage.style.display = "flex";

            firstPage.classList.add("active");

        }

    }
);