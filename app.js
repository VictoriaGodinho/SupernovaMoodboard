// ====== CONFIG ======
const IMAGES = [
  {
    src: "assets/img1.jpg",
    caption: "That’s Victoria. Intentional. Confident energy. Curious. Type A."
  },
  {
    src: "assets/img2.jpg",
    caption: "sketching in public because she actually loves it."
  },
  {
    src: "assets/img3.jpg",
    caption: "Drawn to design that speaks up, not just looks good."
  },
  {
    src: "assets/img4.jpg",
    caption: "TYLER THE CREATOR. Genre-breaking (music, fashion, art, direction), not afraid of contrast and visual first thinker"
  },
  {
    src: "assets/img5.png",

  },
  {
    src: "assets/img6.jpg",
    caption: "An example of type acting as an image. Victoria’s favorite way to communicate feeling. "
  }
];

// ====== STATE ======
const STORAGE_KEY = "vb_saved";
const TOTAL_KEY = "vb_total";

localStorage.setItem(TOTAL_KEY, String(IMAGES.length));

const grid = document.getElementById("grid");
const savedCountEl = document.getElementById("savedCount");
const totalCountEl = document.getElementById("totalCount");
const progressFill = document.getElementById("progressFill");
const toast = document.getElementById("toast");
const resetBtn = document.getElementById("resetBtn");

let saved = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

// ====== HELPERS ======
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 900);
}

function persist(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved]));
}

function updateProgress(){
  const savedCount = saved.size;
  const total = IMAGES.length;

  savedCountEl.textContent = savedCount;
  totalCountEl.textContent = total;

  const pct = total === 0 ? 0 : Math.round((savedCount / total) * 100);
  progressFill.style.width = `${pct}%`;

if (savedCount === total && total > 0){
  showToast("Saved all. Revealing…");
  setTimeout(() => {
    window.location.href = "loading.html";
  }, 700);
}

}

// ====== CARD BUILDER ======
function makeCard(item, index){
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = item.src;

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `Moodboard image ${index + 1}`;

  const badge = document.createElement("div");
  badge.className = "savedBadge";
  badge.textContent = "Saved";

  const btn = document.createElement("button");
  btn.className = "saveBtn";
  btn.type = "button";

  const isAlreadySaved = saved.has(item.src);
  btn.textContent = isAlreadySaved ? "Saved" : "Save";
  if (isAlreadySaved) card.classList.add("is-saved");

  btn.addEventListener("click", () => {
    if (!saved.has(item.src)){
      saved.add(item.src);
      persist();
      card.classList.add("is-saved");
      btn.textContent = "Saved";
      showToast("Saved");
      updateProgress();
    }
  });

  card.appendChild(img);
  card.appendChild(badge);
  card.appendChild(btn);

  // CAPTION (Pinterest-style, optional)
  if (item.caption && item.caption.trim() !== "") {
    const caption = document.createElement("p");
    caption.className = "pinCaption";
    caption.textContent = item.caption;
    card.appendChild(caption);
  }

  return card;
}

// ====== RENDER ======
function render(){
  grid.innerHTML = "";
  IMAGES.forEach((item, i) => {
    grid.appendChild(makeCard(item, i));
  });
  updateProgress();
}

// ====== RESET ======
resetBtn.addEventListener("click", () => {
  saved.clear();
  persist();
  showToast("Reset");
  render();
});

// INIT
render();
