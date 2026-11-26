// Initialize state if it doesn't exist
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ sweeperState: "stopped" });
});

// Listen for messages from the popup to toggle state
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "toggleSweeper") {
    // Toggle between 'running' and 'stopped'
    chrome.storage.local.get("sweeperState", (result) => {
      const newState =
        result.sweeperState === "running" ? "stopped" : "running";
      chrome.storage.local.set({ sweeperState: newState }, () => {
        sendResponse({ state: newState });
      });
    });
    return true; // Keep the message channel open for sendResponse
  }
});

// Handle requests from popup to get current state
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getState") {
    chrome.storage.local.get("sweeperState", (result) => {
      sendResponse({ state: result.sweeperState });
    });
    return true; // Keep the message channel open for sendResponse
  }
});
