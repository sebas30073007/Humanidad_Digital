// app.js
// Controla el flujo de pantallas, la interacción del quiz y la persistencia
// en localStorage. Depende de `questions` (questions.js) y de las funciones
// de results.js (computeResults, buildSummaryText, answerLabel).

(function () {
  "use strict";

  const STORAGE_KEY = "ia-semaforo-v1";

  // ----- Estado -----
  let state = {
    name: "",
    answers: new Array(questions.length).fill(null),
    current: 0,
    finished: false
  };

  // ----- Referencias DOM -----
  const screens = {
    welcome: document.getElementById("screen-welcome"),
    quiz: document.getElementById("screen-quiz"),
    results: document.getElementById("screen-results"),
    reflection: document.getElementById("screen-reflection")
  };

  const el = {
    username: document.getElementById("username"),
    btnStart: document.getElementById("btn-start"),
    btnResume: document.getElementById("btn-resume"),

    progressText: document.getElementById("progress-text"),
    categoryTag: document.getElementById("category-tag"),
    progressFill: document.getElementById("progress-fill"),
    progressBar: document.querySelector(".progress-bar"),
    qTitle: document.getElementById("q-title"),
    qQuestion: document.getElementById("q-question"),
    qScenario: document.getElementById("q-scenario"),
    qReflection: document.getElementById("q-reflection"),
    options: document.getElementById("options"),
    optionButtons: Array.from(document.querySelectorAll("#options .option")),
    btnBack: document.getElementById("btn-back"),
    btnNext: document.getElementById("btn-next"),

    greeting: document.getElementById("result-greeting"),
    levelBox: document.getElementById("result-level-box"),
    level: document.getElementById("result-level"),
    score: document.getElementById("result-score"),
    percentage: document.getElementById("result-percentage"),
    confidenceFill: document.getElementById("confidence-fill"),
    interpTitle: document.getElementById("interp-title"),
    interpText: document.getElementById("interp-text"),
    countGreen: document.getElementById("count-green"),
    countYellow: document.getElementById("count-yellow"),
    countRed: document.getElementById("count-red"),
    chart: document.getElementById("chart"),
    categories: document.getElementById("categories"),
    breakdown: document.getElementById("breakdown"),
    btnToReflection: document.getElementById("btn-to-reflection"),

    btnDownload: document.getElementById("btn-download"),
    btnCopy: document.getElementById("btn-copy"),
    btnPrint: document.getElementById("btn-print"),
    btnRestart: document.getElementById("btn-restart"),
    copyFeedback: document.getElementById("copy-feedback")
  };

  // ----- Persistencia -----
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage puede fallar en modo privado; la app sigue funcionando en memoria.
      console.warn("No se pudo guardar en localStorage:", e);
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.answers)) return false;
      // Normaliza por si cambió el número de preguntas.
      const answers = new Array(questions.length).fill(null);
      parsed.answers.slice(0, questions.length).forEach((v, i) => {
        answers[i] = v;
      });
      state = {
        name: parsed.name || "",
        answers,
        current: Math.min(parsed.current || 0, questions.length - 1),
        finished: !!parsed.finished
      };
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* noop */
    }
  }

  // ----- Navegación de pantallas -----
  function showScreen(name) {
    Object.values(screens).forEach((s) => {
      s.hidden = true;
      s.classList.remove("active");
    });
    screens[name].hidden = false;
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ----- Quiz -----
  function renderQuestion() {
    const i = state.current;
    const q = questions[i];

    el.qTitle.textContent = `Pregunta ${i + 1} · ${q.title}`;
    el.qQuestion.textContent = q.question;
    el.qScenario.textContent = q.scenario;
    el.qReflection.textContent = q.reflection;
    el.categoryTag.textContent = q.category;
    el.progressText.textContent = `Pregunta ${i + 1} de ${questions.length}`;

    const pct = Math.round(((i + 1) / questions.length) * 100);
    el.progressFill.style.width = pct + "%";
    el.progressBar.setAttribute("aria-valuenow", String(pct));

    // Marca la opción previamente elegida (si existe).
    const chosen = state.answers[i];
    el.optionButtons.forEach((btn) => {
      const val = Number(btn.dataset.value);
      const isSel = chosen !== null && val === chosen;
      btn.classList.toggle("selected", isSel);
      btn.setAttribute("aria-checked", isSel ? "true" : "false");
    });

    // Botón anterior solo desde la 2ª pregunta.
    el.btnBack.disabled = i === 0;

    // Texto del botón siguiente según sea la última pregunta.
    const isLast = i === questions.length - 1;
    el.btnNext.textContent = isLast ? "Ver mi resultado" : "Siguiente →";
    el.btnNext.disabled = chosen === null;
  }

  function selectOption(value) {
    state.answers[state.current] = value;
    save();
    renderQuestion();
  }

  function nextQuestion() {
    if (state.answers[state.current] === null) return;
    if (state.current < questions.length - 1) {
      state.current += 1;
      save();
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function prevQuestion() {
    if (state.current > 0) {
      state.current -= 1;
      save();
      renderQuestion();
    }
  }

  function finishQuiz() {
    state.finished = true;
    save();
    renderResults();
    showScreen("results");
  }

  // ----- Resultados -----
  function renderResults() {
    const r = computeResults(state.answers, questions);

    el.greeting.textContent = state.name
      ? `Tu resultado, ${state.name}`
      : "Tu resultado";

    el.level.textContent = r.level.name;
    el.score.textContent = `${r.totalScore}/${r.maxScore} puntos`;
    el.percentage.textContent = `${r.percentage}%`;

    el.confidenceFill.style.width = r.percentage + "%";
    el.confidenceFill.style.background = r.level.color;

    el.interpTitle.textContent = r.level.interpTitle;
    el.interpText.textContent = r.level.interpText;

    el.countGreen.textContent = r.counts.green;
    el.countYellow.textContent = r.counts.yellow;
    el.countRed.textContent = r.counts.red;

    renderChart(r.counts);
    renderCategories(r.categories);
    renderBreakdown(r.breakdown);
  }

  function renderChart(counts) {
    const max = Math.max(counts.green, counts.yellow, counts.red, 1);
    const cols = [
      { key: "green", name: "🟢 Sí", value: counts.green },
      { key: "yellow", name: "🟡 Superv.", value: counts.yellow },
      { key: "red", name: "🔴 No", value: counts.red }
    ];
    el.chart.innerHTML = "";
    cols.forEach((c) => {
      const col = document.createElement("div");
      col.className = "chart-col";
      const heightPct = Math.round((c.value / max) * 100);
      col.innerHTML =
        `<span class="chart-value">${c.value}</span>` +
        `<div class="chart-bar chart-bar--${c.key}" style="height:${heightPct}%"></div>` +
        `<span class="chart-name">${c.name}</span>`;
      el.chart.appendChild(col);
    });
  }

  function renderCategories(categories) {
    el.categories.innerHTML = "";
    categories.forEach((c) => {
      const row = document.createElement("div");
      row.className = "category-row";
      row.innerHTML =
        `<div class="category-top">` +
        `<span class="category-name">${c.name}</span>` +
        `<span class="category-verdict ${c.verdict.cls}">${c.verdict.label}</span>` +
        `</div>` +
        `<div class="category-track">` +
        `<div class="category-track-fill" style="width:${c.percent}%;background:${verdictColor(
          c.verdict.cls
        )}"></div>` +
        `</div>`;
      el.categories.appendChild(row);
    });
  }

  function verdictColor(cls) {
    if (cls === "verdict-alta") return "#2ECC71";
    if (cls === "verdict-media") return "#F1C40F";
    return "#E74C3C";
  }

  function renderBreakdown(breakdown) {
    el.breakdown.innerHTML = "";
    breakdown.forEach((b, i) => {
      const a = b.answer;
      const card = document.createElement("div");
      card.className = `breakdown-card breakdown-card--${a.cls}`;
      card.innerHTML =
        `<span class="breakdown-dot" aria-hidden="true">${a.dot}</span>` +
        `<span class="breakdown-info">` +
        `<span class="breakdown-title">${i + 1}. ${b.title}</span>` +
        `<span class="breakdown-answer">${b.question} — <strong>${a.text}</strong></span>` +
        `</span>`;
      el.breakdown.appendChild(card);
    });
  }

  // ----- Exportar / compartir -----
  function downloadResult() {
    const r = computeResults(state.answers, questions);
    const data = {
      titulo: "Semáforo de confianza en la IA",
      nombre: state.name || null,
      fecha: new Date().toISOString(),
      score: `${r.totalScore}/${r.maxScore}`,
      porcentaje: `${r.percentage}%`,
      nivel: r.level.name,
      interpretacion: r.level.interpTitle,
      respuestas: questions.map((q, i) => ({
        pregunta: q.question,
        categoria: q.category,
        respuesta: answerLabel(state.answers[i]).text,
        puntos: state.answers[i]
      })),
      analisis_por_categoria: r.categories.map((c) => ({
        categoria: c.name,
        promedio: Number(c.average.toFixed(2)),
        veredicto: c.verdict.label
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = (state.name || "resultado").replace(/[^\w\-]+/g, "_");
    link.href = url;
    link.download = `semaforo-ia-${safeName}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    flash("Archivo descargado ✅");
  }

  function copySummary() {
    const r = computeResults(state.answers, questions);
    const text = buildSummaryText(state.name, r);

    const done = () => flash("Resumen copiado al portapapeles ✅");
    const fail = () => fallbackCopy(text);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fail);
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      flash("Resumen copiado al portapapeles ✅");
    } catch (e) {
      flash("Copia manual: " + text);
    }
    document.body.removeChild(ta);
  }

  function flash(msg) {
    el.copyFeedback.textContent = msg;
    clearTimeout(flash._t);
    flash._t = setTimeout(() => {
      el.copyFeedback.textContent = "";
    }, 3500);
  }

  // ----- Reinicio -----
  function restart() {
    if (!confirm("¿Seguro que quieres borrar tus respuestas y reiniciar la dinámica?")) {
      return;
    }
    clearStorage();
    state = {
      name: "",
      answers: new Array(questions.length).fill(null),
      current: 0,
      finished: false
    };
    el.username.value = "";
    el.btnResume.hidden = true;
    showScreen("welcome");
  }

  // ----- Inicio -----
  function startQuiz() {
    state.name = el.username.value.trim();
    save();
    renderQuestion();
    showScreen("quiz");
  }

  function resumeSession() {
    if (state.finished) {
      renderResults();
      showScreen("results");
    } else {
      renderQuestion();
      showScreen("quiz");
    }
  }

  // ----- Eventos -----
  function bindEvents() {
    el.btnStart.addEventListener("click", startQuiz);
    el.btnResume.addEventListener("click", resumeSession);

    el.optionButtons.forEach((btn) => {
      btn.setAttribute("role", "radio");
      btn.addEventListener("click", () =>
        selectOption(Number(btn.dataset.value))
      );
    });

    el.btnNext.addEventListener("click", nextQuestion);
    el.btnBack.addEventListener("click", prevQuestion);
    el.btnToReflection.addEventListener("click", () => showScreen("reflection"));

    el.btnDownload.addEventListener("click", downloadResult);
    el.btnCopy.addEventListener("click", copySummary);
    el.btnPrint.addEventListener("click", () => window.print());
    el.btnRestart.addEventListener("click", restart);

    // Enter en el campo nombre = comenzar.
    el.username.addEventListener("keydown", (e) => {
      if (e.key === "Enter") startQuiz();
    });
  }

  // ----- Arranque -----
  function init() {
    bindEvents();
    const hasSaved = load();
    if (hasSaved) {
      el.username.value = state.name;
      const answeredAny = state.answers.some((a) => a !== null);
      if (state.finished || answeredAny) {
        el.btnResume.hidden = false;
      }
    }
    showScreen("welcome");
  }

  init();
})();
