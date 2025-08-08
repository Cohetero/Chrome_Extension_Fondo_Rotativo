let currentIndex = 0;

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set({ currentIndex: 0, lastChange: Date.now() });
});

chrome.idle.onStateChanged.addListener((newState) => {
    if (newState === "active") {
        chrome.storage.local.get(["lastChange", "currentIndex"], (data) => {
            const now = Date.now();
            const oneHour = 1000 * 60 * 60;
            if (now - data.lastChange >= oneHour) {
                const nextIndex = (data.currentIndex + 1) % 5; // 5 imágenes
                chrome.storage.local.set({ currentIndex: nextIndex, lastChange: now });
            }
        });
    }
});