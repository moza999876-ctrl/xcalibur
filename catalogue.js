const views = Array.from(document.querySelectorAll(".view-strip button"));
const mainView = document.querySelector(".item-image");
const zoom = document.querySelector(".zoom");
const quote = document.querySelector(".item-quote");
let selected = 0;

function showView(index) {
  selected = (index + views.length) % views.length;
  const button = views[selected];
  const photo = button.querySelector("img");
  views.forEach((view, i) => view.setAttribute("aria-pressed", String(i === selected)));
  mainView.style.cssText = button.style.cssText;
  const image = mainView.querySelector("img");
  image.srcset = photo.srcset;
  image.src = photo.src;
  image.alt = photo.alt;
  if (zoom.open) loadOriginal();
  mainView.href = photo.src;
  mainView.setAttribute("aria-label", "Enlarge " + photo.alt);
  if (quote) quote.href = "../contact-us/?item=" + encodeURIComponent(button.dataset.item) + "#quote";
  zoom.querySelector("span").textContent = (selected + 1) + " / " + views.length;
}

function loadOriginal() {
  const frame = zoom.querySelector(".zoom-frame");
  const image = frame.querySelector("img");
  const photo = views[selected].querySelector("img");
  frame.style.cssText = views[selected].style.cssText;
  image.src = photo.src;
  image.alt = photo.alt;
}

views.forEach((button, index) => button.addEventListener("click", () => showView(index)));
mainView.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  loadOriginal();
  zoom.showModal();
});
zoom.querySelector("#dismiss").addEventListener("click", () => zoom.close());
zoom.querySelector("#prev").addEventListener("click", () => showView(selected - 1));
zoom.querySelector("#next").addEventListener("click", () => showView(selected + 1));
zoom.addEventListener("click", (event) => {
  if (event.target === zoom) zoom.close();
});
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (!zoom.open && !event.target.closest(".item-gallery")) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  showView(selected + (event.key === "ArrowRight" ? 1 : -1));
  if (!zoom.open) views[selected].focus();
});
// When the pair is already shown above the gallery, open on the detail photo.
const leadImage = document.querySelector(".model img");
showView(leadImage && leadImage.src === mainView.href && views.length > 1 ? 1 : 0);
