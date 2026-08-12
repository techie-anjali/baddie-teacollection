/* =========================================================
   BADDIE ERA — SCRIPT.JS
   ========================================================= */


/* =========================================================
   SPOTIFY / YOUTUBE PLAYLIST
   ========================================================= */

const SPOTIFY_PLAYLIST =
    "https://open.spotify.com/playlist/3HQpVktrUwu6ZZRMwXE5sf";

const YT_PLAYLIST =
    "https://music.youtube.com/playlist?list=YOUR_PLAYLIST_ID";


const spotifyLink =
    document.getElementById("spotifyLink");

const ytLink =
    document.getElementById("ytLink");


if (spotifyLink) {
    spotifyLink.href = SPOTIFY_PLAYLIST;
}

if (ytLink) {
    ytLink.href = YT_PLAYLIST;
}


/* =========================================================
   LIVE CLOCK
   ========================================================= */

const clock =
    document.getElementById("clock");


function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    const formattedHours =
        String(hours).padStart(2, "0");

    const formattedMinutes =
        String(minutes).padStart(2, "0");

    if (clock) {
        clock.textContent =
            `${formattedHours}:${formattedMinutes}`;
    }
}


updateClock();

setInterval(updateClock, 1000);


/* =========================================================
   ONLINE USERS
   ========================================================= */

const onboard =
    document.getElementById("onboard");


function updateOnlineUsers() {

    // Random number only for visual effect
    const users =
        Math.floor(Math.random() * 80) + 120;

    if (onboard) {
        onboard.textContent = users;
    }
}


updateOnlineUsers();


/*
   Change the online count occasionally
   so the number feels alive.
*/

setInterval(() => {

    const current =
        parseInt(onboard?.textContent || "150");

    const change =
        Math.floor(Math.random() * 7) - 3;

    const newValue =
        Math.max(100, current + change);

    if (onboard) {
        onboard.textContent = newValue;
    }

}, 5000);


/* =========================================================
   SPILL THE TEA WALL
   ========================================================= */

const teaFab =
    document.getElementById("teaFab");

const teaOverlay =
    document.getElementById("teaOverlay");

const teaClose =
    document.getElementById("teaClose");

const teaInput =
    document.getElementById("teaInput");

const teaSubmit =
    document.getElementById("teaSubmit");

const teaFeed =
    document.getElementById("teaFeed");


/* =========================================================
   BACKEND API ENDPOINT
   ========================================================= */

const API_URL = "/api/tea";




/* =========================================================
   TIME AGO (TIMEZONE FIXED)
   ========================================================= */

function timeAgo(dateString) {

    if (!dateString) return "just now";

    // Ensure UTC interpretation if backend returns ISO string without timezone indicator
    let formattedDateString = dateString;
    if (typeof dateString === 'string' && !dateString.endsWith('Z') && !dateString.includes('+')) {
        formattedDateString += 'Z';
    }

    const timestamp = new Date(formattedDateString).getTime();

    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    // If clock skew makes it slightly negative, treat as just now
    if (seconds < 60) {
        return "just now";
    }

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) {
        return `${minutes}m ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
        return `${hours}h ago`;
    }

    const days = Math.floor(hours / 24);

    return `${days}d ago`;
}

/* =========================================================
   LOAD TEA FROM MYSQL (GET /api/tea)
   ========================================================= */

async function loadTea() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const teaList = await response.json();

        renderTea(teaList);

    } catch (error) {

        console.error("Could not load tea from backend:", error);

        renderTea([]);
    }
}


/* =========================================================
   RENDER TEA
   ========================================================= */

function renderTea(teaList) {

    if (!teaFeed) {
        return;
    }


    teaFeed.innerHTML = "";


    if (!teaList || teaList.length === 0) {

        const empty =
            document.createElement("div");

        empty.className = "tea-empty";

        empty.textContent =
            "No tea yet... be the first one 💅";

        teaFeed.appendChild(empty);

        return;
    }


    teaList.forEach((tea) => {

        const item =
            document.createElement("div");

        item.className = "tea-item";


        const message =
            document.createElement("div");

        message.className = "tea-message";

        message.textContent =
            tea.message;


        const time =
            document.createElement("div");

        time.className = "tea-time mono";

        time.textContent =
            timeAgo(tea.createdAt);


        item.appendChild(message);

        item.appendChild(time);

        teaFeed.appendChild(item);

    });
}


/* =========================================================
   OPEN TEA
   ========================================================= */

function openTea() {

    if (!teaOverlay) {
        return;
    }

    teaOverlay.classList.add("show");


    if (teaInput) {

        setTimeout(() => {

            teaInput.focus();

        }, 100);

    }
}


/* =========================================================
   CLOSE TEA
   ========================================================= */

function closeTea() {

    if (!teaOverlay) {
        return;
    }

    teaOverlay.classList.remove("show");
}


/* =========================================================
   SUBMIT TEA TO MYSQL (POST /api/tea)
   ========================================================= */

async function submitTea() {

    if (!teaInput) {
        return;
    }


    const text =
        teaInput.value.trim();


    /*
       Don't allow empty posts.
    */

    if (!text) {

        teaInput.focus();

        return;
    }


    /*
       Limit extremely long messages.
    */

    const cleanedText =
        text.slice(0, 500);


    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: cleanedText
            })
        });

        if (response.ok) {

            // Reload post list from database immediately after saving
            await loadTea();

            /*
               Clear input
            */

            teaInput.value = "";

        } else {
            console.error("Failed to save tea post:", response.statusText);
        }

    } catch (error) {

        console.error("Error submitting tea to backend:", error);

    }


    /*
       Keep the modal open
       after posting.
    */

    teaInput.focus();

}


/* =========================================================
   BUTTON EVENTS
   ========================================================= */

if (teaFab) {

    teaFab.addEventListener(
        "click",
        openTea
    );

}


if (teaClose) {

    teaClose.addEventListener(
        "click",
        closeTea
    );

}


if (teaSubmit) {

    teaSubmit.addEventListener(
        "click",
        submitTea
    );

}


/* =========================================================
   CLICK OUTSIDE MODAL
   ========================================================= */

if (teaOverlay) {

    teaOverlay.addEventListener(
        "click",
        (event) => {

            /*
               Only close if the user clicks
               the dark background.
            */

            if (
                event.target === teaOverlay
            ) {

                closeTea();

            }

        }
    );

}


/* =========================================================
   ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            closeTea();

        }

    }
);


/* =========================================================
   ENTER TO SUBMIT
   ========================================================= */

if (teaInput) {

    teaInput.addEventListener(
        "keydown",
        (event) => {

            /*
               Ctrl + Enter submits the tea.
            */

            if (
                event.key === "Enter" &&
                event.ctrlKey
            ) {

                submitTea();

            }

        }
    );

}


/* =========================================================
   INITIALIZE
   ========================================================= */

loadTea();