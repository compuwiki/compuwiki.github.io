// AI as a Tree — interactive triptych. The drawings live in the HTML; this file holds
// the points, the bilingual text (EN/ES), and the behaviour (hover, tap, keyboard, theme).
;(() => {
  const ITEMS = [
    // ---- I · Origin ----
    {
      p: "L",
      x: 520,
      y: 1660,
      key: true,
      en: [
        "Seed",
        "architecture + learning rule",
        "A few hundred lines of code. Its numbers start out random: it knows nothing yet.",
      ],
      es: [
        "Semilla",
        "arquitectura + regla de aprendizaje",
        "Unos cientos de líneas de código. Sus números empiezan al azar: todavía no sabe nada.",
      ],
    },
    {
      p: "L",
      x: 695,
      y: 1660,
      en: [
        "Genetic code",
        "tokens",
        "Text is cut into pieces, the way a cell reads DNA in codons.",
      ],
      es: [
        "Código genético",
        "tokens",
        "El texto se trocea en piezas, como la célula lee el ADN en codones.",
      ],
    },
    {
      p: "L",
      x: 420,
      y: 1700,
      en: [
        "Soil",
        "hardware (GPUs)",
        "Like the size of the pot, it decides how big the tree can grow.",
      ],
      es: [
        "Sustrato",
        "hardware (GPUs)",
        "Como el tamaño de la maceta, decide cuánto puede crecer el árbol.",
      ],
    },
    {
      p: "L",
      x: 560,
      y: 300,
      key: true,
      en: ["Water", "data", "Trillions of words: books, websites, code, conversations."],
      es: ["Agua", "datos", "Billones de palabras: libros, webs, código, conversaciones."],
    },
    {
      p: "L",
      x: 566,
      y: 452,
      en: [
        "Minerals",
        "data quality and mix",
        "Neither distilled nor dirty water: the mix and the quality matter as much as the amount.",
      ],
      es: [
        "Minerales",
        "calidad y mezcla de datos",
        "Ni agua destilada ni sucia: la mezcla y la calidad importan tanto como la cantidad.",
      ],
    },
    {
      p: "L",
      x: 800,
      y: 300,
      en: [
        "Sun",
        "energy",
        "Energy is needed to grow (training) and again for every fruit (every answer).",
      ],
      es: [
        "Sol",
        "energía",
        "Hace falta energía para crecer (entrenar) y otra vez para cada fruto (cada respuesta).",
      ],
    },
    {
      p: "L",
      x: 340,
      y: 700,
      en: ["Greenhouse", "data center", "Controlled climate, cooling and guaranteed power."],
      es: [
        "Invernadero",
        "centro de datos",
        "Clima controlado, refrigeración y energía garantizada.",
      ],
    },
    {
      p: "L",
      x: 788,
      y: 1527,
      key: true,
      en: [
        "Watering",
        "pre-training",
        "Read text, guess the next word, correct a little. Trillions of times.",
      ],
      es: [
        "Riego",
        "preentrenamiento",
        "Leer texto, adivinar la siguiente palabra, corregirse un poco. Billones de veces.",
      ],
    },
    {
      p: "L",
      x: 444,
      y: 1380,
      en: [
        "Growth rate",
        "learning rate",
        "Slow at first, fast in the middle, slow at the end. Too much fertilizer burns the plant.",
      ],
      es: [
        "Ritmo",
        "tasa de aprendizaje",
        "Lento al principio, rápido después, lento al madurar. El exceso de abono quema la planta.",
      ],
    },
    {
      p: "L",
      x: 770,
      y: 1390,
      en: [
        "Rings",
        "model versions",
        "Each new training run is another season, another ring in the trunk.",
      ],
      es: [
        "Anillos",
        "versiones del modelo",
        "Cada entrenamiento nuevo es otra temporada, otro anillo en el tronco.",
      ],
    },
    {
      p: "L",
      x: 560,
      y: 790,
      en: [
        "Wild tree",
        "base model",
        "It can continue any text, but it can't yet hold a conversation or help.",
      ],
      es: [
        "Árbol salvaje",
        "modelo base",
        "Sabe continuar cualquier texto, pero aún no conversa ni ayuda.",
      ],
    },
    {
      p: "L",
      x: 540,
      y: 1200,
      key: true,
      en: [
        "Trellis",
        "fine-tuning and RL",
        "It ties and guides the branches toward good answers. Nothing is cut off.",
      ],
      es: [
        "Espaldera",
        "ajuste fino y refuerzo",
        "Ata y guía las ramas hacia buenas respuestas. No se corta nada.",
      ],
    },
    {
      p: "L",
      x: 770,
      y: 962,
      en: [
        "Tasters",
        "reward",
        "People, automatic tests or other AIs score the fruit. They can be fooled, like tomatoes bred for looks.",
      ],
      es: [
        "Catadores",
        "recompensa",
        "Personas, tests automáticos u otras IAs puntúan el fruto. Se les puede engañar, como a los tomates seleccionados por su aspecto.",
      ],
    },
    {
      p: "L",
      x: 420,
      y: 1018,
      en: [
        "Growing guide",
        "constitution",
        "Written principles that explain the reason behind each rule: character, not just rules.",
      ],
      es: [
        "Guía de cultivo",
        "constitución",
        "Principios escritos que explican el porqué de cada norma: carácter, no solo reglas.",
      ],
    },
    // ---- II · The living tree ----
    {
      p: "C",
      x: 820,
      y: 1601,
      key: true,
      en: ["Roots", "input tokens", "Your text comes in as pieces: “The”, “dog”, “eats”."],
      es: ["Raíces", "la entrada en tokens", "Tu texto entra troceado: «El», «perro», «come»."],
    },
    {
      p: "C",
      x: 895,
      y: 1210,
      key: true,
      en: ["Sap", "activations", "Lists of numbers flowing up the trunk: the signal."],
      es: ["Savia", "activaciones", "Listas de números que suben por el tronco: la señal."],
    },
    {
      p: "C",
      x: 864,
      y: 1040,
      key: true,
      en: [
        "Trunk floors",
        "layers",
        "The sap climbs floor by floor, dozens of times, and each floor adds a small correction.",
      ],
      es: [
        "Pisos del tronco",
        "capas",
        "La savia sube piso a piso, decenas de veces, y cada piso añade una pequeña corrección.",
      ],
    },
    {
      p: "C",
      x: 918,
      y: 874,
      key: true,
      en: [
        "Sap between channels",
        "attention",
        "Each word draws from the earlier words that matter to it: “it” looks back at “dog”.",
      ],
      es: [
        "Savia entre canales",
        "atención",
        "Cada palabra toma de las anteriores que le importan: «él» mira hacia «perro».",
      ],
    },
    {
      p: "C",
      x: 906,
      y: 1109,
      en: [
        "Factories",
        "feed-forward",
        "They transform the mix using learned proportions, like a cell's metabolism.",
      ],
      es: [
        "Fábricas",
        "feed-forward",
        "Transforman la mezcla con proporciones aprendidas, como el metabolismo de una célula.",
      ],
    },
    {
      p: "C",
      x: 760,
      y: 420,
      key: true,
      en: ["Canopy", "weights", "Hundreds of billions of numbers: everything it learned."],
      es: ["Copa", "pesos", "Cientos de miles de millones de números: todo lo aprendido."],
    },
    {
      p: "C",
      x: 1330,
      y: 628,
      key: true,
      en: [
        "Vine",
        "generation, token by token",
        "The answer grows node by node from its tip, each node resting on the ones before.",
      ],
      es: [
        "Enredadera",
        "generación palabra a palabra",
        "La respuesta crece nudo a nudo desde la punta, cada nudo apoyado en los anteriores.",
      ],
    },
    {
      p: "C",
      x: 1376,
      y: 536,
      en: [
        "Possible branches",
        "probabilities and sampling",
        "At every node several words are possible, each with its chance, and one is drawn.",
      ],
      es: [
        "Ramas posibles",
        "probabilidades y muestreo",
        "En cada nudo hay varias palabras posibles, cada una con su probabilidad, y se sortea una.",
      ],
    },
    {
      p: "C",
      x: 1352,
      y: 430,
      en: [
        "Today's weather",
        "context and temperature",
        "Instructions and the “temperature” setting change the fruit the same tree gives.",
      ],
      es: [
        "Clima del día",
        "contexto y temperatura",
        "Las instrucciones y la «temperatura» cambian el fruto que da el mismo árbol.",
      ],
    },
    {
      p: "C",
      x: 1200,
      y: 612,
      en: [
        "Dried stretch",
        "context window",
        "In a very long conversation the oldest part dries up and is lost.",
      ],
      es: [
        "Tramo seco",
        "ventana de contexto",
        "En una conversación muy larga, lo más antiguo se seca y se pierde.",
      ],
    },
    {
      p: "C",
      x: 560,
      y: 400,
      en: ["Bee", "you, the one asking", "No pollinator, no fruit. No question, no answer."],
      es: [
        "Abeja",
        "tú, quien pregunta",
        "Sin polinizador no hay fruto. Sin pregunta no hay respuesta.",
      ],
    },
    {
      p: "C",
      x: 676,
      y: 680,
      en: [
        "Wasp and chemical signal",
        "tool call",
        "A tree can't move: it releases a signal and someone else acts for it.",
      ],
      es: [
        "Avispa y señal química",
        "llamada a herramienta",
        "Un árbol no se mueve: suelta una señal y otro actúa por él.",
      ],
    },
    {
      p: "C",
      x: 520,
      y: 1690,
      key: true,
      en: [
        "Fungi",
        "the harness",
        "They extend the roots to files, the terminal and the web. Claude Code is one.",
      ],
      es: [
        "Hongos",
        "el arnés",
        "Extienden las raíces hacia archivos, terminal y web. Claude Code es uno.",
      ],
    },
    {
      p: "C",
      x: 1118,
      y: 1612,
      en: [
        "Bacteria",
        "web search and documents",
        "They bring nutrients the tree can't reach alone: fresh information.",
      ],
      es: [
        "Bacterias",
        "búsqueda web y documentos",
        "Traen nutrientes que el árbol no alcanza solo: información actual.",
      ],
    },
    {
      p: "C",
      x: 1032,
      y: 1100,
      en: ["Guardian ants", "safety filters", "They defend the tree against harmful use."],
      es: ["Hormigas guardianas", "filtros de seguridad", "Defienden al árbol de usos dañinos."],
    },
    {
      p: "C",
      x: 1220,
      y: 1372,
      en: [
        "Forager ants",
        "subagents",
        "They head out separately and come back with what they found.",
      ],
      es: [
        "Hormigas exploradoras",
        "subagentes",
        "Salen por separado y vuelven con lo que encontraron.",
      ],
    },
    {
      p: "C",
      x: 640,
      y: 1724,
      en: ["Earthworm", "data labelers", "Invisible work that makes the soil fertile."],
      es: ["Lombriz", "quien etiqueta datos", "Trabajo invisible que hace fértil el suelo."],
    },
    {
      p: "C",
      x: 1240,
      y: 318,
      en: [
        "Bird",
        "answers back online",
        "Fruit gets carried off and published, and becomes water for future trees.",
      ],
      es: [
        "Pájaro",
        "respuestas en internet",
        "El fruto se publica y acaba siendo agua para los árboles futuros.",
      ],
    },
    // ---- III · Consequences ----
    {
      p: "R",
      x: 270,
      y: 370,
      key: true,
      en: ["Clone orchard", "server farm", "Thousands of identical copies answering at once."],
      es: [
        "Huerto de clones",
        "granja de servidores",
        "Miles de copias idénticas respondiendo a la vez.",
      ],
    },
    {
      p: "R",
      x: 390,
      y: 490,
      en: [
        "Monoculture",
        "one model for everyone",
        "One pest can hit every tree at once, like Cavendish bananas.",
      ],
      es: [
        "Monocultivo",
        "un solo modelo para todos",
        "Una sola plaga afecta a todos a la vez, como al plátano Cavendish.",
      ],
    },
    {
      p: "R",
      x: 130,
      y: 690,
      en: [
        "Cutting",
        "open weights",
        "You take the grown tree home and plant it on your own server.",
      ],
      es: [
        "Esqueje",
        "pesos abiertos",
        "Te llevas el árbol crecido y lo plantas en tu propio servidor.",
      ],
    },
    {
      p: "R",
      x: 356,
      y: 666,
      en: ["Graft", "fine-tuning (LoRA)", "A new branch on a trunk that stays the same."],
      es: ["Injerto", "ajuste fino (LoRA)", "Una rama nueva sobre un tronco que no cambia."],
    },
    {
      p: "R",
      x: 484,
      y: 734,
      en: ["Small pot", "quantization", "Squeezing the tree to fit in less memory."],
      es: ["Maceta pequeña", "cuantización", "Comprimir el árbol para que quepa en menos memoria."],
    },
    {
      p: "R",
      x: 140,
      y: 960,
      key: true,
      en: [
        "Seedless fruit",
        "closed models",
        "You can eat it but not plant it: Claude, GPT, Gemini.",
      ],
      es: [
        "Fruto sin semilla",
        "modelos cerrados",
        "Lo comes, pero no lo puedes plantar: Claude, GPT, Gemini.",
      ],
    },
    {
      p: "R",
      x: 322,
      y: 962,
      en: ["Open notebook", "open source", "Tree, water and recipe in the open: OLMo, Pythia."],
      es: ["Cuaderno abierto", "código abierto", "Árbol, agua y receta a la vista: OLMo, Pythia."],
    },
    {
      p: "R",
      x: 160,
      y: 1170,
      key: true,
      en: [
        "Botanist's lens",
        "interpretability",
        "Looking inside to understand why it decides what it decides.",
      ],
      es: [
        "Lupa del botánico",
        "interpretabilidad",
        "Mirar dentro para entender por qué decide lo que decide.",
      ],
    },
    {
      p: "R",
      x: 450,
      y: 1152,
      en: ["Surgery", "weight editing", "Touching a few branches to remove one specific fault."],
      es: ["Cirugía", "edición de pesos", "Tocar unas pocas ramas para quitar un fallo concreto."],
    },
    {
      p: "R",
      x: 300,
      y: 1262,
      en: [
        "Forest that rains",
        "self-generated data",
        "Works when there is an objective judge, like self-play in chess. Without one, the soil wears out.",
      ],
      es: [
        "Bosque que llueve",
        "datos propios",
        "Funciona con un juez objetivo, como jugar contra sí mismo al ajedrez. Sin él, el suelo se agota.",
      ],
    },
    {
      p: "R",
      x: 126,
      y: 1486,
      en: ["Pest", "prompt injection", "Malicious instructions hidden in pages or files."],
      es: [
        "Plaga",
        "inyección de prompts",
        "Instrucciones maliciosas escondidas en páginas o archivos.",
      ],
    },
    {
      p: "R",
      x: 480,
      y: 1462,
      en: [
        "Mistletoe",
        "unauthorized copying",
        "It steals sap: training on another model's answers without permission.",
      ],
      es: [
        "Muérdago",
        "copia sin permiso",
        "Roba savia: entrenar con las respuestas de otro modelo sin permiso.",
      ],
    },
    {
      p: "R",
      x: 540,
      y: 1600,
      en: ["Gone feral", "autonomous AI", "A crop that stops depending on the gardener."],
      es: ["Asilvestrado", "IA autónoma", "Un cultivo que deja de depender del jardinero."],
    },
    {
      p: "R",
      x: 236,
      y: 1600,
      key: true,
      en: [
        "Invasive species",
        "loss of control",
        "Something useful that escapes the gardener, like kudzu.",
      ],
      es: [
        "Especie invasora",
        "pérdida de control",
        "Algo útil que se escapa del jardinero, como el kudzu.",
      ],
    },
    {
      p: "R",
      x: 480,
      y: 1784,
      en: [
        "Recycled water",
        "model collapse",
        "Training only on AI-written text slowly drains the diversity.",
      ],
      es: [
        "Agua reciclada",
        "colapso del modelo",
        "Entrenar solo con texto de IAs agota poco a poco la diversidad.",
      ],
    },
  ]
  ITEMS.forEach((it, i) => (it.id = "i" + i))

  const T = {
    en: {
      title: "AI as a tree",
      sub: "A language model is not built piece by piece: it is grown. Hover or tap any point to see what it stands for.",
      keyOnly: "Main parts only",
      hint: "Hover or tap a point, or pick a name from the lists.",
      p1: "I · Origin",
      n1: "nobody designs the branches: they grow",
      p2: "II · The living tree",
      n2: "a tree can't move: it acts through others",
      p3: "III · Consequences",
      n3: "when the garden shows its shadows",
      tk: ["The", "dog", "eats"],
      foot: "Main parts are marked with a ring. Drawings: CompuWiki, based on the essay “AI as a Tree”.",
    },
    es: {
      title: "La IA como un árbol",
      sub: "Un modelo de lenguaje no se construye pieza a pieza: se cultiva. Pasa el ratón o toca cualquier punto para ver qué representa.",
      keyOnly: "Solo lo principal",
      hint: "Pasa el ratón o toca un punto, o elige un nombre de las listas.",
      p1: "I · Origen",
      n1: "nadie diseña las ramas: crecen",
      p2: "II · El árbol vivo",
      n2: "un árbol no se mueve: actúa a través de otros",
      p3: "III · Consecuencias",
      n3: "cuando el jardín enseña sus sombras",
      tk: ["El", "perro", "come"],
      foot: "Las partes principales llevan un anillo. Dibujos: CompuWiki, basados en el ensayo «AI as a Tree».",
    },
  }

  const $ = (s) => document.querySelector(s)
  const NS = "http://www.w3.org/2000/svg"
  let lang = "en"
  try {
    const s = JSON.parse(localStorage.getItem("aitree-ui-1") || "null")
    if (s && (s.lang === "en" || s.lang === "es")) lang = s.lang
    else if ((navigator.language || "").toLowerCase().startsWith("es")) lang = "es"
  } catch (e) {}
  let sel = null
  let pinned = false

  // Build points on the drawings and the name lists under them.
  for (const it of ITEMS) {
    const svg = $(`#svg-${it.p}`)
    const g = document.createElementNS(NS, "g")
    g.setAttribute("class", "pt" + (it.key ? " key" : ""))
    g.dataset.id = it.id
    g.innerHTML = `<circle class="hit" cx="${it.x}" cy="${it.y}" r="34"/><circle class="halo" cx="${it.x}" cy="${it.y}" r="24"/><circle class="dot" cx="${it.x}" cy="${it.y}" r="10"/>`
    svg.querySelector(".pts").appendChild(g)
    it.g = g
    const li = document.createElement("li")
    if (it.key) li.className = "key"
    const b = document.createElement("button")
    b.type = "button"
    b.dataset.id = it.id
    b.innerHTML = `<span class="w"></span><span class="t"></span>`
    li.appendChild(b)
    $(`#list-${it.p}`).appendChild(li)
    it.b = b
  }
  const byId = Object.fromEntries(ITEMS.map((it) => [it.id, it]))

  const show = (id) => {
    sel = id
    document.body.classList.toggle("has-sel", !!id)
    for (const it of ITEMS) {
      const on = it.id === id
      it.g.classList.toggle("on", on)
      it.b.classList.toggle("on", on)
      it.b.setAttribute("aria-pressed", String(on && pinned))
    }
    const d = $("#detail")
    if (!id) {
      d.querySelector(".dw").textContent = ""
      d.querySelector(".dt").textContent = ""
      d.querySelector(".dd").textContent = T[lang].hint
      d.classList.remove("filled")
      return
    }
    const [w, t, desc] = byId[id][lang]
    d.querySelector(".dw").textContent = w
    d.querySelector(".dt").textContent = t
    d.querySelector(".dd").textContent = desc
    d.classList.add("filled")
  }

  const enter = (id) => {
    if (!pinned) show(id)
  }
  const leave = () => {
    if (!pinned) show(null)
  }
  const tap = (id) => {
    if (pinned && sel === id) {
      pinned = false
      show(null)
    } else {
      pinned = true
      show(id)
    }
  }

  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest("[data-id]")
    if (el && e.pointerType === "mouse") enter(el.dataset.id)
  })
  document.addEventListener("pointerout", (e) => {
    const el = e.target.closest("[data-id]")
    if (el && e.pointerType === "mouse" && !el.contains(e.relatedTarget)) leave()
  })
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-id]")
    if (el) tap(el.dataset.id)
    else if (pinned && !e.target.closest("button")) {
      pinned = false
      show(null)
    }
  })
  document.addEventListener("focusin", (e) => {
    const el = e.target.closest("button[data-id]")
    if (el && !pinned) show(el.dataset.id)
  })
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      pinned = false
      show(null)
    }
  })

  const keyBtn = $("#keyBtn")
  keyBtn.onclick = () => {
    const on = !document.body.classList.contains("keyonly")
    document.body.classList.toggle("keyonly", on)
    keyBtn.setAttribute("aria-pressed", String(on))
  }

  const refresh = () => {
    const t = T[lang]
    document.documentElement.lang = lang
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t[el.dataset.i18n]))
    t.tk.forEach((w, i) => ($(`#tk${i + 1}`).textContent = w))
    for (const it of ITEMS) {
      it.b.querySelector(".w").textContent = it[lang][0]
      it.b.querySelector(".t").textContent = it[lang][1]
    }
    $("#lang-en").setAttribute("aria-pressed", String(lang === "en"))
    $("#lang-es").setAttribute("aria-pressed", String(lang === "es"))
    show(sel)
    try {
      localStorage.setItem("aitree-ui-1", JSON.stringify({ lang }))
    } catch (e) {}
  }
  $("#lang-en").onclick = () => {
    lang = "en"
    refresh()
  }
  $("#lang-es").onclick = () => {
    lang = "es"
    refresh()
  }

  // Follow the wiki's theme: Quartz stores it in localStorage "theme" and sets
  // saved-theme on <html>; when embedded, read the parent page's attribute too.
  const applyTheme = (v) => {
    if (v === "light" || v === "dark") document.documentElement.dataset.theme = v
  }
  try {
    applyTheme(localStorage.getItem("theme"))
  } catch (e) {}
  addEventListener("storage", (e) => {
    if (e.key === "theme") applyTheme(e.newValue)
  })
  try {
    const root = window.parent !== window ? window.parent.document.documentElement : null
    if (root) {
      applyTheme(root.getAttribute("saved-theme"))
      new MutationObserver(() => applyTheme(root.getAttribute("saved-theme"))).observe(root, {
        attributes: true,
        attributeFilter: ["saved-theme"],
      })
    }
  } catch (e) {}

  refresh()
})()
