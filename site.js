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
const previews = {
  mma: {
    shortName: "MMA gloves",
    construction: "A padded knuckle panel sits over an open palm with individual finger loops.",
    feature: "Gold binding follows each finger loop and frames the embroidered wrist strap.",
    use: "MMA training and grappling drills.",
    detail: "Gold Xcalibur embroidery and piping across the black wrist strap."
  },
  wine: {
    shortName: "Lace-ups",
    construction: "A burgundy back meets a cream palm with a lace-up closure.",
    feature: "Two diagonal seams cross the padded cuff just above the cream binding.",
    use: "Boxing sessions with a lace-up fit.",
    detail: "Crossed rows of quilting and cream trim on the burgundy wrist."
  },
  tan: {
    shortName: "Lace-ups",
    construction: "Black laces run down a long cuff with matching black edging.",
    feature: "The thumb panel curves into a gathered seam. A tonal imprint keeps the branding subtle.",
    use: "Boxing training and pad work.",
    detail: "Gathered thumb seams and parallel rows of stitching on the chestnut gloves."
  },
  red: {
    shortName: "Strap gloves",
    construction: "A panelled black back, red palm and wide wraparound wrist strap.",
    feature: "A red chevron follows the knuckle line, with red stitching along the side panels.",
    use: "Bag and pad sessions with quick changes between rounds.",
    detail: "Red chevrons and contrast stitching on the black knuckle panels."
  },
  mitts: {
    shortName: "Focus mitts",
    construction: "A curved target face with a covered hand pocket and wrist strap on the reverse.",
    feature: "The finger channels sit under a raised hood, with a gold target mark on the striking face.",
    use: "Coach-led boxing combinations and accuracy drills.",
    detail: "The finger channels, hand pocket and gold lettering on the coach’s strap."
  }
};

const grid = document.querySelector(".studio-grid");
const filters = document.querySelector(".filters");
const designs = grid.querySelectorAll(".design");
for (const card of designs) {
  const id = card.dataset.productId;
  const name = card.querySelector("strong").textContent;
  const color = card.querySelector(".finish").textContent;
  const quote = name + " – " + color;
  const pair = card.querySelector("img");
  const detail = document.createElement("img");
  detail.alt = previews[id].detail;
  detail.loading = "lazy";
  detail.src = "assets/studio-" + id + "-detail.webp";
  detail.className = "detail-view";
  pair.after(detail);
  products[id] = {
    ...previews[id], name, color, quote,
    views: [{ src: pair.src, alt: pair.alt }, { src: detail.src, alt: detail.alt }]
  };
  const option = previews[id].shortName + " · " + color.replace(" / ", "/");
  document.querySelector("#studio-options").append(new Option(option, quote));
}
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const filter = event.target.closest("[data-filter]");
  if (!filter) return;
  const category = filter.dataset.filter;
  grid.dataset.show = category;
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === filter));
  }
  for (const card of designs) {
    card.hidden = category !== "all" && category !== card.dataset.category;
  }
});

const video = document.querySelector("#product-video");
const dialog = document.querySelector("#lightbox");
let currentProduct;
let photoIndex = 0;

function showPhoto(index) {
  const { views } = currentProduct;
  const count = views.length;
  photoIndex = (index + count) % count;
  const image = document.querySelector("#large-photo");
  const view = views[photoIndex];
  const isVideo = Boolean(view.video);
  video.pause();
  video.hidden = !isVideo;
  image.hidden = isVideo;
  if (!isVideo) {
    image.src = view.src;
    image.alt = view.alt;
  }
  const label = currentProduct.detail ? (photoIndex ? "Detail" : "Pair") : (isVideo ? "Film" : "Photo");
  document.querySelector("#photo-count").textContent = label + " · " + (photoIndex + 1) + " of " + count;
}

document.querySelectorAll("[data-product-id]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const id = button.dataset.productId;
    const item = products[id];
    currentProduct = item;
    if (item.photos) {
      const quote = item.label + " boxing gloves";
      currentProduct = {
        ...item, name: "Boxing gloves", color: item.label, quote,
        views: [{ video: true }, ...item.photos.map((photo, index) => ({
          src: "assets/" + photo + ".jpg", alt: quote + ", view " + (index + 1)
        }))]
      };
      video.src = "assets/" + id + ".mp4";
      video.poster = currentProduct.views[1].src;
    }

    document.querySelector("#gallery-type").textContent = item.photos ? "Xcalibur Boxing" : "Studio · Design preview";
    document.querySelector("#photo-title").textContent = currentProduct.name;
    document.querySelector("#product-color").textContent = currentProduct.color;
    for (const field of ["construction", "feature", "use"]) {
      document.getElementById("product-" + field).textContent = currentProduct[field];
    }
    showPhoto(event.target.matches(".detail-view") ? 1 : 0);
    dialog.showModal();
    syncFilms();
    dialog.scrollTop = 0;
  });
});
dialog.addEventListener("close", () => {
  if (video.hasAttribute("src")) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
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
  product.value = currentProduct.quote;
  dialog.close();
  product.focus({ preventScroll: true });
});

// A catalogue page can refer to its featured product or a studio design.
const requested = new URLSearchParams(location.search).get("item");
const featured = Array.from(document.querySelectorAll("#product option[data-item]"))
  .find(option => option.dataset.item === requested);
const selection = featured?.value || products[requested]?.quote;
if (selection) document.querySelector("#product").value = selection;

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

// Muted previews can run side by side. Leave manually paused clips alone.
const films = [...document.querySelectorAll(".film-player video")];
const visibleFilms = new Set();
const userPaused = new Set();

function syncFilms() {
  for (const film of films) {
    if (!visibleFilms.has(film) || document.hidden || dialog.open) {
      film.pause();
    } else if (film.paused && !userPaused.has(film)) {
      film.play().catch(() => {
        // Native controls remain available if the browser blocks autoplay.
      });
    }
  }
}

const visibility = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) visibleFilms.add(entry.target);
    else visibleFilms.delete(entry.target);
  }
  syncFilms();
});

for (const film of films) {
  film.muted = true;
  film.addEventListener("playing", () => {
    film.classList.add("playing");
    userPaused.delete(film);
  });
  film.addEventListener("pause", () => {
    if (visibleFilms.has(film) && !document.hidden && !dialog.open && film.paused) {
      userPaused.add(film);
    }
  });
  film.addEventListener("volumechange", () => {
    if (!film.muted) {
      for (const other of films) {
        if (other !== film) other.muted = true;
      }
    }
  });
  visibility.observe(film);
}
document.addEventListener("visibilitychange", syncFilms);
dialog.addEventListener("close", syncFilms);
