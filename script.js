// CSS handles the slow bouquet reveal. This button opens the personal cat note.
const surprise = document.querySelector("#surprise");
const openButton = document.querySelector("#surpriseButton");
const closeButton = document.querySelector("#closeButton");

function openSurprise() {
  surprise.hidden = false;
  document.body.classList.add("dialog-open");
  closeButton.focus();
}

function closeSurprise() {
  surprise.hidden = true;
  document.body.classList.remove("dialog-open");
  openButton.focus();
}

openButton.addEventListener("click", openSurprise);
closeButton.addEventListener("click", closeSurprise);
surprise.addEventListener("click", (event) => {
  if (event.target === surprise) closeSurprise();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !surprise.hidden) closeSurprise();
});
