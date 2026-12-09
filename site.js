const products = {
  "onyx": {
    "construction": "Glossy cowhide with soft latex padding and a lace-up cuff.",
    "feature": "Three raised wrist pads guide the laces on this Mexican-style glove.",
    "use": "Sparring.",
    "label": "Black / Orange / Green",
    "photos": [
      "pair",
      "lacing",
      "cuff",
      "profile",
      "side",
      "construction",
      "hero"
    ]
  },
  "orange": {
    "construction": "Cowhide shell, soft tricot lining, and layers of soft latex padding.",
    "feature": "An enlarged grip bar and angled thumb help the hand settle into a natural fist.",
    "use": "Training with an emphasis on punch feedback.",
    "label": "Orange / Black",
    "photos": [
      "orange-0",
      "orange-1",
      "orange-2",
      "orange-3"
    ]
  },
  "crimson": {
    "construction": "Glossy cowhide shell with soft latex padding.",
    "feature": "A wrist-lock strap wraps around the cuff for a secure fit.",
    "use": "Sparring.",
    "label": "Red / Grey",
    "photos": [
      "crimson-0",
      "crimson-1",
      "crimson-2",
      "crimson-3"
    ]
  },
  "gold": {
    "construction": "Cowhide exterior and ultra-soft latex padding.",
    "feature": "A supportive wrist complements the soft hand compartment on this Japanese-style glove.",
    "use": "Sparring.",
    "label": "Blue / Yellow",
    "photos": [
      "gold-0",
      "gold-1",
      "gold-2",
      "gold-3"
    ]
  },
  "cobalt": {
    "construction": "Thick goatskin exterior with soft latex padding.",
    "feature": "The angled cuff has EVA reinforcement at the wrist.",
    "use": "Sparring and mitt work.",
    "label": "Blue / Red",
    "photos": [
      "cobalt-0",
      "cobalt-1",
      "cobalt-2",
      "cobalt-3"
    ]
  }
};
const video = document.querySelector("#product-video");
const dialog = document.querySelector("#lightbox");
let currentProduct;
let photoIndex = 0;

function showPhoto(index) {
  const { label, photos } = currentProduct;
  const count = photos.length + 1;
  photoIndex = (index + count) % count;
  const image = document.querySelector("#large-photo");
  const isVideo = photoIndex === 0;
  video.pause();
  video.hidden = !isVideo;
  image.hidden = isVideo;
  if (!isVideo) {
    image.src = "assets/" + photos[photoIndex - 1] + ".jpg";
    image.alt = label + " boxing gloves, view " + photoIndex;
  }
  document.querySelector("#photo-title").textContent = label;
  document.querySelector("#photo-count").textContent = (isVideo ? "Video" : "Photo") + " · " + (photoIndex + 1) + " of " + count;
}

document.querySelectorAll("[data-product-id]").forEach((button) => {
  button.addEventListener("click", () => {
    currentProduct = products[button.dataset.productId];
    video.src = "assets/" + button.dataset.productId + ".mp4";
    video.poster = "assets/" + currentProduct.photos[0] + ".jpg";
    for (const field of ["construction", "feature", "use"]) {
      document.getElementById("product-" + field).textContent = currentProduct[field];
    }
    showPhoto(0);
    dialog.showModal();
  });
});
dialog.addEventListener("close", () => video.pause());
document.querySelector("#close-photo").addEventListener("click", () => dialog.close());
document.querySelector("#previous-photo").addEventListener("click", () => showPhoto(photoIndex - 1));
document.querySelector("#next-photo").addEventListener("click", () => showPhoto(photoIndex + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.target === video) return;
  if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
});
document.querySelector(".dialog-quote").addEventListener("click", () => {
  const product = document.querySelector("#product");
  product.value = `${currentProduct.label} boxing gloves`;
  dialog.close();
  product.focus({ preventScroll: true });
});

document.querySelectorAll("[data-quote-product]").forEach((link) => {
  link.addEventListener("click", () => {
    const product = document.querySelector("#product");
    product.value = link.dataset.quoteProduct;
    product.focus({ preventScroll: true });
  });
});

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const details = String(fields.get("text")).trim();
  const notes = form.elements.namedItem("text");
  if (!details) {
    notes.value = "";
    notes.reportValidity();
    return;
  }
  const quantity = fields.get("quantity");
  const message = [
    "Hello Xcalibur, I'd like a quote.",
    `Product: ${fields.get("product")}`,
    quantity ? `Estimated quantity: ${quantity}` : "",
    `Project details: ${details}`
  ].filter(Boolean).join("\n");
  const url = new URL(form.action);
  url.searchParams.set("text", message);
  window.location.assign(url.href);
});

// Keep the native player available when JavaScript is disabled.
document.querySelectorAll(".film-player").forEach((player) => {
  const film = player.querySelector("video");
  const play = player.querySelector("button");
  film.controls = false;
  play.hidden = false;
  play.addEventListener("click", async () => {
    film.controls = true;
    play.hidden = true;
    film.classList.add("playing");
    try {
      await film.play();
    } catch {
      play.hidden = false;
    }
  });
});
document.addEventListener("play", (event) => {
  if (event.target instanceof HTMLVideoElement) {
    for (const film of document.querySelectorAll("video")) {
      if (film !== event.target) film.pause();
    }
  }
}, true);
