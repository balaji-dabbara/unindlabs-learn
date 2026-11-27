function decodePayload(value) {
  try {
    return JSON.parse(decodeURIComponent(value));
  } catch {
    return null;
  }
}

function mountQuiz(node) {
  const payload = decodePayload(node.dataset.quiz || "");
  if (!payload) return;

  const optionsHtml = (payload.options || [])
    .map(
      (opt, idx) =>
        `<label><input type=\"radio\" name=\"quiz-${Date.now()}\" value=\"${idx}\"> ${opt}</label>`
    )
    .join("<br>");

  node.innerHTML = `
    <section class="lms-interactive-card">
      <h4>${payload.question}</h4>
      <div>${optionsHtml}</div>
      <button type="button">Check answer</button>
      <p class="result" aria-live="polite"></p>
    </section>
  `;

  const button = node.querySelector("button");
  const result = node.querySelector(".result");
  button?.addEventListener("click", () => {
    const selected = node.querySelector("input[type='radio']:checked");
    if (!selected) {
      result.textContent = "Choose one answer before continuing.";
      return;
    }
    const isCorrect = Number(selected.value) === Number(payload.answerIndex);
    result.textContent = isCorrect
      ? `Correct. ${payload.explanation || ""}`
      : `Not quite. ${payload.explanation || "Try again."}`;
  });
}

function mountReflection(node) {
  const payload = decodePayload(node.dataset.reflection || "");
  if (!payload) return;

  node.innerHTML = `
    <section class="lms-interactive-card">
      <h4>Reflection</h4>
      <p>${payload.prompt}</p>
      <textarea rows="5" style="width:100%" placeholder="Write your response"></textarea>
      <p>${payload.guidance || ""}</p>
    </section>
  `;
}

function mountChecklist(node) {
  const payload = decodePayload(node.dataset.progress || "");
  if (!payload) return;

  const key = `lms-progress-${payload.storageKey}`;
  const stored = JSON.parse(localStorage.getItem(key) || "[]");
  const items = payload.items || [];

  const list = items
    .map((item, idx) => {
      const checked = stored.includes(idx) ? "checked" : "";
      return `<label><input type="checkbox" data-index="${idx}" ${checked}> ${item}</label>`;
    })
    .join("<br>");

  node.innerHTML = `<section class="lms-interactive-card"><h4>Progress checklist</h4>${list}</section>`;

  node.querySelectorAll("input[type='checkbox']").forEach((el) => {
    el.addEventListener("change", () => {
      const selected = Array.from(node.querySelectorAll("input[type='checkbox']:checked")).map((x) =>
        Number(x.dataset.index)
      );
      localStorage.setItem(key, JSON.stringify(selected));
    });
  });
}

function mountPlayground(node) {
  const payload = decodePayload(node.dataset.playground || "");
  if (!payload) return;

  node.innerHTML = `
    <section class="lms-interactive-card">
      <h4>Code playground (${payload.language})</h4>
      <p>${payload.task || ""}</p>
      <pre><code>${(payload.starter || "").replace(/</g, "&lt;")}</code></pre>
      <p>This placeholder can later integrate Monaco, StackBlitz, or a sandbox runtime.</p>
    </section>
  `;
}

function mountResourceCards(node) {
  const payload = decodePayload(node.dataset.resources || "");
  if (!payload) return;

  const cards = (payload.resources || [])
    .map(
      (resource) =>
        `<article class="lms-resource-item"><h4><a href="${resource.url}" target="_blank" rel="noreferrer">${resource.title}</a></h4><p>${resource.provider}</p><p>${resource.why}</p></article>`
    )
    .join("");

  node.innerHTML = `<section class="lms-interactive-card"><h4>Resources</h4><div class="lms-resource-grid">${cards}</div></section>`;
}

function mountAll() {
  document.querySelectorAll(".lms-quiz-block").forEach(mountQuiz);
  document.querySelectorAll(".lms-reflection-prompt").forEach(mountReflection);
  document.querySelectorAll(".lms-progress-checklist").forEach(mountChecklist);
  document.querySelectorAll(".lms-code-placeholder").forEach(mountPlayground);
  document.querySelectorAll(".lms-resource-cards").forEach(mountResourceCards);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountAll);
} else {
  mountAll();
}
