// Preguntas de la dinámica "Semáforo de confianza en la IA".
// Para editar la dinámica solo necesitas modificar este arreglo.
// Cada respuesta tipo semáforo vale: Verde = 2, Amarillo = 1, Rojo = 0.
const questions = [
  {
    id: 1,
    title: "Alimentación total",
    question: "¿Dejarías que una IA controle completamente tu alimentación diaria?",
    scenario: "La IA tiene acceso a tus datos de salud, sueño, actividad física y análisis médicos. Diseña tu dieta perfecta para mejorar tu salud, pero no toma en cuenta tus gustos, antojos, presupuesto ni momentos sociales. Solo evita alergias o riesgos médicos.",
    reflection: "¿La salud justifica perder libertad de elección?",
    category: "Salud y cuerpo"
  },
  {
    id: 2,
    title: "Alimentación parcial",
    question: "¿Aceptarías que una IA limite alimentos que considera dañinos para ti?",
    scenario: "La IA no decide todo tu menú, pero puede bloquear o restringir ciertos alimentos si detecta que afectan tu salud, energía o rendimiento.",
    reflection: "¿Dónde termina la recomendación y empieza el control?",
    category: "Salud y cuerpo"
  },
  {
    id: 3,
    title: "Sueño y productividad",
    question: "¿Permitirías que una IA controle tu horario para hacerte más productivo?",
    scenario: "La IA decide a qué hora debes dormir, despertar, estudiar, descansar y hacer ejercicio. También puede bloquear aplicaciones si detecta que afectan tu rendimiento.",
    reflection: "¿Preferirías libertad aunque seas menos productivo?",
    category: "Productividad"
  },
  {
    id: 4,
    title: "Redes sociales",
    question: "¿Aceptarías que una IA bloquee contenido que afecta tu atención o autoestima?",
    scenario: "La IA analiza tus hábitos digitales y bloquea TikTok, Instagram o ciertos contenidos cuando detecta que reducen tu concentración, aumentan ansiedad o afectan tu autoestima.",
    reflection: "¿La IA debería protegerte de tus propios hábitos?",
    category: "Vida digital"
  },
  {
    id: 5,
    title: "Dinero personal",
    question: "¿Dejarías que una IA limite tus compras impulsivas?",
    scenario: "La IA administra tu presupuesto, detecta patrones de gasto y puede impedir compras que considera innecesarias o dañinas para tus metas financieras.",
    reflection: "¿La estabilidad económica vale perder espontaneidad?",
    category: "Finanzas personales"
  },
  {
    id: 6,
    title: "Relaciones personales",
    question: "¿Confiarías en una IA para decirte qué responder en una discusión personal?",
    scenario: "La IA analiza tus mensajes y te recomienda qué decirle a tu pareja, familia o amigos para evitar conflictos o mejorar la comunicación.",
    reflection: "¿Una respuesta correcta sigue siendo auténtica si la escribió una IA?",
    category: "Relaciones"
  },
  {
    id: 7,
    title: "Salud mental",
    question: "¿Permitirías que una IA intervenga si detecta tristeza, ansiedad o estrés?",
    scenario: "La IA analiza tus mensajes, búsquedas, sueño y actividad. Si detecta señales de riesgo emocional, modifica tus notificaciones, agenda o recomienda hablar con alguien.",
    reflection: "¿Cuidado personalizado o vigilancia emocional?",
    category: "Bienestar emocional"
  },
  {
    id: 8,
    title: "Carrera profesional",
    question: "¿Dejarías que una IA te diga qué carrera, empleo o proyecto deberías elegir?",
    scenario: "La IA analiza tus habilidades, calificaciones, personalidad, mercado laboral y oportunidades futuras para recomendarte el camino profesional más conveniente.",
    reflection: "¿Lo óptimo para tu futuro siempre coincide con lo que te apasiona?",
    category: "Futuro profesional"
  },
  {
    id: 9,
    title: "Ejercicio físico",
    question: "¿Aceptarías que una IA controle tu rutina de ejercicio?",
    scenario: "La IA ajusta tus entrenamientos diarios según sueño, fatiga, ritmo cardiaco, alimentación y objetivos físicos. Puede cancelar o intensificar rutinas según tus datos.",
    reflection: "¿Control inteligente o pérdida de decisión sobre tu cuerpo?",
    category: "Salud y cuerpo"
  },
  {
    id: 10,
    title: "Privacidad total",
    question: "¿Le darías a una IA acceso a tus datos personales si promete mejorar tu vida?",
    scenario: "Para darte mejores recomendaciones, la IA necesita leer tus mensajes, ubicación, compras, sueño, actividad física, historial académico y comportamiento digital.",
    reflection: "¿Cuánta privacidad entregarías a cambio de una vida más optimizada?",
    category: "Privacidad"
  }
];
