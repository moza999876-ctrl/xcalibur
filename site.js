const products = {
  "onyx": {
    "description": "Mexican-style lace-up glove with glossy cowhide and soft latex padding for sparring. Three raised pads along the back of the wrist guide the laces.",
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
    "description": "Cowhide glove with a bolt detail, enlarged grip bar, and angled thumb. A soft tricot lining sits inside the glove, with layers of soft latex padding across the striking surface.",
    "label": "Orange / Black",
    "photos": [
      "orange-0",
      "orange-1",
      "orange-2",
      "orange-3"
    ]
  },
  "crimson": {
    "description": "Glossy cowhide and soft latex padding for sparring. The wrist-lock strap wraps around the cuff to secure the fit.",
    "label": "Red / Grey",
    "photos": [
      "crimson-0",
      "crimson-1",
      "crimson-2",
      "crimson-3"
    ]
  },
  "gold": {
    "description": "Japanese-style sparring glove with a cowhide exterior, ultra-soft latex padding, and a supportive wrist.",
    "label": "Blue / Yellow",
    "photos": [
      "gold-0",
      "gold-1",
      "gold-2",
      "gold-3"
    ]
  },
  "cobalt": {
    "description": "Thick goatskin leather with soft latex padding for sparring and mitt work. An angled cuff and EVA padding reinforce the wrist.",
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
    document.querySelector("#product-description").textContent = currentProduct.description;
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
