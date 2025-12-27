const countEl = document.getElementById("count");
const hintEl  = document.getElementById("hint");
const plusBtn = document.getElementById("plus");
const resetBtn= document.getElementById("reset");

const KEY = "tapCounterValue";

function loadCount() {
  const raw = localStorage.getItem(KEY);
  const n = raw === null ? 0 : Number(raw);
  return Number.isFinite(n) ? n : 0;
}

function saveCount(n) {
  localStorage.setItem(KEY, String(n));
}

let count = loadCount();
countEl.textContent = count;

plusBtn.addEventListener("click", () => {
  count += 1;
  countEl.textContent = count;
  saveCount(count);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countEl.textContent = count;
  saveCount(count);
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .then(() => hintEl.textContent = "Offline pronto ✓")
    .catch(() => hintEl.textContent = "Offline non disponibile (ok per iniziare)");
} else {
  hintEl.textContent = "Browser senza Service Worker (ok per iniziare)";
}
