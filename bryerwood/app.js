(function () {
  "use strict";

  const { nodes, createInitialState, applyChoice } = window.BryerwoodStory;
  const storageKey = "bryerwood-case-247";
  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const startButton = document.getElementById("start-button");
  const continueButton = document.getElementById("continue-button");
  const chapterLabel = document.getElementById("chapter-label");
  const sceneTitle = document.getElementById("scene-title");
  const sceneText = document.getElementById("scene-text");
  const choices = document.getElementById("choices");
  const cluesList = document.getElementById("clues-list");
  const historyList = document.getElementById("history-list");
  const trustValue = document.getElementById("trust-value");
  const evidenceValue = document.getElementById("evidence-value");
  const resolveValue = document.getElementById("resolve-value");
  const trustBar = document.getElementById("trust-bar");
  const evidenceBar = document.getElementById("evidence-bar");
  const resolveBar = document.getElementById("resolve-bar");
  let state = null;

  function readSave() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        return null;
      }
      const saved = JSON.parse(raw);
      if (!saved || !nodes[saved.nodeId] || !Array.isArray(saved.clues) || !Array.isArray(saved.history)) {
        return null;
      }
      return saved;
    } catch (error) {
      return null;
    }
  }

  function writeSave() {
    if (!state) {
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      return;
    }
  }

  function clearSave() {
    try {
      window.localStorage.removeItem(storageKey);
    } catch (error) {
      return;
    }
  }

  function makeParagraph(text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }

  function setBar(bar, valueElement, value) {
    const safeValue = Math.max(0, Number(value) || 0);
    valueElement.textContent = String(safeValue);
    bar.style.width = Math.min(100, (safeValue / 6) * 100) + "%";
  }

  function renderList(list, items, emptyText) {
    list.replaceChildren();
    if (items.length === 0) {
      const item = document.createElement("li");
      item.className = "empty";
      item.textContent = emptyText;
      list.append(item);
      return;
    }
    items.forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      list.append(item);
    });
  }

  function addChoiceButton(label, handler, secondary) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = secondary ? "choice secondary" : "choice";
    button.textContent = label;
    button.addEventListener("click", handler);
    choices.append(button);
  }

  function render() {
    const node = nodes[state.nodeId];
    if (!node) {
      clearSave();
      showStart();
      return;
    }
    chapterLabel.textContent = node.chapter;
    sceneTitle.textContent = node.title;
    sceneText.replaceChildren(...node.text.map(makeParagraph));
    setBar(trustBar, trustValue, state.trust);
    setBar(evidenceBar, evidenceValue, state.evidence);
    setBar(resolveBar, resolveValue, state.resolve);
    renderList(cluesList, state.clues, "Пока ничего не добавлено");
    renderList(
      historyList,
      state.history.slice(-8).map((entry) => entry.scene + " — " + entry.choice),
      "Решения появятся здесь"
    );
    choices.replaceChildren();
    if (node.ending) {
      addChoiceButton("Пройти заново", () => {
        clearSave();
        state = createInitialState();
        writeSave();
        render();
      }, true);
    } else {
      node.choices.forEach((choice) => {
        addChoiceButton(choice.label, () => {
          state = applyChoice(state, choice.id);
          render();
        });
      });
    }
    writeSave();
    gameScreen.hidden = false;
    startScreen.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showStart() {
    const saved = readSave();
    continueButton.hidden = !saved;
    if (saved) {
      continueButton.textContent = nodes[saved.nodeId].ending ? "Посмотреть финал" : "Продолжить дело";
    }
    gameScreen.hidden = true;
    startScreen.hidden = false;
  }

  startButton.addEventListener("click", () => {
    state = createInitialState();
    writeSave();
    render();
  });

  continueButton.addEventListener("click", () => {
    const saved = readSave();
    if (!saved) {
      showStart();
      return;
    }
    state = saved;
    render();
  });

  showStart();
})();
