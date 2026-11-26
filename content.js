let intervalId;

function startDeleting(dateLimit) {
  async function deleteOldMessages() {
    const messages = document.querySelectorAll(
      ".msg-selectable-entity__checkbox-circle"
    );
    const timeStamps = document.querySelectorAll(
      ".msg-conversation-listitem__time-stamp"
    );
    let foundOldMessages = false;

    messages.forEach((message, index) => {
      const timeText = timeStamps[index]?.innerText;
      if (!timeText) return;

      const messageDate = new Date(timeText);
      if (messageDate < dateLimit) {
        foundOldMessages = true;
        message.click(); // Click to select the message
      }
    });

    if (foundOldMessages) {
      const deleteButton = document.querySelector('[aria-label="Delete"]');
      if (deleteButton) deleteButton.click(); // Click delete button
    } else {
      clearInterval(intervalId); // Stop if no more old messages found
    }
  }

  intervalId = setInterval(deleteOldMessages, 3000); // Run every 3 seconds
}

function stopDeleting() {
  clearInterval(intervalId);
}

window.addEventListener("message", (event) => {
  const { action, date } = event.data;
  if (action === "start") {
    startDeleting(new Date(date));
  } else {
    stopDeleting();
  }
});
