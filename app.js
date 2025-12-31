const root = document.getElementById("root");

function getNameFromURL() {
  return new URLSearchParams(window.location.search).get("p");
}

function escapeHTML(text) {
  return text.replace(
    /[&<>"']/g,
    (m) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      }[m])
  );
}

fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    const name = getNameFromURL();

    if (!name) {
      root.innerHTML = `
        <div class="card">
          <h1>Un mensaje personal</h1>
          <p class="message">Este mensaje fue creado para alguien específico.</p>
        </div>
      `;
      return;
    }

    const person = data.find(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );

    if (!person) {
      root.innerHTML = `
        <div class="card">
          <h1>No encontrado</h1>
          <p class="message">Este mensaje no existe.</p>
        </div>
      `;
      return;
    }

    renderTextCreation(person);
  });

function renderTextCreation(person) {
  root.innerHTML = `
    <div class="card">
      <h1>Hi ${escapeHTML(person.name)}</h1>
      <p id="message" class="message"></p>
      <small>Thanks for being part of the journey</small>
    </div>
  `;

  const container = document.getElementById("message");
  const words = person.message.split(" ");

  let index = 0;

  function createNextWord() {
    if (index >= words.length) return;

    const span = document.createElement("span");
    span.className = "word";

    let word = words[index];

    // Manejo de pausas narrativas
    let delay = 260;

    if (word.includes(".")) delay = 1200;
    else if (word.includes(",")) delay = 700;

    span.textContent = word + " ";
    container.appendChild(span);

    document.documentElement.style.setProperty(
      "--bg-shift",
      `${Math.min(index * 0.4, 12)}%`
    );

    index++;
    setTimeout(createNextWord, delay);
  }

  createNextWord();
}
