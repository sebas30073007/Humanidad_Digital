# 🚦 Semáforo de confianza en la IA

Página web **estática** para una dinámica de clase. Cada participante entra desde
su celular (link o QR), responde 10 preguntas tipo semáforo y al final obtiene un
**análisis individual** sobre cuánto confiaría en la inteligencia artificial para
tomar decisiones personales.

> ⚠️ **Sin servidor, sin base de datos, sin recolección de datos.**
> Todo funciona con HTML, CSS y JavaScript. Las respuestas se guardan solo en el
> navegador del participante mediante `localStorage`.

---

## 1. Descripción del proyecto

- Cuestionario interactivo individual (estilo Kahoot, pero local).
- Cada respuesta usa colores de semáforo:
  - 🟢 **Sí confiaría** → 2 puntos
  - 🟡 **Solo con supervisión** → 1 punto
  - 🔴 **No confiaría** → 0 puntos
- Al terminar, el participante recibe:
  - Nivel individual de confianza en la IA.
  - Score numérico (sobre 20) y porcentaje.
  - Interpretación breve.
  - Conteo de respuestas y gráfico de barras.
  - Análisis por categoría.
  - Desglose pregunta por pregunta.
  - Reflexión final sobre autonomía, dependencia y criterio humano.
- Botones para **descargar**, **copiar resumen**, **imprimir** y **reiniciar**.

### Estructura

```
.
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── questions.js   ← preguntas (editable)
│   ├── results.js     ← cálculo del resultado e interpretaciones
│   └── app.js         ← flujo, interacción y localStorage
└── assets/
    └── favicon.svg
```

---

## 2. Cómo abrir localmente

No necesita instalación. Tienes dos opciones:

**Opción A — abrir el archivo directamente**
Haz doble clic en `index.html` (o ábrelo desde el navegador).

**Opción B — servidor local (recomendado)**
Desde la carpeta del proyecto:

```bash
# Con Python 3
python -m http.server 8000
```

Luego abre <http://localhost:8000> en tu navegador.

---

## 3. Cómo subir a GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `ia-semaforo`).
2. Sube todos los archivos al repositorio:

   ```bash
   git init
   git add .
   git commit -m "Semáforo de confianza en la IA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/ia-semaforo.git
   git push -u origin main
   ```

3. En GitHub ve a **Settings → Pages**.
4. En **Source** elige la rama `main` y la carpeta `/ (root)`.
5. Guarda. En 1–2 minutos tu página estará disponible en:

   ```
   https://TU_USUARIO.github.io/ia-semaforo/
   ```

---

## 4. Cómo compartir el link o QR con la clase

- Comparte directamente la URL de GitHub Pages.
- Para generar un **código QR**, pega esa URL en cualquier generador de QR
  gratuito (por ejemplo buscando "generador QR" en línea) y muestra el código en
  pantalla. Cada estudiante lo escanea con la cámara de su celular y entra a la
  dinámica.

---

## 5. Cómo editar las preguntas

Abre `js/questions.js`. Cada pregunta es un objeto dentro del arreglo `questions`:

```js
{
  id: 1,
  title: "Título corto",
  question: "Pregunta principal",
  scenario: "Descripción del escenario.",
  reflection: "Pregunta de reflexión.",
  category: "Categoría"
}
```

- Puedes **agregar, quitar o modificar** preguntas libremente.
- El score máximo y los porcentajes se recalculan solos según el número de
  preguntas (máximo = número de preguntas × 2).
- Si cambias mucho las categorías, el análisis por categoría se adapta solo.

> Tras editar, vuelve a subir el archivo a GitHub para que se actualice la página.

---

## 6. Cómo funciona el cálculo del resultado

Definido en `js/results.js`:

- `totalScore` = suma de los puntos de todas las respuestas.
- `maxScore` = número de preguntas × 2 (20 con 10 preguntas).
- `averageScore` = `totalScore` / número de preguntas.
- `percentage` = `totalScore` / `maxScore` × 100.

**Niveles:**

| Puntaje | Nivel |
|---------|-------|
| 0 – 7   | Baja confianza en la IA |
| 8 – 14  | Confianza moderada en la IA |
| 15 – 20 | Alta confianza en la IA |

**Análisis por categoría:** se promedian las respuestas de cada categoría (0–2):

- Promedio ≥ 1.5 → *alta apertura a la IA*
- Promedio ≥ 0.75 → *apertura moderada a la IA*
- Promedio < 0.75 → *postura restrictiva*

---

## 7. Cómo reiniciar respuestas

- En la pantalla final, el botón **🔁 Reiniciar dinámica** borra los datos
  guardados y vuelve al inicio.
- Como las respuestas viven en `localStorage`, también puedes borrarlas limpiando
  los datos del sitio en el navegador.
- Si el participante recarga la página antes de terminar, puede **continuar donde
  se quedó** gracias al guardado automático.

---

## Nota de privacidad

🔒 **Todas las respuestas se guardan únicamente en el navegador del participante.**

No se usa servidor, ni base de datos, ni se recopilan respuestas grupales. El
nombre o apodo es opcional y solo se usa localmente para personalizar el
resultado en ese mismo dispositivo.
