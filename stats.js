const storageKey = "nitetype-personal-bests";

const personalBests = JSON.parse(
    localStorage.getItem(storageKey)
) || {};