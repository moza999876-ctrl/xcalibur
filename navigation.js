const menu = document.querySelector(".menu-open");
const navigation = document.querySelector("#main-links");
const smallScreen = window.matchMedia("(max-width: 1040px)");

function displayMenu(open) {
  menu.hidden = !smallScreen.matches;
  navigation.hidden = smallScreen.matches && !open;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}
displayMenu(false);
menu.addEventListener("click", () => displayMenu(navigation.hidden));
smallScreen.addEventListener("change", () => displayMenu(false));
navigation.addEventListener("click", () => displayMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden && !navigation.hidden) {
    displayMenu(false);
    menu.focus();
  }
});
window.addEventListener("pageshow", () => displayMenu(false));
