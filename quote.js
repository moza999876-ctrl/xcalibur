const studioOptions = [
  [
    "wine",
    "Lace-ups · Burgundy/Cream",
    "Quilted lace-ups – Burgundy / Cream"
  ],
  [
    "tan",
    "Lace-ups · Chestnut/Black",
    "Classic lace-ups – Chestnut / Black"
  ],
  [
    "red",
    "Strap gloves · Black/Red",
    "Strap boxing gloves – Black / Red"
  ],
  [
    "mma",
    "MMA gloves · Black/Gold",
    "Open-palm MMA gloves – Black / Gold"
  ],
  [
    "mitts",
    "Focus mitts · Black/White",
    "Curved focus mitts – Black / White"
  ]
];
const filmQuotes = {
  "onyx": "Black / Orange / Green boxing gloves",
  "cobalt": "Blue / Red boxing gloves",
  "orange": "Orange / Black boxing gloves",
  "crimson": "Red / Grey boxing gloves",
  "gold": "Blue / Yellow boxing gloves"
};
for (const [id, text, value] of studioOptions) {
  const option = new Option(text, value);
  option.dataset.item = id;
  document.querySelector("#studio-options").append(option);
}
// A catalogue page can refer to its featured product or a studio design.
const params = new URLSearchParams(location.search);
if (params.get("quantity") === "1") document.querySelector("input[name=quantity]").value = "1";
const requested = params.get("item");
const featured = Array.from(document.querySelectorAll("#product option[data-item]"))
  .find(option => option.dataset.item === requested);
const selection = featured?.value || filmQuotes[requested];
if (requested === "boxing") document.querySelector("#product").value = "Other boxing gloves";
if (typeof selection === "string" && selection) document.querySelector("#product").value = selection;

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
