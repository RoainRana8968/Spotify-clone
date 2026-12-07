const audioPlayer = new Audio();
const playButton = document.querySelector("#playbtn1");

function playSong(fileName) {
    audioPlayer.src = new URL(`./mp3folder/${encodeURIComponent(fileName)}`, document.baseURI).href;
    audioPlayer.play().catch((error) => {
        console.error(`Unable to play "${fileName}".`, error);
    });
}

document.addEventListener("click", (event) => {
    const songElement = event.target.closest("[data-song]");
    if (songElement) {
        playSong(songElement.dataset.song);
    }
});

playButton.addEventListener("click", () => {
    if (!audioPlayer.src) return;

    if (audioPlayer.paused) {
        audioPlayer.play().catch((error) => {
            console.error("Unable to resume playback.", error);
        });
    } else {
        audioPlayer.pause();
    }
});

const searchInput = document.querySelector(".search-option input");
const searchButton = document.querySelector("#searchbar");

function playSearchResult() {
    const query = searchInput.value.trim().toLowerCase();
    const matchingSong = Array.from(document.querySelectorAll(".card[data-song]"))
        .find((card) => card.querySelector(".song-name").textContent.trim().toLowerCase().includes(query));

    if (!query) return;
    if (!matchingSong) {
        console.warn(`No song found matching "${searchInput.value.trim()}".`);
        return;
    }

    playSong(matchingSong.dataset.song);
}

searchButton.addEventListener("click", playSearchResult);
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") playSearchResult();
});
