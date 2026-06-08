// results.js
// Lógica pura de cálculo del resultado. No toca el DOM ni localStorage:
// recibe las respuestas y las preguntas, devuelve un objeto con todo
// lo necesario para pintar la pantalla de resultados.
//
// Cálculo:
//   Verde = 2 · Amarillo = 1 · Rojo = 0
//   totalScore   = suma de respuestas
//   maxScore     = preguntas * 2  (20 con 10 preguntas)
//   averageScore = totalScore / número de preguntas
//   percentage   = totalScore / maxScore * 100
//
// Niveles:
//   0–7   → Baja confianza en la IA
//   8–14  → Confianza moderada en la IA
//   15–20 → Alta confianza en la IA

const LEVELS = {
  low: {
    name: "Baja confianza en la IA",
    interpTitle: "Priorizas la autonomía humana",
    interpText:
      "Tus respuestas muestran que prefieres mantener el control sobre tus decisiones personales. Probablemente ves la IA como una herramienta útil, pero no como una autoridad para decidir por ti. Para ti, la libertad, la privacidad y el criterio humano pesan más que la optimización automática.",
    color: "#E74C3C"
  },
  moderate: {
    name: "Confianza moderada en la IA",
    interpTitle: "Aceptas la IA como apoyo, pero con límites",
    interpText:
      "Tus respuestas muestran una postura equilibrada. Estás dispuesto a usar IA para recibir recomendaciones, mejorar hábitos o tomar mejores decisiones, pero prefieres que exista supervisión humana. Para ti, la IA puede orientar, pero no reemplazar completamente la decisión personal.",
    color: "#F1C40F"
  },
  high: {
    name: "Alta confianza en la IA",
    interpTitle: "Tienes alta disposición a delegar en la IA",
    interpText:
      "Tus respuestas muestran que estarías dispuesto a dejar que la IA influya fuertemente en distintas áreas de tu vida. Probablemente valoras la eficiencia, la salud, la productividad y la toma de decisiones basada en datos. El reto está en cuidar que la optimización no sustituya tu autonomía personal.",
    color: "#2ECC71"
  }
};

function getLevel(totalScore) {
  if (totalScore <= 7) return LEVELS.low;
  if (totalScore <= 14) return LEVELS.moderate;
  return LEVELS.high;
}

// Veredicto de apertura por promedio de categoría (0–2).
function categoryVerdict(avg) {
  if (avg >= 1.5) return { label: "alta apertura a la IA", cls: "verdict-alta" };
  if (avg >= 0.75) return { label: "apertura moderada a la IA", cls: "verdict-media" };
  return { label: "postura restrictiva", cls: "verdict-baja" };
}

// Etiqueta legible para un valor de respuesta.
function answerLabel(value) {
  if (value === 2) return { text: "Sí confiaría", dot: "🟢", cls: "green" };
  if (value === 1) return { text: "Solo con supervisión", dot: "🟡", cls: "yellow" };
  return { text: "No confiaría", dot: "🔴", cls: "red" };
}

// answers: arreglo paralelo a questions, cada elemento es 0/1/2 (o null si falta).
function computeResults(answers, questionList) {
  const answered = answers.filter((a) => a !== null && a !== undefined);
  const totalScore = answered.reduce((sum, v) => sum + v, 0);
  const maxScore = questionList.length * 2;
  const averageScore = answered.length ? totalScore / answered.length : 0;
  const percentage = maxScore ? Math.round((totalScore / maxScore) * 100) : 0;

  const counts = { green: 0, yellow: 0, red: 0 };
  answers.forEach((v) => {
    if (v === 2) counts.green++;
    else if (v === 1) counts.yellow++;
    else if (v === 0) counts.red++;
  });

  // Agrupación por categoría.
  const catMap = {};
  questionList.forEach((q, i) => {
    const v = answers[i];
    if (v === null || v === undefined) return;
    if (!catMap[q.category]) catMap[q.category] = { sum: 0, n: 0 };
    catMap[q.category].sum += v;
    catMap[q.category].n += 1;
  });

  const categories = Object.keys(catMap).map((name) => {
    const { sum, n } = catMap[name];
    const avg = n ? sum / n : 0;
    return {
      name,
      average: avg,
      percent: Math.round((avg / 2) * 100),
      verdict: categoryVerdict(avg)
    };
  });

  // Desglose por pregunta.
  const breakdown = questionList.map((q, i) => ({
    title: q.title,
    question: q.question,
    category: q.category,
    value: answers[i],
    answer: answerLabel(answers[i])
  }));

  return {
    totalScore,
    maxScore,
    averageScore,
    percentage,
    counts,
    level: getLevel(totalScore),
    categories,
    breakdown
  };
}

// Texto plano para "Copiar resumen".
function buildSummaryText(name, results) {
  const sorted = [...results.categories].sort((a, b) => b.average - a.average);
  const top = sorted.slice(0, 2).map((c) => c.name.toLowerCase());
  const bottom = sorted
    .slice(-2)
    .reverse()
    .map((c) => c.name.toLowerCase());

  const who = name ? `${name}, mi` : "Mi";
  return (
    `${who} resultado en el Semáforo de confianza en la IA fue: ` +
    `${results.level.name}, con ${results.totalScore}/${results.maxScore} puntos. ` +
    `Mi mayor apertura fue en ${top.join(" y ")}, ` +
    `y mi mayor límite apareció en ${bottom.join(" y ")}.`
  );
}
