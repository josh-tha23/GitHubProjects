const paletteContainer = document.getElementById("palette-container");
const generateBtn = document.getElementById("generate-btn");
const saveBtn = document.getElementById("save-btn");
const savedListEl = document.getElementById("saved-list");
const noSavedMsg = document.getElementById("no-saved-msg");
const toastEl = document.getElementById("toast");

let palette = [
  { hex: "#2563EB", locked: false },
  { hex: "#0EA5E9", locked: false },
  { hex: "#10B981", locked: false },
  { hex: "#F59E0B", locked: false },
  { hex: "#EF4444", locked: false }
];

let savedPalettes = JSON.parse(localStorage.getItem("saved_color_palettes")) || [];
let toastTimer = null;

function randomHexColor() {
  const chars = "0123456789ABCDEF";
  let hex = "#";
  for (let i = 0; i < 6; i++) {
    hex += chars[Math.floor(Math.random() * 16)];
  }
  return hex;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return { r, g, b, text: `rgb(${r}, ${g}, ${b})` };
}

// Automatically pick dark or light text so codes stay readable on any color
function getContrastTextColor(r, g, b) {
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 140 ? "#0F172A" : "#FFFFFF";
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.add("hidden");
  }, 1600);
}

function copyCode(text) {
  navigator.clipboard.writeText(text);
  showToast("Copied " + text + "!");
}

function renderPalette() {
  paletteContainer.innerHTML = "";

  for (let i = 0; i < palette.length; i++) {
    const item = palette[i];
    const rgb = hexToRgb(item.hex);
    const textColor = getContrastTextColor(rgb.r, rgb.g, rgb.b);

    const col = document.createElement("div");
    col.className = "color-col";
    col.style.backgroundColor = item.hex;
    col.style.color = textColor;

    const lockBtn = document.createElement("button");
    lockBtn.type = "button";
    lockBtn.className = "lock-btn";
    lockBtn.title = item.locked ? "Unlock colour" : "Lock colour";
    lockBtn.textContent = item.locked ? "🔒" : "🔓";
    lockBtn.addEventListener("click", function () {
      palette[i].locked = !palette[i].locked;
      renderPalette();
    });

    const infoDiv = document.createElement("div");
    infoDiv.className = "color-info";

    const hexBtn = document.createElement("button");
    hexBtn.type = "button";
    hexBtn.className = "code-btn hex-btn";
    hexBtn.textContent = item.hex;
    hexBtn.title = "Click to copy HEX";
    hexBtn.addEventListener("click", function () {
      copyCode(item.hex);
    });

    const rgbBtn = document.createElement("button");
    rgbBtn.type = "button";
    rgbBtn.className = "code-btn rgb-btn";
    rgbBtn.textContent = rgb.text;
    rgbBtn.title = "Click to copy RGB";
    rgbBtn.addEventListener("click", function () {
      copyCode(rgb.text);
    });

    infoDiv.append(hexBtn, rgbBtn);
    col.append(lockBtn, infoDiv);
    paletteContainer.appendChild(col);
  }
}

function generateNewPalette() {
  for (let i = 0; i < palette.length; i++) {
    if (!palette[i].locked) {
      palette[i].hex = randomHexColor();
    }
  }
  renderPalette();
}

function renderSavedPalettes() {
  savedListEl.innerHTML = "";

  if (savedPalettes.length === 0) {
    noSavedMsg.style.display = "block";
    return;
  }

  noSavedMsg.style.display = "none";

  for (let i = 0; i < savedPalettes.length; i++) {
    const colors = savedPalettes[i];

    const card = document.createElement("div");
    card.className = "saved-card";

    const swatches = document.createElement("div");
    swatches.className = "saved-swatches";
    swatches.title = "Click to load this palette";

    colors.forEach(function (hex) {
      const swatch = document.createElement("div");
      swatch.className = "saved-swatch";
      swatch.style.backgroundColor = hex;
      swatches.appendChild(swatch);
    });

    swatches.addEventListener("click", function () {
      for (let j = 0; j < palette.length; j++) {
        palette[j] = { hex: colors[j], locked: false };
      }
      renderPalette();
      showToast("Palette loaded!");
    });

    const actions = document.createElement("div");
    actions.className = "saved-actions";
    actions.innerHTML = `<span>${colors.join(" • ")}</span>`;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "del-saved-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function () {
      savedPalettes.splice(i, 1);
      localStorage.setItem("saved_color_palettes", JSON.stringify(savedPalettes));
      renderSavedPalettes();
    });

    actions.appendChild(delBtn);
    card.append(swatches, actions);
    savedListEl.appendChild(card);
  }
}

generateBtn.addEventListener("click", generateNewPalette);

saveBtn.addEventListener("click", function () {
  const hexList = palette.map((c) => c.hex);
  savedPalettes.unshift(hexList);
  localStorage.setItem("saved_color_palettes", JSON.stringify(savedPalettes));
  renderSavedPalettes();
  showToast("Palette saved!");
});

// Press Spacebar anywhere to generate new colours
document.addEventListener("keydown", function (event) {
  if (event.code === "Space" && document.activeElement.tagName !== "BUTTON") {
    event.preventDefault();
    generateNewPalette();
  }
});

generateNewPalette();
renderSavedPalettes();
