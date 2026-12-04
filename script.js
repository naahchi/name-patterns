(() => {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("constellation");
  const lettersGroup = document.getElementById("letters");
  const dotsGroup = document.getElementById("dots");
  const connectionsGroup = document.getElementById("connections");
  const nameInput = document.getElementById("nameInput");
  const nameDisplay = document.getElementById("nameDisplay");
  const spacedName = document.getElementById("spacedName");
  const stepCount = document.getElementById("stepCount");
  const sequence = document.getElementById("sequence");
  const message = document.getElementById("message");
  const downloadBtn = document.getElementById("downloadBtn");

  const CENTER = 300, RADIUS = 215, LETTER_RADIUS = 246;
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  let currentName = "";
  let currentLetters = [];

  function pointFor(letter) {
    const index = alphabet.indexOf(letter);
    const angle = (-90 + index * (360 / 26)) * Math.PI / 180;
    return {
      x: CENTER + Math.cos(angle) * RADIUS,
      y: CENTER + Math.sin(angle) * RADIUS
    };
  }

  function element(tag, attrs = {}) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function drawBase(active = []) {
    lettersGroup.replaceChildren();
    dotsGroup.replaceChildren();
    alphabet.forEach(letter => {
      const p = pointFor(letter);
      dotsGroup.appendChild(element("circle", { cx: p.x, cy: p.y, r: 2.8, class: "dot" }));
      const index = alphabet.indexOf(letter);
      const angle = (-90 + index * (360 / 26)) * Math.PI / 180;
      const x = CENTER + Math.cos(angle) * LETTER_RADIUS;
      const y = CENTER + Math.sin(angle) * LETTER_RADIUS;
      const text = element("text", { x, y, class: `letter${active.includes(letter) ? " active" : ""}` });
      text.textContent = letter;
      lettersGroup.appendChild(text);
    });
  }

  function drawConnections(chars) {
    connectionsGroup.replaceChildren();
    if (!chars.length) return;
    const points = chars.map(pointFor);
    if (points.length === 1) {
      const p = points[0];
      connectionsGroup.appendChild(element("circle", { cx: p.x, cy: p.y, r: 7, class: "connection" }));
      return;
    }
    const d = points.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    connectionsGroup.appendChild(element("path", { d, class: "connection" }));
    connectionsGroup.appendChild(element("path", { d, class: "connection-core" }));
    const end = points[points.length - 1];
    connectionsGroup.appendChild(element("circle", { cx: end.x, cy: end.y, r: 8, fill: "#fff0a1", filter: "url(#goldGlow)" }));
    connectionsGroup.appendChild(element("circle", { cx: end.x, cy: end.y, r: 4, fill: "#17140b" }));
  }

  function drawSequence(chars) {
    sequence.replaceChildren();
    for (let i = 0; i < 12; i++) {
      const slot = document.createElement("div");
      slot.className = "sequence-slot" + (chars[i] ? " filled" : "") + (i === chars.length - 1 && chars.length ? " current" : "");
      slot.textContent = chars[i] || "?";
      sequence.appendChild(slot);
    }
  }

  function generate() {
    const raw = nameInput.value.trim();
    const chars = raw.toUpperCase().replace(/[^A-Z]/g, "").split("");
    if (!chars.length) {
      message.textContent = "Please enter a name using letters A–Z.";
      return;
    }
    if (chars.length > 12) {
      message.textContent = "Version 1 supports up to 12 letters. Please enter a shorter name.";
      return;
    }
    currentName = raw.toUpperCase();
    currentLetters = chars;
    nameDisplay.textContent = currentName;
    spacedName.textContent = chars.join(" · ");
    stepCount.textContent = `${chars.length}/12`;
    drawBase(chars);
    drawConnections(chars);
    drawSequence(chars);
    downloadBtn.disabled = false;
    message.textContent = "Your constellation is ready.";
  }

  function reset() {
    nameInput.value = "";
    currentName = "";
    currentLetters = [];
    nameDisplay.textContent = "YOUR NAME";
    spacedName.textContent = "E N T E R  A  N A M E";
    stepCount.textContent = "0/12";
    connectionsGroup.replaceChildren();
    drawBase();
    drawSequence([]);
    downloadBtn.disabled = true;
    message.textContent = "";
  }

  function downloadSVG() {
    if (!currentLetters.length) return;
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", NS);
    clone.setAttribute("width", "900");
    clone.setAttribute("height", "900");
    const style = document.createElementNS(NS, "style");
    style.textContent = `
      .outer-ring{fill:none;stroke:rgba(184,164,103,.25);stroke-width:1.5}
      .inner-ring{fill:none;stroke:rgba(184,164,103,.12);stroke-width:1}
      .letter{fill:#a49c86;font:23px Georgia,serif;text-anchor:middle;dominant-baseline:middle}
      .letter.active{fill:#f7df83;font-weight:bold}
      .dot{fill:#827d69;opacity:.65}
      .connection{fill:none;stroke:#ffe987;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
      .connection-core{fill:none;stroke:#fff4b8;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}`;
    clone.insertBefore(style, clone.firstChild);
    clone.setAttribute("style", "background:#080807");
    const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `constellation-${currentName.toLowerCase().replace(/[^a-z]+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.getElementById("generateBtn").addEventListener("click", generate);
  nameInput.addEventListener("keydown", event => { if (event.key === "Enter") generate(); });
  document.getElementById("resetBtn").addEventListener("click", reset);
  downloadBtn.addEventListener("click", downloadSVG);

  drawBase();
  drawSequence([]);
})();
