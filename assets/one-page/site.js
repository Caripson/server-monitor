const statusMessage = document.querySelector("#copy-status");

if (navigator.clipboard?.writeText) {
  for (const button of document.querySelectorAll("[data-copy]")) {
    const commands = document.getElementById(button.dataset.copy);
    let resetTimer;

    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(resetTimer);
      try {
        await navigator.clipboard.writeText(commands.textContent);
        button.textContent = "Copied";
        statusMessage.textContent = "Commands copied to the clipboard.";
      } catch {
        button.textContent = "Try again";
        statusMessage.textContent = "Could not copy. Select the commands to copy them manually.";
      }
      resetTimer = setTimeout(() => {
        button.textContent = "Copy";
        statusMessage.textContent = "";
      }, 2500);
    });
  }
}
