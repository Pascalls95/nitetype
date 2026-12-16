const songs = [
    {
        title: "Claude's Plan",
        artist: "Jeff Guo",
        lyrics: `And they shipping, they shipping, they shipping
They shipping, they shipping for me, yeah
Honestly, can't tell if it's a bubble to me
Tryna keep up with it, it's a struggle for me
LeetCode problems on my own are humbling me
Skimming through the PRs, "Fuck it, looks good to me"
Orchestration turned me to a team lead
After y'all are done, just commit it for me
Codex might be good, it's just not CC
Seeing everybody start to quit GPT
Claude's plan, Claude's plan
I start my day in plan mode (Plan mode)
I write lines, but not for code (Ayy, no)
I been here since 2.0 (.0 ayy)
Server down 'cause MCP (Yeah, wait)
Claude knows my API keys (Yeah, wait)
 Make another .md (Yeah, wait)
But still
Bad change
It's a lot of bad changes they shipping, they shipping
They shipping, they shipping, they shipping for me, yeah
Bad change
It's a lot of ba changes they shipping, they shipping
They shipping, they shippin, they shipping for me, yeah
Ayy, ayy
She thinks I'm a real SWE, I tell her, "Only partly
I only code with Claude, and with Cursor, I'm sorry"
Claude plugins, realise that there's levels to prompting
Ultrathink when I see errors get daunting
And not only terminal two, but termianl three (Claude)
Actually five's better, said th OG
Imagine if I never switch from o3
Claude's plan, Claude's plan
I can't code shit on my own (Ayy, no)
Gotta watch context window (Window)
I been here since 2.0 (.0 ayy)
Server down 'cause MCP (Yeah, wait)
Claude knows my API keys (Yeah, wait)
Make another .md (Yeah, wait)
But still
Bad change
It's a lot of bad changes they shipping, they shipping
They shipping, they shipping, they shipping for me, yeah
Bad change
It's a lot of bad changes they shipping, they shipping
They shipping, they shipping, they shipping for me, yeah`
    },
    {
        title: "The Real Vibe Coder",
        artist: "Pascalls",
        lyrics: `May I have your attention, please?
May I have your attention, please?
Will the real Vibe Coder please stand up?
I repeat
Will the real Vibe Coder please stand up?
We're gonna have a problem here`
    },
    {
        title: "insert song here",
        artist: "insert artist here",
        lyrics: "insert lyrics here"
    },
];

const songList = document.getElementById("song-list");
const lyricsTest = document.getElementById("lyrics-test");
const lyricsResults = document.getElementById("lyrics-results");
const lyricsPlaceholder = document.getElementById("lyrics-placeholder");
const lyricsContainer = document.getElementById("lyrics-container-thingy");
const lyricsScore = document.getElementById("lyrics-score");
const lyricsCombo = document.getElementById("lyrics-combo");

let selectedSongIndex = null;
let currentPosition = 0;
let correctCharacters= 0;
let totalKeystrokes = 0;
let startTime = null;
let testFinished = false;
let score = 0;
let combo = 0;
let highestCombo = 0;
let multiplier = 1;

function displaySongs() {
    songs.forEach((song, index) => {
        const songButton = document.createElement("button");

        songButton.innerHTML = `
            <span class="fa fa-compact-disc"></span>
            ${song.title}`;
        songButton.type = "button"; 
        songButton.classList.add("song-button");

        songButton.addEventListener("click", () => {
            startLyricsTest(index);
        });
        songList.appendChild(songButton);
    });
}

function startLyricsTest(index) {
    selectedSongIndex = index;

    const selectedSong = songs[index];

    currentPosition = 0;
    correctCharacter = 0;
    totalKeystrokes = 0;
    startTime = null;
    testFinished = false;
    score = 0;
    combo = 0;
    highestCombo = 0;
    multiplier = 0;

    document.getElementById("song-title").textContent = selectedSong.title;
    document.getElementById("song-artist").textContent = selectedSong.artist;


    lyricsPlaceholder.hidden = true;
    lyricsResults.hidden = true;
    lyricsTest.hidden = false;

    document.querySelectorAll(".song-button").forEach((button, buttonIndex) => {
        button.classList.toggle("selected", buttonIndex === index);
    });

    generateLyrics(selectedSong.lyrics);

    updateLyricsStats();
}

function generateLyrics(lyrics) {
    lyricsContainer.innerHTML = "";

    for (const character of lyrics) {
        const letter = document.createElement("span");

        letter.classList.add("lyrics-letter");
        letter.textContent = character;

        lyricsContainer.appendChild(letter);
    }
    updateLyricsCursor();
}

function updateLyricsCursor() {
    const letters = lyricsContainer.querySelectorAll(".lyrics-letter");

    letters.forEach(letter => {
        letter.classList.remove("current");
    });

    if (letters[currentPosition]) {
        letters[currentPosition].classList.add("current");
    }
}

function updateLyricsStats() {
    const elapsedTime = startTime
    ? (Date.now() - startTime) / 1000 / 60
    : 0;

    const wpm = elapsedTime > 0
    ? Math.round((correctCharacters / 5) / elapsedTime)
    :0;

    const accuracy = totalKeystrokes > 0
    ? Math.round((correctCharacters / totalKeystrokes) * 100)
    :100;

    document.getElementById("lyrics-wpm").textContent = wpm;
    document.getElementById("lyrics-accuracy").textContent = accuracy + "%";

    lyricsScore.textContent = score.toLocaleString();
    lyricsCombo.textContent = combo;
}

function finishLyricsTest() {
    testFinished = true;

    document.getElementById("final-lyrics-wpm").textContent = 
        document.getElementById("lyrics-wpm").textContent;

    document.getElementById("final-lyrics-accuracy").textContent = 
        document.getElementById("lyrics-accuracy").textContent;

    lyricsTest.hidden = true;
    lyricsResults.hidden = false;
}

function updateMultiplier() {
    multiplier = Math.min(4, Math.floor(combo / 25) + 1);
}

document.addEventListener("keydown", function(event) {
    if (selectedSongIndex === null || testFinished) return;

    if (lyricsTest.hidden) return;

    const letters = lyricsContainer.querySelectorAll(".lyrics-letter");

    if (event.key === "Backspace") {
        event.preventDefault();

        if (currentPosition > 0) {
            currentPosition--;

            const previousLetter = letters[currentPosition];

            if (previousLetter.classList.contains("correct")) {
                correctCharacters--;
                totalKeystrokes--;
                combo = Math.max(0, combo -1);
                score = Math.max(0, score - (100 * multiplier));
                updateMultiplier();
            } else if (previousLetter.classList.contains("incorrect")) {
                totalKeystrokes--;
                combo = 0;
                updateMultiplier();
            }

            previousLetter.classList.remove("correct", "incorrect");

            updateLyricsCursor();
            updateLyricsStats();
        }
        return;
    }

    if (event.key.length !== 1) return;

    event.preventDefault();

    if (startTime === null) {
        startTime = Date.now();
    }

    const expectedLetter = letters[currentPosition];

    if (!expectedLetter) return;

    totalKeystrokes++;

    if (event.key === expectedLetter.textContent) {
        expectedLetter.classList.add("correct");
        correctCharacters++;
        combo++;
        score += 100 * multiplier;

        if (combo > highestCombo) {
            highestCombo = combo;
        }

        updateMultiplier();

    } else {
        expectedLetter.classList.add("incorrect");

        combo = 0;

        updateMultiplier();
    }

    currentPosition++;

    updateLyricsCursor();
    updateLyricsStats();

    if (currentPosition === letters.length) {
        finishLyricsTest();
    }
});

document.getElementById("lyrics-restart-btn").addEventListener("click", () => {
    if (selectedSongIndex !== null) {
        startLyricsTest(selectedSongIndex);
    }
});

displaySongs();