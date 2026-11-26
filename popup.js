const button = document.getElementById("startStopButton");
const dateInput = document.getElementById("dateInput");

// Initialize button state based on the stored state
chrome.runtime.sendMessage({ action: "getState" }, (response) => {
  if (response.state === "running") {
    button.textContent = "Stop";
  } else {
    button.textContent = "Start";
  }
});

// Toggle state when button is clicked
button.addEventListener("click", () => {
  if (!dateInput.value) {
    alert("Please select a date.");
    return;
  }

  chrome.runtime.sendMessage({ action: "toggleSweeper" }, (response) => {
    const newState = response.state;
    button.textContent = newState === "running" ? "Stop" : "Start";

    // Send the selected date to content.js if starting
    if (newState === "running") {
      const selectedDate = new Date(dateInput.value);
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: startSweeping,
          args: [selectedDate],
        });
      });
    } else {
      stopSweeping(); // Directly call to stop sweeping if stopping
    }
  });
});

function startSweeping(dateLimit) {
  window.postMessage({ action: "start", date: dateLimit });
}

function stopSweeping() {
  window.postMessage({ action: "stop" });
}
