const root = document.getElementById("root");

function getNameFromURL() {
  return new URLSearchParams(window.location.search).get("p");
}

function escapeHTML(text) {
  return text.replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[
        m
      ])
  );
}

fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    const name = getNameFromURL();
    if (!name) {
      root.innerHTML = createCard(
        "Un mensaje personal",
        "Este mensaje fue creado para alguien específico."
      );
      return;
    }
    const person = data.find(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (!person) {
      root.innerHTML = createCard("No encontrado", "Este mensaje no existe.");
      return;
    }
    renderTextCreation(person);
  });

function createCard(title, message) {
  return `<div class="card-wrapper">
    <div class="effect-container"></div>
    <div class="card">
      <h1>${escapeHTML(title)}</h1>
      <div class="message-container"><p id="message" class="message">${escapeHTML(
        message
      )}</p></div>
      <small>Thanks for being part of the journey</small>
    </div>
  </div>`;
}

function renderTextCreation(person) {
  root.innerHTML = `<div class="card-wrapper">
    <div class="effect-container ${person.effect || ""}"></div>
    <div class="card">
      <h1>Hi ${escapeHTML(person.name)}</h1>
      <div class="message-container"><p id="message" class="message"></p></div>
      <small>Thanks for being part of the journey</small>
    </div>
  </div>`;

  if (person.effect === "heart") addHearts();
  if (person.effect === "fire") addFire();
  if (person.effect === "ash") addAsh();

  const container = document.getElementById("message");
  const words = person.message.split(" ");
  let index = 0;
  function createNextWord() {
    if (index >= words.length) return;
    const span = document.createElement("span");
    span.className = "word";
    let word = words[index];
    let delay = word.includes(".") ? 1200 : word.includes(",") ? 700 : 260;
    span.textContent = word + " ";
    container.appendChild(span);
    index++;
    setTimeout(createNextWord, delay);
  }
  createNextWord();
}

function addHearts() {
  const container = document.querySelector(".effect-container.heart");
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement("span");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    heart.style.transform = `scale(${0.5 + Math.random()})`;
    container.appendChild(heart);
  }
}

function addFire() {
  const container = document.querySelector(".effect-container.fire");
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const flame = document.createElement("span");
    flame.style.left = Math.random() * 100 + "vw";
    flame.style.top = Math.random() * 100 + "vh";
    flame.style.animationDuration = 1 + Math.random() * 2 + "s";
    container.appendChild(flame);
  }
}

function addAsh() {
  const container = document.querySelector(".effect-container.ash");
  if (!container) return;
  for (let i = 0; i < 80; i++) {
    const particle = document.createElement("span");
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";
    particle.style.animationDuration = 3 + Math.random() * 5 + "s";
    particle.style.transform = `scale(${0.3 + Math.random() * 0.7})`;
    container.appendChild(particle);
  }
}
