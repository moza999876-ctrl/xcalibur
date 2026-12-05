const products = {
  "onyx": {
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
    "label": "Orange / Black",
    "photos": [
      "orange-0",
      "orange-1",
      "orange-2",
      "orange-3"
    ]
  },
  "crimson": {
    "label": "Red / Grey",
    "photos": [
      "crimson-0",
      "crimson-1",
      "crimson-2",
      "crimson-3"
    ]
  },
  "gold": {
    "label": "Blue / Yellow",
    "photos": [
      "gold-0",
      "gold-1",
      "gold-2",
      "gold-3"
    ]
  },
  "cobalt": {
    "label": "Blue / Red",
    "photos": [
      "cobalt-0",
      "cobalt-1",
      "cobalt-2",
      "cobalt-3"
    ]
  }
};
const dialog = document.querySelector("#lightbox");
let currentProduct;
let photoIndex = 0;

function showPhoto(index) {
  const { label, photos } = currentProduct;
  photoIndex = (index + photos.length) % photos.length;
  const image = document.querySelector("#large-photo");
  image.src = `assets/${photos[photoIndex]}.jpg`;
  image.alt = `${label} boxing gloves, view ${photoIndex + 1}`;
  document.querySelector("#photo-title").textContent = label;
  document.querySelector("#photo-count").textContent = `${photoIndex + 1} of ${photos.length}`;
}

document.querySelectorAll("[data-product-id]").forEach((button) => {
  button.addEventListener("click", () => {
    currentProduct = products[button.dataset.productId];
    showPhoto(0);
    dialog.showModal();
  });
});
document.querySelector("#close-photo").addEventListener("click", () => dialog.close());
document.querySelector("#previous-photo").addEventListener("click", () => showPhoto(photoIndex - 1));
document.querySelector("#next-photo").addEventListener("click", () => showPhoto(photoIndex + 1));
dialog.addEventListener("keydown", (event) => {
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
