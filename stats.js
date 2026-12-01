const storageKey = "nitetype-personal-bests";

const personalBests = JSON.parse(
    localStorage.getItem(storageKey)
) || {};

const durations = [15, 30, 60, 120];

durations.forEach(duration => {
    const records = personalBests[duration];

    if (!records) return;

    const wpmElement = document.getElementById(
        `best-wpm-${duration}`
    );

    const accuracyElement = document.getElementById(
        `best-accuracy-${duration}`
    );

    if (wpmElement) {
        wpmElement.textContent = records.wpm;
    }

    if (accuracyElement) {
        accuracyElement.textContent = records.accuracy + "%";
    }
});