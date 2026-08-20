const form = document.querySelector("#qr-form");
const textInput = document.querySelector("#text-input");
const sizeInput = document.querySelector("#size-input");
const formatInput = document.querySelector("#format-input");
const levelInput = document.querySelector("#level-input");
const preview = document.querySelector("#qr-preview");
const status = document.querySelector("#status");
const optionSummary = document.querySelector("#option-summary");
const downloadButton = document.querySelector("#download-button");
let latestCanvas = null;

function updateSummary() {
  optionSummary.textContent = `${sizeInput.value} px · ${formatInput.value.toUpperCase()} · ${levelInput.value}`;
}

function showError(message) {
  status.className = "status error";
  status.textContent = message;
  downloadButton.disabled = true;
}

function generate() {
  const text = textInput.value.trim();
  updateSummary();

  if (!text) {
    preview.innerHTML = '<p class="empty-state">Your QR code will appear here.</p>';
    status.className = "status";
    status.textContent = "Enter text to generate a QR code.";
    latestCanvas = null;
    downloadButton.disabled = true;
    return;
  }

  if (typeof QRCode === "undefined") {
    showError("The QR generator could not be loaded. Check your connection and try again.");
    return;
  }

  preview.replaceChildren();
  try {
    new QRCode(preview, {
      text,
      width: Number(sizeInput.value),
      height: Number(sizeInput.value),
      correctLevel: QRCode.CorrectLevel[levelInput.value],
      colorDark: "#000000",
      colorLight: "#ffffff",
    });
    latestCanvas = preview.querySelector("canvas");
    status.className = "status";
    status.textContent = "QR code updated.";
    downloadButton.disabled = !latestCanvas;
  } catch (error) {
    latestCanvas = null;
    preview.innerHTML = '<p class="empty-state">This text is too long for the selected error-correction level.</p>';
    showError("Could not generate a QR code with these options.");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generate();
});

for (const control of [sizeInput, formatInput, levelInput]) {
  control.addEventListener("change", generate);
}

downloadButton.addEventListener("click", () => {
  if (!latestCanvas) return;
  const format = formatInput.value;
  latestCanvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.download = `string-to-qr.${format}`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  }, `image/${format}`);
});

updateSummary();
