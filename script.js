let piDigits = "";
let lastSearchDigits = "";
let lastPosition = -1;

// Simple single-digit letter mapping for reliable search
const keypad = {
  a: "1", b: "2", c: "3", d: "4", e: "5", f: "6",
  g: "7", h: "8", i: "9", j: "0",
  k: "1", l: "2", m: "3", n: "4", o: "5",
  p: "6", q: "7", r: "8", s: "9", t: "0",
  u: "1", v: "2", w: "3", x: "4", y: "5", z: "6"
};

// Convert word to single-digit numbers
function wordToDigits(word) {
  return word
    .toLowerCase()
    .split("")
    .map(letter => keypad[letter] || "")
    .join("");
}

// Dramatic scanning animation
function dramaticScan(callback) {
  const status = document.getElementById("status");
  status.innerText = "Scanning digits of π...";
  
  let dots = 0;
  let interval = setInterval(() => {
    dots = (dots + 1) % 4;
    status.innerText = "Scanning digits of π" + ".".repeat(dots);
  }, 300);

  setTimeout(() => {
    clearInterval(interval);
    callback();
  }, 1500);
}

// Load pi.txt
fetch("pi.txt")
  .then(res => res.text())
  .then(data => {
    piDigits = data.replace(/\s/g, ""); // remove any accidental whitespace
  })
  .catch(err => {
    document.getElementById("status").innerText =
      "Error loading π file. Make sure pi.txt is in the folder.";
  });

// Search pi
function searchPi() {
  return piDigits.indexOf(lastSearchDigits);
}

// Show snippet
function showSnippet() {
  const start = Math.max(0, lastPosition - 20);
  const end = lastPosition + lastSearchDigits.length + 20;

  const snippet = piDigits.slice(start, end);

  document.getElementById("snippet").innerHTML =
    snippet.replace(
      lastSearchDigits,
      `<span style="color:white;background:#00ffcc;">${lastSearchDigits}</span>`
    );

  document.getElementById("snippet").classList.remove("hidden");
}

// Show found
function showFound() {
  document.getElementById("status").innerText = "Sequence detected!";
  document.getElementById("result").innerText =
    `"${lastSearchDigits}" appears at digit ${lastPosition + 1} of π`;

  document.getElementById("viewBtn").classList.remove("hidden");
}

// Show not found
function showNotFound() {
  document.getElementById("status").innerText =
    "Sequence not found in 10 million digits. Infinity continues...";
}

// Search button
document.getElementById("searchBtn").addEventListener("click", () => {
  document.getElementById("result").innerText = "";
  document.getElementById("snippet").classList.add("hidden");
  document.getElementById("viewBtn").classList.add("hidden");

  const input = document.getElementById("searchInput").value;
  if (!input) {
    document.getElementById("status").innerText = "Please type a word!";
    return;
  }

  lastSearchDigits = wordToDigits(input);

  dramaticScan(() => {
    lastPosition = searchPi();
    if (lastPosition !== -1) showFound();
    else showNotFound();
  });
});

// View snippet button
document.getElementById("viewBtn").addEventListener("click", showSnippet);
