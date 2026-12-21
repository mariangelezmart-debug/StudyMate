if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

const CLAVE_IDIOMA_STORAGE = "studymate_idioma";
const ORDEN_IDIOMAS_RAPIDO = ["es-ES", "en-US", "pt-BR", "fr-FR", "de-DE"];
let idiomaActual = localStorage.getItem(CLAVE_IDIOMA_STORAGE) || "es-ES";
const DIAS_BASE = ["lunes", "martes", "miercoles", "jueves", "viernes"];

const BASE_ES = {
  navHorario: "Horario",
  navMaterias: "Materias",
  navApuntador: "Apuntador Voz",
  navChat: "Chat Texto",
  navTemas: "Arte y Temas",
  lblIdiomasSelect: "Idiomas",
  btnMenuLabel: "Menú",
  robotCardTitulo: "Asistente listo",
  tituloHorario: "Horario de Clases",
  descHorario: "Escribe directo en la cuadrícula, añade horas, rellena fin de semana o sube una foto de tu horario.",
  phHora: "Nueva hora (ej. 08:10 - 08:55)",
  btnAnadirHora: "+ Añadir hora",
  btnFotoHorario: "Tomar / subir foto del horario",
  btnPasarMaterias: "Pasar materias a mi lista",
  findeTitulo: "+ Rellenar otros dos días (fin de semana)",
  findeSub: "Toca aquí para elegir si quieres solo Sábado o ambos (Sábado y Domingo)",
  findePregunta: "¿Qué día quieres rellenar? Elige si deseas agregar solo Sábado o ambos (Sábado y Domingo):",
  btnSoloSabado: "Solo Sábado",
  btnAmbosFinde: "Ambos (Sábado y Domingo)",
  btnCancelar: "Cancelar",
  colHora: "Horas",
  dias: {
    lunes: "Lunes",
    martes: "Martes",
    miercoles: "Miércoles",
    jueves: "Jueves",
    viernes: "Viernes",
    sabado: "Sábado",
    domingo: "Domingo"
  },
  phNuevaMateria: "Nueva materia (ej. Inglés)",
  btnAgregar: "+ Agregar",
  btnRepartirPlan: "Repartir plan en 6 cuadros",
  lblPlan: "Plan de evaluación / lo que hará el profesor en el lapso o año (opcional):",
  phPlan: "Ej. 1. Verbo to be, 2. Presente simple, 3. Quiz, 4. Exposición...",
  tareaLabel: "Tarea",
  btnVolverMaterias: "← Volver a Materias",
  preguntaQueResolver: "¿Cuál es tu pregunta o qué debemos resolver en esta tarea?",
  lblConsigna: "Contenido, tema o pregunta de la tarea:",
  phConsigna: "Ej. todo lo relacionado al verbo to be o resuelve 2x + 4 = 10...",
  btnResolverIA: "Resolver tarea",
  btnRetomarPDF: "Retomar desde PDF",
  tituloResolucion: "Solución y explicación buscada por la IA:",
  btnSiPDF: "Sí, haz el PDF resumen y guárdalo",
  btnSoloResolucion: "Solo guardar resolución",
  lblResumenPDF: "Resumen guardado para ti y para retomar luego con la IA:",
  tituloVideos: "Videos de apoyo (opcional):",
  btnDescargarBloqueado: "Descargar PDF Resumen",
  btnDescargarListo: "Descargar PDF Resumen",
  tituloApuntador: "Modo Apuntador y Consulta por Voz",
  phGuion: "Pega aquí tu guion (ej. exposición de fotosíntesis o argumentos de debate)...",
  btnIniciarVoz: "Iniciar sesión (5 min)",
  btnDetenerVoz: "Detener",
  estadoEspera: "Estado: En espera",
  planesTitulo: "Ya gastaste tus 10 sesiones gratis de 5 minutos",
  planesSub: "Tras las 10 gratis solo queda 1 sesión (5 min) por día, o paga por Binance Pay / Pago Móvil para activar un plan:",
  plan1Mes: "1 Mes",
  plan3Meses: "3 Meses",
  btnPagar1: "Elegir 1 mes ($2.00)",
  btnPagar3: "Elegir 3 meses ($5.00)",
  tituloChat: "Chat de Estudio",
  btnNuevoChat: "Nuevo chat",
  msgBienvenidaChat: "Escribe una pregunta concreta de estudio (por ejemplo: verbo to be, fotosíntesis, cobertura de la tierra, fracciones).",
  phChat: "Escribe tu mensaje...",
  btnEnviar: "Enviar",
  estadoPensando: "Pensando...",
  tituloArtePanel: "Arte, Colores y Acompañante",
  artePackActivo: "Colores y personajes listos para alternar cuando quieras.",
  artePackLibre: "Los temas base en blanco y negro son libres.",
  personajeRobot: "Robot",
  personajeNino: "Niño",
  personajeNina: "Niña",
  tituloTemas: "Arte, Colores y Acompañante",
  descTemas: "Temas base en blanco y negro libres. El pack de 5 colores y personajes extra se desbloquea por $1.00 solo si decides activarlo.",
  subTemasGratis: "Temas Gratis (Blanco y Negro)",
  btnTemaNegro: "Negro (Oscuro)",
  btnTemaBlanco: "Blanco (Claro)",
  subPackColores: "Colores Extra y Personajes (Pack $1.00)",
  descPackColores: "Activa el pack de 5 colores y personajes extra (Niño / Niña) por $1.00 cuando quieras.",
  btnPack5Colores: "5 colores por $1.00",
  btnDesbloquearColores: "Activar Pack por $1.00",
  subRobot: "Modo App Instalada en Teléfono",
  btnSimularTel: "Probar vista como instalada en teléfono",
  robotBienTitulo: "¡Vas muy bien!",
  robotMalTitulo: "Ojo, vas un poco mal aquí",
  robotInicial: "¡Listo para estudiar! Completa una tarea o ensaya tu exposición.",
  bannerGratis: (rest, max) => `Gratis: ${rest} de ${max} sesiones de 5 min disponibles (luego 1 por día).`,
  bannerDiaria: (rest) => `Modo diario post-gratis: ${rest} de 1 sesión de 5 min disponible hoy.`,
  bannerPlan: (plan) => `Plan activo: ${plan} — Sesiones de voz de 5 min habilitadas.`
};

const TRADUCCIONES = {
  "es-ES": BASE_ES,
  "en-US": {
    ...BASE_ES,
    navHorario: "Schedule",
    navMaterias: "Subjects",
    navApuntador: "Voice Cue",
    navChat: "Text Chat",
    navTemas: "Art & Themes",
    lblIdiomasSelect: "Languages",
    btnMenuLabel: "Menu",
    robotCardTitulo: "Assistant ready",
    tituloHorario: "Class Schedule",
    descHorario: "Type directly in the grid, add hours, fill weekend days, or upload a photo of your schedule.",
    phHora: "New time (e.g. 08:10 - 08:55)",
    btnAnadirHora: "+ Add time",
    btnFotoHorario: "Take / upload schedule photo",
    btnPasarMaterias: "Send subjects to my list",
    findeTitulo: "+ Fill the other two days (weekend)",
    findeSub: "Tap here to choose only Saturday or both (Saturday and Sunday)",
    findePregunta: "Which day do you want to fill? Choose only Saturday or both (Saturday and Sunday):",
    btnSoloSabado: "Saturday only",
    btnAmbosFinde: "Both (Saturday & Sunday)",
    btnCancelar: "Cancel",
    colHora: "Hours",
    dias: { lunes: "Monday", martes: "Tuesday", miercoles: "Wednesday", jueves: "Thursday", viernes: "Friday", sabado: "Saturday", domingo: "Sunday" },
    phNuevaMateria: "New subject (e.g. English)",
    btnAgregar: "+ Add",
    btnRepartirPlan: "Split plan into 6 boxes",
    lblPlan: "Grading plan / what the teacher will cover this term or year (optional):",
    phPlan: "E.g. 1. Verb to be, 2. Simple present, 3. Quiz, 4. Presentation...",
    tareaLabel: "Task",
    btnVolverMaterias: "← Back to Subjects",
    preguntaQueResolver: "What is your question or what should we solve in this task?",
    lblConsigna: "Task content, topic, or question:",
    phConsigna: "E.g. verb to be or solve 2x + 4 = 10...",
    btnResolverIA: "Solve task",
    btnRetomarPDF: "Resume from PDF",
    tituloResolucion: "Solution and explanation found by AI:",
    btnSiPDF: "Yes, make summary PDF and save it",
    btnSoloResolucion: "Only save solution",
    lblResumenPDF: "Saved summary for you and to resume later with AI:",
    tituloVideos: "Helper videos (optional):",
    btnDescargarBloqueado: "Download Summary PDF",
    btnDescargarListo: "Download Summary PDF",
    tituloApuntador: "Voice Cue & Q&A Mode",
    phGuion: "Paste your script here (e.g. photosynthesis presentation or debate arguments)...",
    btnIniciarVoz: "Start session (5 min)",
    btnDetenerVoz: "Stop",
    estadoEspera: "Status: Waiting",
    planesTitulo: "You used your 10 free 5-minute sessions",
    planesSub: "After the 10 free sessions only 1 session (5 min) per day remains, or pay via Binance Pay / Pago Móvil:",
    plan1Mes: "1 Month",
    plan3Meses: "3 Months",
    btnPagar1: "Choose 1 month ($2.00)",
    btnPagar3: "Choose 3 months ($5.00)",
    tituloChat: "Study Chat",
    btnNuevoChat: "New chat",
    msgBienvenidaChat: "Ask a clear study question (for example: verb to be, photosynthesis, land cover evolution, fractions).",
    phChat: "Type your message...",
    btnEnviar: "Send",
    estadoPensando: "Thinking...",
    tituloArtePanel: "Art, Colors & Companion",
    artePackActivo: "Colors and characters ready to switch whenever you want.",
    artePackLibre: "Base black-and-white themes are free.",
    personajeRobot: "Robot",
    personajeNino: "Boy",
    personajeNina: "Girl",
    tituloTemas: "Art, Colors & Companion",
    descTemas: "Base black-and-white themes are free. The 5-color pack and extra characters unlock for $1.00 only if you activate them.",
    subTemasGratis: "Free Themes (Black & White)",
    btnTemaNegro: "Black (Dark)",
    btnTemaBlanco: "White (Light)",
    subPackColores: "Extra Colors & Characters ($1.00 Pack)",
    descPackColores: "Activate the 5-color pack and extra characters (Boy / Girl) for $1.00 whenever you want.",
    btnPack5Colores: "5 colors for $1.00",
    btnDesbloquearColores: "Activate Pack for $1.00",
    subRobot: "Phone Installed App Mode",
    btnSimularTel: "Test phone-installed view",
    robotBienTitulo: "Great job!",
    robotMalTitulo: "Careful, you're a bit stuck here",
    robotInicial: "Ready to study! Finish a task or rehearse your speech.",
    bannerGratis: (rest, max) => `Free: ${rest} of ${max} 5-min sessions left (then 1/day).`,
    bannerDiaria: (rest) => `Daily post-free mode: ${rest} of 1 5-min session left today.`,
    bannerPlan: (plan) => `Active plan: ${plan} — 5-min voice sessions enabled.`
  },
  "de-DE": {
    ...BASE_ES,
    navHorario: "Stundenplan",
    navMaterias: "Fächer",
    navApuntador: "Sprach-Teleprompter",
    navChat: "Text-Chat",
    navTemas: "Kunst & Designs",
    lblIdiomasSelect: "Sprachen",
    btnMenuLabel: "Menü",
    robotCardTitulo: "Assistent bereit",
    tituloHorario: "Stundenplan",
    descHorario: "Schreibe direkt ins Raster, füge Zeiten hinzu, aktiviere das Wochenende oder lade ein Foto deines Stundenplans hoch.",
    phHora: "Neue Zeit (z. B. 08:10 - 08:55)",
    btnAnadirHora: "+ Zeit hinzufügen",
    btnFotoHorario: "Stundenplan-Foto laden",
    btnPasarMaterias: "Fächer übernehmen",
    findeTitulo: "+ Die anderen zwei Tage ausfüllen (Wochenende)",
    findeSub: "Nur Samstag oder beide (Samstag und Sonntag) wählen",
    findePregunta: "Welchen Tag möchtest du ausfüllen? Wähle nur Samstag oder beide (Samstag und Sonntag):",
    btnSoloSabado: "Nur Samstag",
    btnAmbosFinde: "Beide (Samstag & Sonntag)",
    btnCancelar: "Abbrechen",
    colHora: "Zeiten",
    dias: { lunes: "Montag", martes: "Dienstag", miercoles: "Mittwoch", jueves: "Donnerstag", viernes: "Freitag", sabado: "Samstag", domingo: "Sonntag" },
    phNuevaMateria: "Neues Fach (z. B. Englisch)",
    btnAgregar: "+ Hinzufügen",
    btnRepartirPlan: "Plan auf 6 Felder verteilen",
    lblPlan: "Bewertungsplan / Themen des Lehrers in diesem Zeitraum (optional):",
    phPlan: "Z. B. 1. Verb to be, 2. Simple Present, 3. Test, 4. Vortrag...",
    tareaLabel: "Aufgabe",
    btnVolverMaterias: "← Zurück zu Fächern",
    preguntaQueResolver: "Was ist deine Frage oder was sollen wir in dieser Aufgabe lösen?",
    lblConsigna: "Aufgabeninhalt, Thema oder Frage:",
    phConsigna: "Z. B. Verb to be oder löse 2x + 4 = 10...",
    btnResolverIA: "Aufgabe lösen",
    btnRetomarPDF: "Aus PDF fortsetzen",
    tituloResolucion: "Lösung und Erklärung der KI:",
    btnSiPDF: "Ja, Zusammenfassungs-PDF erstellen & speichern",
    btnSoloResolucion: "Nur Lösung speichern",
    lblResumenPDF: "Gespeicherte Zusammenfassung für dich und zum späteren Fortsetzen mit der KI:",
    tituloVideos: "Hilfreiche Videos (optional):",
    btnDescargarBloqueado: "Zusammenfassungs-PDF herunterladen",
    btnDescargarListo: "Zusammenfassungs-PDF herunterladen",
    tituloApuntador: "Sprach-Teleprompter & Fragen",
    phGuion: "Füge hier deinen Text ein (z. B. Vortrag über Fotosynthese oder Diskussionspunkte)...",
    btnIniciarVoz: "Sitzung starten (5 Min.)",
    btnDetenerVoz: "Stopp",
    estadoEspera: "Status: Bereit",
    planesTitulo: "Du hast deine 10 kostenlosen 5-Minuten-Sitzungen genutzt",
    planesSub: "Nach den 10 Gratis-Sitzungen bleibt nur 1 Sitzung (5 Min.) pro Tag oder ein Plan:",
    plan1Mes: "1 Monat",
    plan3Meses: "3 Monate",
    btnPagar1: "1 Monat wählen ($2.00)",
    btnPagar3: "3 Monate wählen ($5.00)",
    tituloChat: "Lern-Chat",
    btnNuevoChat: "Neuer Chat",
    msgBienvenidaChat: "Stelle eine Lernfrage (z. B. Verb to be, Fotosynthese, Bodenbedeckung, Brüche).",
    phChat: "Nachricht schreiben...",
    btnEnviar: "Senden",
    estadoPensando: "Denke nach...",
    tituloArtePanel: "Kunst, Farben & Begleiter",
    artePackActivo: "Farben und Figuren jederzeit wechselbar.",
    artePackLibre: "Basis-Designs in Schwarz-Weiß sind kostenlos.",
    personajeRobot: "Roboter",
    personajeNino: "Junge",
    personajeNina: "Mädchen",
    tituloTemas: "Kunst, Farben & Begleiter",
    descTemas: "Basis-Designs in Schwarz-Weiß sind kostenlos. Das 5-Farben-Paket und zusätzliche Figuren kosten $1.00 bei Aktivierung.",
    subTemasGratis: "Kostenlose Designs (Schwarz & Weiß)",
    btnTemaNegro: "Schwarz (Dunkel)",
    btnTemaBlanco: "Weiß (Hell)",
    subPackColores: "Zusatzfarben & Figuren ($1.00-Paket)",
    descPackColores: "Aktiviere das 5-Farben-Paket und zusätzliche Figuren (Junge / Mädchen) für $1.00.",
    btnPack5Colores: "5 Farben für $1,00",
    btnDesbloquearColores: "Paket für $1,00 aktivieren",
    subRobot: "Installierte Telefon-App-Ansicht",
    btnSimularTel: "Telefon-Ansicht testen",
    robotBienTitulo: "Sehr gut!",
    robotMalTitulo: "Vorsicht, hier hakt es etwas",
    robotInicial: "Bereit zum Lernen! Erledige eine Aufgabe oder übe deinen Vortrag.",
    bannerGratis: (rest, max) => `Kostenlos: ${rest} von ${max} Sitzungen à 5 Min. (danach 1/Tag).`,
    bannerDiaria: (rest) => `Tageslimit nach Gratis-Kontingent: ${rest} von 1 Sitzung (5 Min.) heute.`,
    bannerPlan: (plan) => `Aktiver Plan: ${plan} — 5-Min.-Sprachsitzungen aktiv.`
  },
  "zh-CN": {
    ...BASE_ES,
    navHorario: "课程表",
    navMaterias: "科目",
    navApuntador: "语音提词",
    navChat: "文字聊天",
    navTemas: "艺术与主题",
    lblIdiomasSelect: "语言",
    btnMenuLabel: "菜单",
    robotCardTitulo: "助手已就绪",
    tituloHorario: "课程表",
    descHorario: "直接在表格中输入、添加时间、填充周末或上传课程表照片。",
    phHora: "新时间（如 08:10 - 08:55）",
    btnAnadirHora: "+ 添加时间",
    btnFotoHorario: "拍摄 / 上传课程表照片",
    btnPasarMaterias: "将科目加入列表",
    findeTitulo: "+ 填充另外两天（周末）",
    findeSub: "点击选择仅周六或两天（周六和周日）",
    findePregunta: "你想填充哪一天？选择仅周六或两天（周六和周日）：",
    btnSoloSabado: "仅周六",
    btnAmbosFinde: "两天（周六和周日）",
    btnCancelar: "取消",
    colHora: "时间",
    dias: { lunes: "周一", martes: "周二", miercoles: "周三", jueves: "周四", viernes: "周五", sabado: "周六", domingo: "周日" },
    phNuevaMateria: "新科目（如 英语）",
    btnAgregar: "+ 添加",
    btnRepartirPlan: "将计划分成6个方框",
    lblPlan: "考核计划 / 老师本学期安排（可选）：",
    phPlan: "例如 1. Be动词，2. 一般现在时，3. 测验，4. 演讲...",
    tareaLabel: "任务",
    btnVolverMaterias: "← 返回科目",
    preguntaQueResolver: "你的问题是什么，或者这项任务需要解决什么？",
    lblConsigna: "任务内容、主题或问题：",
    phConsigna: "例如 be动词 或解方程 2x + 4 = 10...",
    btnResolverIA: "解答任务",
    btnRetomarPDF: "从 PDF 继续",
    tituloResolucion: "AI 解答与说明：",
    btnSiPDF: "是的，生成摘要 PDF 并保存",
    btnSoloResolucion: "仅保存解答",
    lblResumenPDF: "已保存的摘要，方便稍后用 AI 继续：",
    tituloVideos: "参考视频（可选）：",
    btnDescargarBloqueado: "下载摘要 PDF",
    btnDescargarListo: "下载摘要 PDF",
    tituloApuntador: "语音提词与问答模式",
    phGuion: "在此粘贴讲稿（如光合作用演讲或辩论要点）...",
    btnIniciarVoz: "开始会话（5分钟）",
    btnDetenerVoz: "停止",
    estadoEspera: "状态：等待中",
    planesTitulo: "你已用完 10 次免费的 5 分钟会话",
    planesSub: "10 次免费后每天仅限 1 次（5 分钟），或选择套餐：",
    plan1Mes: "1 个月",
    plan3Meses: "3 个月",
    btnPagar1: "选择 1 个月 ($2.00)",
    btnPagar3: "选择 3 个月 ($5.00)",
    tituloChat: "学习聊天",
    btnNuevoChat: "新聊天",
    msgBienvenidaChat: "输入具体的学习问题（例如：be动词、光合作用、土地覆盖演变、分数）。",
    phChat: "输入你的消息...",
    btnEnviar: "发送",
    estadoPensando: "思考中...",
    tituloArtePanel: "艺术、颜色与伙伴",
    artePackActivo: "颜色和角色已解锁，可随时切换。",
    artePackLibre: "黑白基础主题免费。",
    personajeRobot: "机器人",
    personajeNino: "男孩",
    personajeNina: "女孩",
    tituloTemas: "艺术、颜色与伙伴",
    descTemas: "黑白基础主题免费。5色主题包和额外角色仅在激活时收费 $1.00。",
    subTemasGratis: "免费主题（黑白）",
    btnTemaNegro: "黑色（深色）",
    btnTemaBlanco: "白色（浅色）",
    subPackColores: "额外颜色与角色（$1.00 套餐）",
    descPackColores: "随时花费 $1.00 激活 5 色主题包和额外角色（男孩 / 女孩）。",
    btnPack5Colores: "5 种颜色 $1.00",
    btnDesbloquearColores: "花费 $1.00 激活套餐",
    subRobot: "手机已安装应用模式",
    btnSimularTel: "测试手机安装视图",
    robotBienTitulo: "做得很好！",
    robotMalTitulo: "注意，这里有点卡住了",
    robotInicial: "准备好学习了！完成任务或练习演讲。",
    bannerGratis: (rest, max) => `免费：还剩 ${rest} / ${max} 次 5 分钟会话（之后每天 1 次）。`,
    bannerDiaria: (rest) => `免费用尽后每日限额：今天还剩 ${rest} / 1 次 5 分钟会话。`,
    bannerPlan: (plan) => `当前套餐：${plan} — 5 分钟语音会话已启用。`
  },
  "pt-BR": {
    ...BASE_ES,
    navHorario: "Horário",
    navMaterias: "Matérias",
    navApuntador: "Apontador Voz",
    navChat: "Chat Texto",
    navTemas: "Arte e Temas",
    lblIdiomasSelect: "Idiomas",
    btnMenuLabel: "Menu",
    robotCardTitulo: "Assistente pronto",
    tituloHorario: "Horário de Aulas",
    descHorario: "Escreva direto na grade, adicione horas, libere o fim de semana ou envie uma foto do horário.",
    phHora: "Nova hora (ex. 08:10 - 08:55)",
    btnAnadirHora: "+ Adicionar hora",
    btnFotoHorario: "Tirar / enviar foto do horário",
    btnPasarMaterias: "Enviar matérias para a lista",
    findeTitulo: "+ Preencher os outros dois dias (fim de semana)",
    findeSub: "Toque para escolher só Sábado ou ambos (Sábado e Domingo)",
    findePregunta: "Qual dia você quer preencher? Escolha apenas Sábado ou ambos (Sábado e Domingo):",
    btnSoloSabado: "Apenas Sábado",
    btnAmbosFinde: "Ambos (Sábado e Domingo)",
    btnCancelar: "Cancelar",
    colHora: "Horas",
    dias: { lunes: "Segunda", martes: "Terça", miercoles: "Quarta", jueves: "Quinta", viernes: "Sexta", sabado: "Sábado", domingo: "Domingo" },
    phNuevaMateria: "Nova matéria (ex. Inglês)",
    btnAgregar: "+ Adicionar",
    btnRepartirPlan: "Dividir plano em 6 quadros",
    lblPlan: "Plano de avaliação / o que o professor fará no período (opcional):",
    phPlan: "Ex. 1. Verbo to be, 2. Presente simples, 3. Quiz, 4. Apresentação...",
    tareaLabel: "Tarefa",
    btnVolverMaterias: "← Voltar para Matérias",
    preguntaQueResolver: "Qual é a sua pergunta ou o que devemos resolver nesta tarefa?",
    lblConsigna: "Conteúdo, tema ou pergunta da tarefa:",
    phConsigna: "Ex. verbo to be ou resolva 2x + 4 = 10...",
    btnResolverIA: "Resolver tarefa",
    btnRetomarPDF: "Retomar do PDF",
    tituloResolucion: "Solução e explicação buscada pela IA:",
    btnSiPDF: "Sim, fazer PDF resumo e salvar",
    btnSoloResolucion: "Apenas salvar resolução",
    lblResumenPDF: "Resumo salvo para você e para retomar depois com a IA:",
    tituloVideos: "Vídeos de apoio (opcional):",
    btnDescargarBloqueado: "Baixar PDF Resumo",
    btnDescargarListo: "Baixar PDF Resumo",
    tituloApuntador: "Modo Apontador e Consulta por Voz",
    phGuion: "Cole seu roteiro aqui (ex. apresentação de fotossíntese ou argumentos)...",
    btnIniciarVoz: "Iniciar sessão (5 min)",
    btnDetenerVoz: "Parar",
    estadoEspera: "Status: Em espera",
    planesTitulo: "Você usou suas 10 sessões grátis de 5 minutos",
    planesSub: "Após as 10 grátis, resta apenas 1 sessão (5 min) por dia, ou escolha um plano:",
    plan1Mes: "1 Mês",
    plan3Meses: "3 Meses",
    btnPagar1: "Escolher 1 mês ($2.00)",
    btnPagar3: "Escolher 3 meses ($5.00)",
    tituloChat: "Chat de Estudo",
    btnNuevoChat: "Novo chat",
    msgBienvenidaChat: "Escreva uma dúvida de estudo (ex.: verbo to be, fotossíntese, cobertura da terra, frações).",
    phChat: "Escreva sua mensagem...",
    btnEnviar: "Enviar",
    estadoPensando: "Pensando...",
    tituloArtePanel: "Arte, Cores e Companheiro",
    artePackActivo: "Cores e personagens prontos para alternar quando quiser.",
    artePackLibre: "Temas base em preto e branco são livres.",
    personajeRobot: "Robô",
    personajeNino: "Menino",
    personajeNina: "Menina",
    tituloTemas: "Arte, Cores e Companheiro",
    descTemas: "Temas base em preto e branco livres. O pacote de 5 cores e personagens extras é liberado por $1.00 se você ativar.",
    subTemasGratis: "Temas Grátis (Preto e Branco)",
    btnTemaNegro: "Preto (Escuro)",
    btnTemaBlanco: "Branco (Claro)",
    subPackColores: "Cores Extras e Personagens (Pacote $1.00)",
    descPackColores: "Ative o pacote de 5 cores e personagens extras (Menino / Menina) por $1.00 quando quiser.",
    btnPack5Colores: "5 cores por $1.00",
    btnDesbloquearColores: "Ativar Pacote por $1.00",
    subRobot: "Modo App Instalado no Celular",
    btnSimularTel: "Testar visualização no celular",
    robotBienTitulo: "Muito bem!",
    robotMalTitulo: "Atenção, você travou um pouco aqui",
    robotInicial: "Pronto para estudar! Conclua uma tarefa ou ensaie sua apresentação.",
    bannerGratis: (rest, max) => `Grátis: ${rest} de ${max} sessões de 5 min (depois 1/dia).`,
    bannerDiaria: (rest) => `Limite diário pós-grátis: ${rest} de 1 sessão de 5 min hoje.`,
    bannerPlan: (plan) => `Plano ativo: ${plan} — Sessões de voz de 5 min ativas.`
  },
  "fr-FR": {
    ...BASE_ES,
    navHorario: "Emploi du temps",
    navMaterias: "Matières",
    navApuntador: "Prompteur Vocal",
    navChat: "Chat Texte",
    navTemas: "Art & Thèmes",
    lblIdiomasSelect: "Langues",
    btnMenuLabel: "Menu",
    robotCardTitulo: "Assistant prêt",
    tituloHorario: "Emploi du temps",
    descHorario: "Écrivez directement dans la grille, ajoutez des heures, débloquez le week-end ou chargez une photo de votre emploi du temps.",
    phHora: "Nouvel horaire (ex. 08:10 - 08:55)",
    btnAnadirHora: "+ Ajouter une heure",
    btnFotoHorario: "Prendre / charger photo de l'emploi du temps",
    btnPasarMaterias: "Envoyer les matières à ma liste",
    findeTitulo: "+ Remplir les deux autres jours (week-end)",
    findeSub: "Touchez pour choisir Samedi seul ou les deux (Samedi et Dimanche)",
    findePregunta: "Quel jour souhaitez-vous remplir ? Choisissez Samedi seul ou les deux (Samedi et Dimanche) :",
    btnSoloSabado: "Samedi uniquement",
    btnAmbosFinde: "Les deux (Samedi et Dimanche)",
    btnCancelar: "Annuler",
    colHora: "Heures",
    dias: { lunes: "Lundi", martes: "Mardi", miercoles: "Mercredi", jueves: "Jeudi", viernes: "Vendredi", sabado: "Samedi", domingo: "Dimanche" },
    phNuevaMateria: "Nouvelle matière (ex. Anglais)",
    btnAgregar: "+ Ajouter",
    btnRepartirPlan: "Répartir le plan sur 6 cases",
    lblPlan: "Plan d'évaluation / programme du professeur (optionnel) :",
    phPlan: "Ex. 1. Verbe to be, 2. Présent simple, 3. Quiz, 4. Exposé...",
    tareaLabel: "Tâche",
    btnVolverMaterias: "← Retour aux Matières",
    preguntaQueResolver: "Quelle est votre question ou que faut-il résoudre dans cette tâche ?",
    lblConsigna: "Contenu, sujet ou question de la tâche :",
    phConsigna: "Ex. verbe to be ou résoudre 2x + 4 = 10...",
    btnResolverIA: "Résoudre la tâche",
    btnRetomarPDF: "Reprendre depuis un PDF",
    tituloResolucion: "Solution et explication fournies par l'IA :",
    btnSiPDF: "Oui, créer le PDF résumé et l'enregistrer",
    btnSoloResolucion: "Enregistrer seulement la résolution",
    lblResumenPDF: "Résumé enregistré pour vous et pour reprendre plus tard avec l'IA :",
    tituloVideos: "Vidéos d'aide (optionnel) :",
    btnDescargarBloqueado: "Télécharger le PDF Résumé",
    btnDescargarListo: "Télécharger le PDF Résumé",
    tituloApuntador: "Mode Prompteur et Question Vocale",
    phGuion: "Collez votre texte ici (ex. exposé sur la photosynthèse ou arguments de débat)...",
    btnIniciarVoz: "Démarrer session (5 min)",
    btnDetenerVoz: "Arrêter",
    estadoEspera: "État : En attente",
    planesTitulo: "Vous avez utilisé vos 10 sessions gratuites de 5 minutes",
    planesSub: "Après les 10 gratuites, 1 seule session (5 min) par jour reste disponible, ou choisissez un forfait :",
    plan1Mes: "1 Mois",
    plan3Meses: "3 Mois",
    btnPagar1: "Choisir 1 mois ($2.00)",
    btnPagar3: "Choisir 3 mois ($5.00)",
    tituloChat: "Chat d'Étude",
    btnNuevoChat: "Nouveau chat",
    msgBienvenidaChat: "Écrivez une question d'étude précise (par exemple : verbe to be, photosynthèse, couverture terrestre, fractions).",
    phChat: "Écrivez votre message...",
    btnEnviar: "Envoyer",
    estadoPensando: "Réflexion...",
    tituloArtePanel: "Art, Couleurs et Compagnon",
    artePackActivo: "Couleurs et personnages prêts à être modifiés quand vous voulez.",
    artePackLibre: "Les thèmes noir et blanc de base sont gratuits.",
    personajeRobot: "Robot",
    personajeNino: "Garçon",
    personajeNina: "Fille",
    tituloTemas: "Art, Couleurs et Compagnon",
    descTemas: "Thèmes noir et blanc de base gratuits. Le pack 5 couleurs et personnages supplémentaires coûte $1.00 si vous l'activez.",
    subTemasGratis: "Thèmes Gratuits (Noir et Blanc)",
    btnTemaNegro: "Noir (Sombre)",
    btnTemaBlanco: "Blanc (Clair)",
    subPackColores: "Couleurs et Personnages Supplémentaires (Pack $1.00)",
    descPackColores: "Activez le pack 5 couleurs et personnages supplémentaires (Garçon / Fille) pour $1.00 quand vous voulez.",
    btnPack5Colores: "5 couleurs pour $1.00",
    btnDesbloquearColores: "Activer le Pack pour $1.00",
    subRobot: "Mode Application Installée sur Téléphone",
    btnSimularTel: "Tester l'affichage installé sur téléphone",
    robotBienTitulo: "Très bien !",
    robotMalTitulo: "Attention, ça bloque un peu ici",
    robotInicial: "Prêt à étudier ! Terminez une tâche ou répétez votre présentation.",
    bannerGratis: (rest, max) => `Gratuit : ${rest} sur ${max} sessions de 5 min (puis 1/jour).`,
    bannerDiaria: (rest) => `Limite quotidienne après gratuité : ${rest} sur 1 session (5 min) aujourd'hui.`,
    bannerPlan: (plan) => `Forfait actif : ${plan} — Sessions vocales de 5 min activées.`
  },
  "it-IT": {
    ...BASE_ES,
    navHorario: "Orario",
    navMaterias: "Materie",
    navApuntador: "Gobbo Vocale",
    navChat: "Chat Testo",
    navTemas: "Arte e Temi",
    lblIdiomasSelect: "Lingue",
    btnMenuLabel: "Menu",
    robotCardTitulo: "Assistente pronto",
    tituloHorario: "Orario delle Lezioni",
    descHorario: "Scrivi nella griglia, aggiungi ore, attiva il weekend o carica una foto del tuo orario.",
    phHora: "Nuova ora (es. 08:10 - 08:55)",
    btnAnadirHora: "+ Aggiungi ora",
    btnFotoHorario: "Scatta / carica foto orario",
    btnPasarMaterias: "Invia materie alla lista",
    findeTitulo: "+ Riempi gli altri due giorni (weekend)",
    findeSub: "Tocca per scegliere solo Sabato o entrambi (Sabato e Domenica)",
    findePregunta: "Quale giorno vuoi riempire? Scegli solo Sabato o entrambi (Sabato e Domenica):",
    btnSoloSabado: "Solo Sabato",
    btnAmbosFinde: "Entrambi (Sabato e Domenica)",
    btnCancelar: "Annulla",
    colHora: "Ore",
    dias: { lunes: "Lunedì", martes: "Martedì", miercoles: "Mercoledì", jueves: "Giovedì", viernes: "Venerdì", sabado: "Sabato", domingo: "Domenica" },
    phNuevaMateria: "Nuova materia (es. Inglese)",
    btnAgregar: "+ Aggiungi",
    btnRepartirPlan: "Dividi piano in 6 riquadri",
    lblPlan: "Piano di valutazione / programma del docente (opzionale):",
    phPlan: "Es. 1. Verbo to be, 2. Presente semplice, 3. Quiz, 4. Esposizione...",
    tareaLabel: "Compito",
    btnVolverMaterias: "← Torna alle Materie",
    preguntaQueResolver: "Qual è la tua domanda o cosa dobbiamo risolvere in questo compito?",
    lblConsigna: "Contenuto, tema o domanda del compito:",
    phConsigna: "Es. verbo to be o risolvi 2x + 4 = 10...",
    btnResolverIA: "Risolvi compito",
    btnRetomarPDF: "Riprendi da PDF",
    tituloResolucion: "Soluzione e spiegazione dell'IA:",
    btnSiPDF: "Sì, crea il PDF riassunto e salvalo",
    btnSoloResolucion: "Salva solo la risoluzione",
    lblResumenPDF: "Riassunto salvato per te e per riprendere dopo con l'IA:",
    tituloVideos: "Video di supporto (opzionali):",
    btnDescargarBloqueado: "Scarica PDF Riassunto",
    btnDescargarListo: "Scarica PDF Riassunto",
    tituloApuntador: "Modalità Gobbo e Domanda Vocale",
    phGuion: "Incolla qui il tuo copione (es. esposizione sulla fotosintesi o argomenti)...",
    btnIniciarVoz: "Avvia sessione (5 min)",
    btnDetenerVoz: "Ferma",
    estadoEspera: "Stato: In attesa",
    planesTitulo: "Hai usato le 10 sessioni gratuite da 5 minuti",
    planesSub: "Dopo le 10 gratuite resta solo 1 sessione (5 min) al giorno, oppure scegli un piano:",
    plan1Mes: "1 Mese",
    plan3Meses: "3 Mesi",
    btnPagar1: "Scegli 1 mese ($2.00)",
    btnPagar3: "Scegli 3 mesi ($5.00)",
    tituloChat: "Chat di Studio",
    btnNuevoChat: "Nuova chat",
    msgBienvenidaChat: "Scrivi una domanda di studio (es.: verbo to be, fotosintesi, copertura del suolo, frazioni).",
    phChat: "Scrivi il tuo messaggio...",
    btnEnviar: "Invia",
    estadoPensando: "Sto pensando...",
    tituloArtePanel: "Arte, Colori e Compagno",
    artePackActivo: "Colori e personaggi pronti per cambiare quando vuoi.",
    artePackLibre: "I temi base in bianco e nero sono gratuiti.",
    personajeRobot: "Robot",
    personajeNino: "Ragazzo",
    personajeNina: "Ragazza",
    tituloTemas: "Arte, Colori e Compagno",
    descTemas: "I temi base in bianco e nero sono gratuiti. Il pacchetto 5 colori e personaggi extra costa $1.00 se attivato.",
    subTemasGratis: "Temi Gratuiti (Bianco e Nero)",
    btnTemaNegro: "Nero (Scuro)",
    btnTemaBlanco: "Bianco (Chiaro)",
    subPackColores: "Colori Extra e Personaggi (Pacchetto $1.00)",
    descPackColores: "Attiva il pacchetto 5 colori e personaggi extra (Ragazzo / Ragazza) per $1.00.",
    btnPack5Colores: "5 colori per $1.00",
    btnDesbloquearColores: "Attiva Pacchetto per $1.00",
    subRobot: "Modalità App Installata sul Telefono",
    btnSimularTel: "Prova vista installata su telefono",
    robotBienTitulo: "Ottimo lavoro!",
    robotMalTitulo: "Attenzione, qui sei un po' fermo",
    robotInicial: "Pronto per studiare! Completa un compito o prova la tua esposizione.",
    bannerGratis: (rest, max) => `Gratis: ${rest} su ${max} sessioni da 5 min (poi 1/giorno).`,
    bannerDiaria: (rest) => `Limite giornaliero post-gratis: ${rest} su 1 sessione (5 min) oggi.`,
    bannerPlan: (plan) => `Piano attivo: ${plan} — Sessioni vocali da 5 min attive.`
  },
  "ja-JP": {
    ...BASE_ES,
    navHorario: "時間割",
    navMaterias: "科目",
    navApuntador: "音声プロンプター",
    navChat: "テキストチャット",
    navTemas: "アートとテーマ",
    lblIdiomasSelect: "言語",
    btnMenuLabel: "メニュー",
    robotCardTitulo: "アシスタント準備完了",
    tituloHorario: "授業時間割",
    descHorario: "表に直接入力、時間追加、週末の有効化、または時間割写真の読み込みができます。",
    phHora: "新しい時間（例 08:10 - 08:55）",
    btnAnadirHora: "+ 時間を追加",
    btnFotoHorario: "時間割写真を撮影 / アップロード",
    btnPasarMaterias: "科目をリストへ送る",
    findeTitulo: "+ 残り2日を入力（週末）",
    findeSub: "土曜のみ、または土日両方を選択",
    findePregunta: "どの日を入力しますか？土曜のみ、または土日両方を選択：",
    btnSoloSabado: "土曜のみ",
    btnAmbosFinde: "両方（土曜と日曜）",
    btnCancelar: "キャンセル",
    colHora: "時間",
    dias: { lunes: "月曜", martes: "火曜", miercoles: "水曜", jueves: "木曜", viernes: "金曜", sabado: "土曜", domingo: "日曜" },
    phNuevaMateria: "新しい科目（例 英語）",
    btnAgregar: "+ 追加",
    btnRepartirPlan: "計画を6枠に分ける",
    lblPlan: "評価計画 / 今期の授業内容（任意）：",
    phPlan: "例 1. be動詞、2. 現在形、3. 小テスト、4. 発表...",
    tareaLabel: "課題",
    btnVolverMaterias: "← 科目に戻る",
    preguntaQueResolver: "質問は何ですか？この課題で何を解きますか？",
    lblConsigna: "課題の内容・テーマ・質問：",
    phConsigna: "例 be動詞 や 2x + 4 = 10 を解く...",
    btnResolverIA: "課題を解く",
    btnRetomarPDF: "PDFから再開",
    tituloResolucion: "AIによる解答と解説：",
    btnSiPDF: "はい、要約PDFを作成して保存",
    btnSoloResolucion: "解答のみ保存",
    lblResumenPDF: "保存された要約（後でAIと再開可能）：",
    tituloVideos: "参考動画（任意）：",
    btnDescargarBloqueado: "要約PDFをダウンロード",
    btnDescargarListo: "要約PDFをダウンロード",
    tituloApuntador: "音声プロンプター＆質問モード",
    phGuion: "原稿を貼り付け（例 光合成の発表や討論のポイント）...",
    btnIniciarVoz: "セッション開始（5分）",
    btnDetenerVoz: "停止",
    estadoEspera: "状態：待機中",
    planesTitulo: "無料の5分セッション（10回）を使い切りました",
    planesSub: "10回後は1日1回（5分）のみ利用可能、またはプランを選択：",
    plan1Mes: "1か月",
    plan3Meses: "3か月",
    btnPagar1: "1か月を選択 ($2.00)",
    btnPagar3: "3か月を選択 ($5.00)",
    tituloChat: "学習チャット",
    btnNuevoChat: "新しいチャット",
    msgBienvenidaChat: "学習の質問を入力してください（例：be動詞、光合成、土地被覆の変化、分数）。",
    phChat: "メッセージを入力...",
    btnEnviar: "送信",
    estadoPensando: "考え中...",
    tituloArtePanel: "アート・色・コンパニオン",
    artePackActivo: "色とキャラクターはいつでも切り替えられます。",
    artePackLibre: "白黒の基本テーマは無料です。",
    personajeRobot: "ロボット",
    personajeNino: "男の子",
    personajeNina: "女の子",
    tituloTemas: "アート・色・コンパニオン",
    descTemas: "白黒の基本テーマは無料です。5色パックと追加キャラクターは有効化時に $1.00 かかります。",
    subTemasGratis: "無料テーマ（白黒）",
    btnTemaNegro: "黒（ダーク）",
    btnTemaBlanco: "白（ライト）",
    subPackColores: "追加カラーとキャラクター（$1.00パック）",
    descPackColores: "5色パックと追加キャラクター（男の子 / 女の子）を $1.00 で有効化できます。",
    btnPack5Colores: "5色 $1.00",
    btnDesbloquearColores: "$1.00 でパックを有効化",
    subRobot: "スマホインストール型アプリ表示",
    btnSimularTel: "スマホ表示をテスト",
    robotBienTitulo: "とても順調です！",
    robotMalTitulo: "注意、ここで少しつまずいています",
    robotInicial: "学習の準備OK！課題を終わらせるか、発表を練習しましょう。",
    bannerGratis: (rest, max) => `無料：5分セッション ${max} 回中 ${rest} 回残（以後1日1回）。`,
    bannerDiaria: (rest) => `無料後の日次枠：本日あと ${rest} / 1 回（5分）。`,
    bannerPlan: (plan) => `有効なプラン：${plan} — 5分音声セッション利用可能。`
  },
  "ko-KR": {
    ...BASE_ES,
    navHorario: "시간표",
    navMaterias: "과목",
    navApuntador: "음성 프롬프터",
    navChat: "텍스트 채팅",
    navTemas: "아트 및 테마",
    lblIdiomasSelect: "언어",
    btnMenuLabel: "메뉴",
    robotCardTitulo: "도우미 준비 완료",
    tituloHorario: "수업 시간표",
    descHorario: "표에 직접 입력하고, 시간을 추가하거나, 주말을 열거나, 시간표 사진을 올리세요.",
    phHora: "새 시간 (예: 08:10 - 08:55)",
    btnAnadirHora: "+ 시간 추가",
    btnFotoHorario: "시간표 사진 촬영 / 업로드",
    btnPasarMaterias: "과목을 목록으로 보내기",
    findeTitulo: "+ 나머지 이틀 채우기 (주말)",
    findeSub: "토요일만 또는 토·일 모두 선택",
    findePregunta: "어떤 날을 채울까요? 토요일만 또는 토·일 모두 선택하세요:",
    btnSoloSabado: "토요일만",
    btnAmbosFinde: "모두 (토요일 및 일요일)",
    btnCancelar: "취소",
    colHora: "시간",
    dias: { lunes: "월요일", martes: "화요일", miercoles: "수요일", jueves: "목요일", viernes: "금요일", sabado: "토요일", domingo: "일요일" },
    phNuevaMateria: "새 과목 (예: 영어)",
    btnAgregar: "+ 추가",
    btnRepartirPlan: "계획을 6칸에 나누기",
    lblPlan: "평가 계획 / 이번 학기 수업 내용 (선택):",
    phPlan: "예: 1. be동사, 2. 단순현재, 3. 퀴즈, 4. 발표...",
    tareaLabel: "과제",
    btnVolverMaterias: "← 과목으로 돌아가기",
    preguntaQueResolver: "질문이 무엇인가요? 이 과제에서 무엇을 해결할까요?",
    lblConsigna: "과제 내용, 주제 또는 질문:",
    phConsigna: "예: be동사 또는 2x + 4 = 10 풀기...",
    btnResolverIA: "과제 해결",
    btnRetomarPDF: "PDF에서 이어하기",
    tituloResolucion: "AI 풀이 및 설명:",
    btnSiPDF: "네, 요약 PDF 만들고 저장",
    btnSoloResolucion: "풀이만 저장",
    lblResumenPDF: "저장된 요약 (나중에 AI로 이어서 학습 가능):",
    tituloVideos: "참고 동영상 (선택):",
    btnDescargarBloqueado: "요약 PDF 다운로드",
    btnDescargarListo: "요약 PDF 다운로드",
    tituloApuntador: "음성 프롬프터 및 질문 모드",
    phGuion: "대본을 붙여넣으세요 (예: 광합성 발표 또는 토론 논점)...",
    btnIniciarVoz: "세션 시작 (5분)",
    btnDetenerVoz: "정지",
    estadoEspera: "상태: 대기 중",
    planesTitulo: "무료 5분 세션 10회를 모두 사용했습니다",
    planesSub: "10회 이후에는 하루 1회(5분)만 가능하며, 요금제를 선택할 수 있습니다:",
    plan1Mes: "1개월",
    plan3Meses: "3개월",
    btnPagar1: "1개월 선택 ($2.00)",
    btnPagar3: "3개월 선택 ($5.00)",
    tituloChat: "학습 채팅",
    btnNuevoChat: "새 채팅",
    msgBienvenidaChat: "구체적인 학습 질문을 입력하세요 (예: be동사, 광합성, 토지 피복 변화, 분수).",
    phChat: "메시지를 입력하세요...",
    btnEnviar: "전송",
    estadoPensando: "생각 중...",
    tituloArtePanel: "아트, 색상 및 캐릭터",
    artePackActivo: "색상과 캐릭터를 언제든 바꿀 수 있습니다.",
    artePackLibre: "기본 흑백 테마는 무료입니다.",
    personajeRobot: "로봇",
    personajeNino: "남자아이",
    personajeNina: "여자아이",
    tituloTemas: "아트, 색상 및 캐릭터",
    descTemas: "기본 흑백 테마는 무료입니다. 5색 팩과 추가 캐릭터는 활성화 시 $1.00입니다.",
    subTemasGratis: "무료 테마 (흑백)",
    btnTemaNegro: "검정 (다크)",
    btnTemaBlanco: "흰색 (라이트)",
    subPackColores: "추가 색상 및 캐릭터 ($1.00 팩)",
    descPackColores: "$1.00로 5색 팩과 추가 캐릭터(남자아이 / 여자아이)를 활성화하세요.",
    btnPack5Colores: "5가지 색상 $1.00",
    btnDesbloquearColores: "$1.00로 팩 활성화",
    subRobot: "휴대폰 설치형 앱 모드",
    btnSimularTel: "휴대폰 설치 화면 테스트",
    robotBienTitulo: "아주 잘하고 있어요!",
    robotMalTitulo: "주의, 여기서 조금 막혔어요",
    robotInicial: "공부 준비 완료! 과제를 끝내거나 발표를 연습해 보세요.",
    bannerGratis: (rest, max) => `무료: 5분 세션 ${max}회 중 ${rest}회 남음 (이후 일 1회).`,
    bannerDiaria: (rest) => `무료 종료 후 일일 한도: 오늘 ${rest}/1회 (5분).`,
    bannerPlan: (plan) => `활성 요금제: ${plan} — 5분 음성 세션 사용 가능.`
  },
  "ru-RU": {
    ...BASE_ES,
    navHorario: "Расписание",
    navMaterias: "Предметы",
    navApuntador: "Голосовой суфлёр",
    navChat: "Текстовый чат",
    navTemas: "Оформление и темы",
    lblIdiomasSelect: "Языки",
    btnMenuLabel: "Меню",
    robotCardTitulo: "Помощник готов",
    tituloHorario: "Расписание занятий",
    descHorario: "Пишите прямо в таблице, добавляйте время, откройте выходные или загрузите фото расписания.",
    phHora: "Новое время (напр. 08:10 - 08:55)",
    btnAnadirHora: "+ Добавить время",
    btnFotoHorario: "Снять / загрузить фото расписания",
    btnPasarMaterias: "Перенести предметы в список",
    findeTitulo: "+ Заполнить ещё два дня (выходные)",
    findeSub: "Выберите только субботу или оба дня (субботу и воскресенье)",
    findePregunta: "Какой день заполнить? Выберите только субботу или оба дня (субботу и воскресенье):",
    btnSoloSabado: "Только суббота",
    btnAmbosFinde: "Оба (суббота и воскресенье)",
    btnCancelar: "Отмена",
    colHora: "Время",
    dias: { lunes: "Понедельник", martes: "Вторник", miercoles: "Среда", jueves: "Четверг", viernes: "Пятница", sabado: "Суббота", domingo: "Воскресенье" },
    phNuevaMateria: "Новый предмет (напр. Английский)",
    btnAgregar: "+ Добавить",
    btnRepartirPlan: "Разбить план на 6 ячеек",
    lblPlan: "План оценивания / темы преподавателя на период (необязательно):",
    phPlan: "Напр. 1. Глагол to be, 2. Настоящее время, 3. Тест, 4. Доклад...",
    tareaLabel: "Задание",
    btnVolverMaterias: "← Назад к предметам",
    preguntaQueResolver: "Какой у вас вопрос или что нужно решить в этом задании?",
    lblConsigna: "Содержание, тема или вопрос задания:",
    phConsigna: "Напр. глагол to be или реши 2x + 4 = 10...",
    btnResolverIA: "Решить задание",
    btnRetomarPDF: "Продолжить из PDF",
    tituloResolucion: "Решение и объяснение от ИИ:",
    btnSiPDF: "Да, сделать краткий PDF и сохранить",
    btnSoloResolucion: "Сохранить только решение",
    lblResumenPDF: "Сохранённый конспект для вас и для продолжения с ИИ позже:",
    tituloVideos: "Дополнительные видео:",
    btnDescargarBloqueado: "Скачать краткий PDF",
    btnDescargarListo: "Скачать краткий PDF",
    tituloApuntador: "Голосовой суфлёр и вопросы",
    phGuion: "Вставьте текст сюда (напр. доклад о фотосинтезе или тезисы для спора)...",
    btnIniciarVoz: "Начать сессию (5 мин)",
    btnDetenerVoz: "Стоп",
    estadoEspera: "Статус: Ожидание",
    planesTitulo: "Вы использовали 10 бесплатных сессий по 5 минут",
    planesSub: "После 10 бесплатных доступна только 1 сессия (5 мин) в день, либо выберите тариф:",
    plan1Mes: "1 Месяц",
    plan3Meses: "3 Месяца",
    btnPagar1: "Выбрать 1 месяц ($2.00)",
    btnPagar3: "Выбрать 3 месяца ($5.00)",
    tituloChat: "Учебный чат",
    btnNuevoChat: "Новый чат",
    msgBienvenidaChat: "Напишите конкретный учебный вопрос (например: глагол to be, фотосинтез, земной покров, дроби).",
    phChat: "Введите сообщение...",
    btnEnviar: "Отправить",
    estadoPensando: "Думаю...",
    tituloArtePanel: "Оформление, цвета и спутник",
    artePackActivo: "Цвета и персонажи готовы к переключению в любой момент.",
    artePackLibre: "Базовые чёрно-белые темы бесплатны.",
    personajeRobot: "Робот",
    personajeNino: "Мальчик",
    personajeNina: "Девочка",
    tituloTemas: "Оформление, цвета и спутник",
    descTemas: "Базовые чёрно-белые темы бесплатны. Набор из 5 цветов и персонажей стоит $1.00 при активации.",
    subTemasGratis: "Бесплатные темы (чёрно-белые)",
    btnTemaNegro: "Чёрная (тёмная)",
    btnTemaBlanco: "Белая (светлая)",
    subPackColores: "Доп. цвета и персонажи (набор $1.00)",
    descPackColores: "Активируйте набор из 5 цветов и персонажей (Мальчик / Девочка) за $1.00.",
    btnPack5Colores: "5 цветов за $1.00",
    btnDesbloquearColores: "Активировать набор за $1.00",
    subRobot: "Режим установленного на телефон приложения",
    btnSimularTel: "Проверить вид приложения на телефоне",
    robotBienTitulo: "Отлично идёте!",
    robotMalTitulo: "Внимание, здесь небольшая заминка",
    robotInicial: "Готовы к учёбе! Выполните задание или отрепетируйте выступление.",
    bannerGratis: (rest, max) => `Бесплатно: ${rest} из ${max} сессий по 5 мин (далее 1/день).`,
    bannerDiaria: (rest) => `Дневной лимит после бесплатных: ${rest} из 1 сессии (5 мин) сегодня.`,
    bannerPlan: (plan) => `Активный тариф: ${plan} — голосовые сессии по 5 мин включены.`
  },
  "ar-SA": {
    ...BASE_ES,
    navHorario: "الجدول",
    navMaterias: "المواد",
    navApuntador: "الملقن الصوتي",
    navChat: "دردشة نصية",
    navTemas: "الفن والسمات",
    lblIdiomasSelect: "اللغات",
    btnMenuLabel: "القائمة",
    robotCardTitulo: "المساعد جاهز",
    tituloHorario: "جدول الحصص",
    descHorario: "اكتب مباشرة في الجدول، أضف أوقاتاً، فعّل عطلة نهاية الأسبوع أو ارفع صورة للجدول.",
    phHora: "وقت جديد (مثال 08:10 - 08:55)",
    btnAnadirHora: "+ إضافة وقت",
    btnFotoHorario: "التقاط / رفع صورة الجدول",
    btnPasarMaterias: "نقل المواد إلى قائمتي",
    findeTitulo: "+ تعبئة اليومين الآخرين (عطلة نهاية الأسبوع)",
    findeSub: "اضغط لاختيار السبت فقط أو كليهما (السبت والأحد)",
    findePregunta: "أي يوم تريد تعبئته؟ اختر السبت فقط أو كليهما (السبت والأحد):",
    btnSoloSabado: "السبت فقط",
    btnAmbosFinde: "كلاهما (السبت والأحد)",
    btnCancelar: "إلغاء",
    colHora: "الساعات",
    dias: { lunes: "الإثنين", martes: "الثلاثاء", miercoles: "الأربعاء", jueves: "الخميس", viernes: "الجمعة", sabado: "السبت", domingo: "الأحد" },
    phNuevaMateria: "مادة جديدة (مثال الإنجليزية)",
    btnAgregar: "+ إضافة",
    btnRepartirPlan: "توزيع الخطة على 6 خانات",
    lblPlan: "خطة التقييم / ما سيقدمه المعلم خلال الفترة (اختياري):",
    phPlan: "مثال 1. فعل الكينونة، 2. المضارع البسيط، 3. اختبار، 4. عرض...",
    tareaLabel: "مهمة",
    btnVolverMaterias: "← العودة إلى المواد",
    preguntaQueResolver: "ما سؤالك أو ما الذي سنحله في هذه المهمة؟",
    lblConsigna: "محتوى المهمة أو الموضوع أو السؤال:",
    phConsigna: "مثال فعل الكينونة أو حل 2x + 4 = 10...",
    btnResolverIA: "حل المهمة",
    btnRetomarPDF: "متابعة من PDF",
    tituloResolucion: "الحل والشرح من الذكاء الاصطناعي:",
    btnSiPDF: "نعم، أنشئ ملخص PDF واحفظه",
    btnSoloResolucion: "حفظ الحل فقط",
    lblResumenPDF: "الملخص المحفوظ لك وللمتابعة لاحقاً مع الذكاء الاصطناعي:",
    tituloVideos: "فيديوهات مساعدة (اختيارية):",
    btnDescargarBloqueado: "تنزيل ملخص PDF",
    btnDescargarListo: "تنزيل ملخص PDF",
    tituloApuntador: "وضع الملقن الصوتي والأسئلة",
    phGuion: "الصق النص هنا (مثال عرض عن البناء الضوئي أو حجج نقاش)...",
    btnIniciarVoz: "بدء الجلسة (5 دقائق)",
    btnDetenerVoz: "إيقاف",
    estadoEspera: "الحالة: قيد الانتظار",
    planesTitulo: "لقد استنفدت 10 جلسات مجانية (5 دقائق لكل منها)",
    planesSub: "بعد الجلسات المجانية الـ10 يتبقى جلسة واحدة (5 دقائق) يومياً، أو اختر باقة:",
    plan1Mes: "شهر واحد",
    plan3Meses: "3 أشهر",
    btnPagar1: "اختيار شهر ($2.00)",
    btnPagar3: "اختيار 3 أشهر ($5.00)",
    tituloChat: "دردشة الدراسة",
    btnNuevoChat: "دردشة جديدة",
    msgBienvenidaChat: "اكتب سؤالاً دراسياً محدداً (مثل: فعل الكينونة، البناء الضوئي، الغطاء الأرضي، الكسور).",
    phChat: "اكتب رسالتك...",
    btnEnviar: "إرسال",
    estadoPensando: "جارٍ التفكير...",
    tituloArtePanel: "الفن والألوان والمرافق",
    artePackActivo: "الألوان والشخصيات جاهزة للتبديل وقتما تشاء.",
    artePackLibre: "السمات الأساسية بالأبيض والأسود مجانية.",
    personajeRobot: "روبوت",
    personajeNino: "ولد",
    personajeNina: "بنت",
    tituloTemas: "الفن والألوان والمرافق",
    descTemas: "السمات الأساسية بالأبيض والأسود مجانية. حزمة 5 ألوان والشخصيات الإضافية متاحة بـ $1.00 عند التفعيل.",
    subTemasGratis: "سمات مجانية (أبيض وأسود)",
    btnTemaNegro: "أسود (داكن)",
    btnTemaBlanco: "أبيض (فاتح)",
    subPackColores: "ألوان وشخصيات إضافية (حزمة $1.00)",
    descPackColores: "فعّل حزمة 5 ألوان والشخصيات الإضافية (ولد / بنت) مقابل $1.00 وقتما تشاء.",
    btnPack5Colores: "5 ألوان مقابل $1.00",
    btnDesbloquearColores: "تفعيل الحزمة مقابل $1.00",
    subRobot: "وضع التطبيق المثبّت على الهاتف",
    btnSimularTel: "اختبار عرض الهاتف المثبّت",
    robotBienTitulo: "أحسنت جداً!",
    robotMalTitulo: "انتبه، هناك تعثر بسيط هنا",
    robotInicial: "مستعد للدراسة! أنهِ مهمة أو تدرّب على عرضك.",
    bannerGratis: (rest, max) => `مجاني: ${rest} من ${max} جلسات (5 دقائق) ثم 1/يوم.`,
    bannerDiaria: (rest) => `حد يومي بعد المجاني: ${rest} من 1 جلسة (5 دقائق) اليوم.`,
    bannerPlan: (plan) => `الباقة النشطة: ${plan} — جلسات الصوت (5 دقائق) مفعّلة.`
  }
};

const cacheTraduccionDinamica = JSON.parse(localStorage.getItem("studymate_cache_trad") || "{}");

function guardarCacheTraduccion() {
  try {
    localStorage.setItem("studymate_cache_trad", JSON.stringify(cacheTraduccionDinamica));
  } catch (e) {}
}

function getT() {
  const tabla = TRADUCCIONES[idiomaActual] || TRADUCCIONES["es-ES"];
  if (idiomaActual === "es-ES") return BASE_ES;

  const proxy = {};
  for (const key of Object.keys(BASE_ES)) {
    const valBase = BASE_ES[key];
    const valIdioma = tabla[key];

    if (typeof valBase === "function") {
      proxy[key] = typeof valIdioma === "function" ? valIdioma : valBase;
      continue;
    }

    if (typeof valBase === "object" && valBase !== null) {
      proxy[key] = { ...valBase, ...(valIdioma || {}) };
      continue;
    }

    if (typeof valIdioma === "string" && valIdioma.trim()) {
      proxy[key] = valIdioma;
      continue;
    }

    const cacheKey = `${idiomaActual}::${key}`;
    if (cacheTraduccionDinamica[cacheKey]) {
      proxy[key] = cacheTraduccionDinamica[cacheKey];
    } else {
      proxy[key] = valBase;
      traducirClaveEnSegundoPlano(key, valBase, idiomaActual);
    }
  }
  return proxy;
}

async function traducirClaveEnSegundoPlano(clave, textoEs, codigoIdioma) {
  const cacheKey = `${codigoIdioma}::${clave}`;
  if (!textoEs || cacheTraduccionDinamica[cacheKey]) return;
  const trad = await traducirConServicioGratuito(textoEs, codigoIdioma);
  if (trad && trad !== textoEs) {
    cacheTraduccionDinamica[cacheKey] = trad;
    guardarCacheTraduccion();
    aplicarIdiomaAInterfaz();
  }
}

function traducirFraseWidget(clave, textoEs, alTraducir) {
  const limpio = String(textoEs || "").trim();
  if (!limpio) return;
  if (idiomaActual === "es-ES") {
    alTraducir(limpio);
    return;
  }
  const cacheKey = `${idiomaActual}::widget::${clave}::${limpio}`;
  if (cacheTraduccionDinamica[cacheKey]) {
    alTraducir(cacheTraduccionDinamica[cacheKey]);
    return;
  }
  alTraducir(limpio);
  traducirConServicioGratuito(limpio, idiomaActual).then((trad) => {
    if (trad && trad !== limpio) {
      cacheTraduccionDinamica[cacheKey] = trad;
      guardarCacheTraduccion();
      alTraducir(trad);
    }
  });
}

let configHorario = JSON.parse(localStorage.getItem("studymate_horario_cfg")) || {
  modoFinde: "ninguno"
};

let filasHorario = JSON.parse(localStorage.getItem("studymate_horario_filas")) || [
  { hora: "08:10 - 08:55", lunes: "Inglés", martes: "", miercoles: "", jueves: "", viernes: "Matemática", sabado: "", domingo: "" },
  { hora: "08:55 - 09:40", lunes: "Inglés", martes: "", miercoles: "", jueves: "", viernes: "Matemática", sabado: "", domingo: "" },
  { hora: "10:00 - 10:45", lunes: "", martes: "", miercoles: "", jueves: "", viernes: "", sabado: "", domingo: "" },
  { hora: "10:45 - 11:30", lunes: "", martes: "", miercoles: "", jueves: "", viernes: "", sabado: "", domingo: "" }
];

let materias = JSON.parse(localStorage.getItem("studymate_materias")) || [
  { id: 1, nombre: "Inglés", planEvaluacion: "", tareas: Array(6).fill(null) },
  { id: 2, nombre: "Matemática", planEvaluacion: "", tareas: Array(6).fill(null) }
];

const MAX_SESIONES_GRATIS = 10;
const MAX_SESIONES_DIARIAS_POST_GRATIS = 1;
const DURACION_SESION_SEG = 5 * 60;

const ETIQUETAS_VIDEOS = {
  "es-ES": "resumen explicacion",
  "en-US": "lesson explained",
  "de-DE": "erklaerung zusammenfassung",
  "zh-CN": "讲解 总结",
  "pt-BR": "resumo explicacao",
  "fr-FR": "resume explication",
  "it-IT": "riassunto spiegazione",
  "ja-JP": "解説 まとめ",
  "ko-KR": "설명 요약",
  "ru-RU": "объяснение кратко",
  "ar-SA": "شرح ملخص"
};

function obtenerFechaHoyClave() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

let accesoVoz = JSON.parse(localStorage.getItem("studymate_voz")) || {
  sesionesUsadas: 0,
  fechaDiaria: obtenerFechaHoyClave(),
  sesionesHoyPostGratis: 0,
  planActivo: null
};

function normalizarAccesoVozDiario() {
  const hoy = obtenerFechaHoyClave();
  if (accesoVoz.fechaDiaria !== hoy) {
    accesoVoz.fechaDiaria = hoy;
    accesoVoz.sesionesHoyPostGratis = 0;
  }
}
normalizarAccesoVozDiario();

let configApariencia = JSON.parse(localStorage.getItem("studymate_apariencia")) || {
  tema: "tema-negro",
  coloresPagados: false,
  simularInstalada: false
};

const CLAVE_CUENTA_STORAGE = "studymate_cuenta_v1";
const CORREOS_CREADORA_GRATIS = ["creadora@studymate.local", "mariangelez.mart@gmail.com", "mriangelez.mart.com@gmail.com"];
let codigoVerificacionPendiente = "";
let codigoVerificadoOk = false;

function cargarEstadoCuenta() {
  try {
    const raw = JSON.parse(localStorage.getItem(CLAVE_CUENTA_STORAGE) || "null");
    if (raw && typeof raw === "object") {
      return {
        usuarios: Array.isArray(raw.usuarios) ? raw.usuarios : [],
        sesionActiva: raw.sesionActiva || null
      };
    }
  } catch (e) {}
  return { usuarios: [], sesionActiva: null };
}

let estadoCuenta = cargarEstadoCuenta();

function guardarEstadoCuenta() {
  localStorage.setItem(CLAVE_CUENTA_STORAGE, JSON.stringify(estadoCuenta));
}

function normalizarCorreo(correo) {
  return String(correo || "").trim().toLowerCase();
}

function esCuentaCreadora(correo) {
  const c = normalizarCorreo(correo || estadoCuenta.sesionActiva?.correo || "");
  if (!c) return false;
  if (CORREOS_CREADORA_GRATIS.includes(c)) return true;
  const usuario = estadoCuenta.usuarios.find((u) => normalizarCorreo(u.correo) === c);
  return Boolean(usuario && usuario.esCreadora);
}

function tienePackColores() {
  return Boolean(configApariencia.coloresPagados) || esCuentaCreadora();
}

function abrirFlujoPagoPackColores() {
  const planesBox = document.getElementById("planes-box");
  if (planesBox) planesBox.classList.remove("hidden");
  if (typeof seleccionarMetodoPago === "function") {
    seleccionarMetodoPago("Pack 5 Colores y Personajes ($1.00)");
  }
}

function abrirModalRegistro() {
  codigoVerificadoOk = false;
  codigoVerificacionPendiente = "";
  const paso1 = document.getElementById("paso-verificacion-cuenta");
  const paso2 = document.getElementById("paso-contrasena-cuenta");
  const msgEl = document.getElementById("auth-mensaje");
  const codEl = document.getElementById("auth-codigo");
  const contraEl = document.getElementById("auth-contra");

  if (paso1) paso1.classList.remove("hidden");
  if (paso2) paso2.classList.add("hidden");
  if (codEl) codEl.value = "";
  if (contraEl) contraEl.value = "";
  if (msgEl) msgEl.innerText = "Paso 1: ingresa tu correo, teléfono y código de verificación.";

  const modal = document.getElementById("modal-registro");
  if (modal) modal.classList.remove("hidden");
}

function cerrarModalRegistro() {
  const modal = document.getElementById("modal-registro");
  if (modal) modal.classList.add("hidden");
}

function solicitarCodigoTelefono() {
  const correo = normalizarCorreo(document.getElementById("auth-correo")?.value);
  const tel = (document.getElementById("auth-telefono")?.value || "").trim();
  const msgEl = document.getElementById("auth-mensaje");

  if (!correo || !tel) {
    if (msgEl) msgEl.innerText = "Primero escribe tu correo y tu número de teléfono.";
    return;
  }

  codigoVerificacionPendiente = String(Math.floor(1000 + Math.random() * 9000));
  codigoVerificadoOk = false;
  const inputCod = document.getElementById("auth-codigo");
  if (inputCod) {
    inputCod.value = codigoVerificacionPendiente;
    inputCod.focus();
  }
  if (msgEl) {
    msgEl.innerText = `Código enviado a ${tel}: ${codigoVerificacionPendiente}. Pulsa "Verificar código".`;
  }
}

function validarCodigoYMostrarContra() {
  const correo = normalizarCorreo(document.getElementById("auth-correo")?.value);
  const tel = (document.getElementById("auth-telefono")?.value || "").trim();
  const codigoIngresado = (document.getElementById("auth-codigo")?.value || "").trim();
  const msgEl = document.getElementById("auth-mensaje");
  const paso2 = document.getElementById("paso-contrasena-cuenta");

  if (!correo || !tel) {
    if (msgEl) msgEl.innerText = "Completa tu correo y teléfono primero.";
    return;
  }

  if (!codigoIngresado) {
    if (msgEl) msgEl.innerText = "Escribe o solicita el código de verificación.";
    return;
  }

  if (codigoVerificacionPendiente && codigoIngresado !== codigoVerificacionPendiente) {
    codigoVerificadoOk = false;
    if (msgEl) msgEl.innerText = "El código no coincide. Revísalo e inténtalo de nuevo.";
    return;
  }

  codigoVerificadoOk = true;
  if (paso2) paso2.classList.remove("hidden");
  const contraEl = document.getElementById("auth-contra");
  if (contraEl) contraEl.focus();
  if (msgEl) {
    msgEl.innerText = "Código verificado. Ahora escribe tu contraseña para continuar.";
  }
}

function registrarOIniciarCuenta() {
  const correo = normalizarCorreo(document.getElementById("auth-correo")?.value);
  const telefono = (document.getElementById("auth-telefono")?.value || "").trim();
  const contra = (document.getElementById("auth-contra")?.value || "").trim();
  const msgEl = document.getElementById("auth-mensaje");

  if (!codigoVerificadoOk) {
    if (msgEl) msgEl.innerText = "Primero verifica el código para mostrar la contraseña.";
    return;
  }

  if (!correo || !telefono || !contra) {
    if (msgEl) msgEl.innerText = "Completa correo, teléfono y contraseña.";
    return;
  }

  let usuario = estadoCuenta.usuarios.find((u) => normalizarCorreo(u.correo) === correo);
  if (usuario) {
    if (usuario.contra !== contra) {
      if (msgEl) msgEl.innerText = "La contraseña no coincide con este correo.";
      return;
    }
    usuario.telefono = telefono;
    usuario.verificado = true;
  } else {
    usuario = {
      correo,
      contra,
      telefono,
      verificado: true,
      esCreadora: CORREOS_CREADORA_GRATIS.includes(correo),
      planActivo: accesoVoz.planActivo || null,
      sesionesUsadas: accesoVoz.sesionesUsadas || 0
    };
    estadoCuenta.usuarios.push(usuario);
  }

  estadoCuenta.sesionActiva = {
    correo: usuario.correo,
    telefono: usuario.telefono,
    verificado: true
  };

  if (usuario.esCreadora) {
    accesoVoz.planActivo = accesoVoz.planActivo || "Creadora";
  } else if (usuario.planActivo) {
    accesoVoz.planActivo = usuario.planActivo;
  }

  codigoVerificacionPendiente = "";
  codigoVerificadoOk = false;
  guardarEstadoCuenta();
  guardarEstado();
  actualizarUICuenta();
  actualizarBannerPrueba();
  cerrarModalRegistro();
}

function cerrarSesionCuenta() {
  const correoActual = normalizarCorreo(estadoCuenta.sesionActiva?.correo);
  const usuario = estadoCuenta.usuarios.find((u) => normalizarCorreo(u.correo) === correoActual);
  if (usuario) {
    usuario.planActivo = accesoVoz.planActivo;
    usuario.sesionesUsadas = accesoVoz.sesionesUsadas;
  }
  estadoCuenta.sesionActiva = null;
  guardarEstadoCuenta();
  actualizarUICuenta();
  actualizarBannerPrueba();
}

function actualizarUICuenta() {
  const estEl = document.getElementById("cuenta-estado-texto");
  const btnAbrir = document.getElementById("btn-abrir-registro");
  const btnCerrar = document.getElementById("btn-cerrar-sesion");

  if (estadoCuenta.sesionActiva && estadoCuenta.sesionActiva.correo) {
    const etiquetaRol = esCuentaCreadora(estadoCuenta.sesionActiva.correo) ? " (Creadora)" : "";
    if (estEl) estEl.innerText = `Sesión: ${estadoCuenta.sesionActiva.correo}${etiquetaRol}`;
    if (btnAbrir) btnAbrir.classList.add("hidden");
    if (btnCerrar) btnCerrar.classList.remove("hidden");
  } else {
    if (estEl) estEl.innerText = "Sesión: Invitado";
    if (btnAbrir) btnAbrir.classList.remove("hidden");
    if (btnCerrar) btnCerrar.classList.add("hidden");
  }
}

let materiaActivaId = null;
let tareaActivaIndex = null;
let videosVistos = new Set();
let planSeleccionadoPago = "";

function guardarEstado() {
  localStorage.setItem("studymate_horario_cfg", JSON.stringify(configHorario));
  localStorage.setItem("studymate_horario_filas", JSON.stringify(filasHorario));
  localStorage.setItem("studymate_materias", JSON.stringify(materias));
  localStorage.setItem("studymate_voz", JSON.stringify(accesoVoz));
  localStorage.setItem("studymate_apariencia", JSON.stringify(configApariencia));
}

function limpiarPrefijoIdiomaViejo(texto) {
  return String(texto || "").replace(/^\s*\[[A-Z]{2}\]\s*/i, "").trim();
}

function alternarMenuPrincipal() {
  const menu = document.getElementById("menu-desplegable-app");
  const btn = document.getElementById("btn-menu-hamburguesa");
  if (!menu) return;
  const seraVisible = menu.classList.contains("hidden");
  menu.classList.toggle("hidden", !seraVisible);
  if (btn) btn.setAttribute("aria-expanded", String(seraVisible));
}

function cerrarMenuPrincipal() {
  const menu = document.getElementById("menu-desplegable-app");
  const btn = document.getElementById("btn-menu-hamburguesa");
  if (menu) menu.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function seleccionarSeccionMenu(seccion, elemento) {
  mostrarSeccion(seccion, elemento);
}

function actualizarCuadritoIdioma(codigoIdioma) {
  const btn = document.getElementById("btn-idioma-actual");
  if (!btn || !codigoIdioma) return;
  btn.textContent = codigoIdioma.split("-")[0].toUpperCase();
}

function ciclarIdiomaRapido() {
  const idx = ORDEN_IDIOMAS_RAPIDO.indexOf(idiomaActual);
  const siguiente = ORDEN_IDIOMAS_RAPIDO[(idx + 1) % ORDEN_IDIOMAS_RAPIDO.length] || "es-ES";
  cambiarIdioma(siguiente, document.getElementById("btn-idioma-actual"));
}

function obtenerDiasActivos() {
  if (configHorario.modoFinde === "sabado") return [...DIAS_BASE, "sabado"];
  if (configHorario.modoFinde === "ambos") return [...DIAS_BASE, "sabado", "domingo"];
  return [...DIAS_BASE];
}

function aplicarIdiomaAInterfaz() {
  const t = getT();
  document.documentElement.lang = idiomaActual.split("-")[0];
  document.documentElement.dir = idiomaActual === "ar-SA" ? "rtl" : "ltr";
  actualizarCuadritoIdioma(idiomaActual);

  const selIdiomas = document.getElementById("selector-mas-idiomas");
  if (selIdiomas && TRADUCCIONES[idiomaActual]) {
    selIdiomas.value = idiomaActual;
  }

  const setText = (sel, val) => {
    const el = document.querySelector(sel);
    if (el && val) el.innerText = val;
  };
  const setPh = (sel, val) => {
    const el = document.querySelector(sel);
    if (el && val) el.placeholder = val;
  };

  setText("#nav-horario", t.navHorario);
  setText("#nav-materias", t.navMaterias);
  setText("#nav-apuntador", t.navApuntador);
  setText("#nav-chat", t.navChat);
  setText("#nav-temas", t.navTemas);

  const btnMenu = document.getElementById("btn-menu-hamburguesa");
  if (btnMenu) {
    const spanTexto = btnMenu.querySelector(".texto-menu");
    if (spanTexto && t.btnMenuLabel) spanTexto.innerText = t.btnMenuLabel;
  }

  setText("#sec-horario > h3", t.tituloHorario);
  setText("#sec-horario > .prueba-banner", t.descHorario);
  setPh("#nueva-franja-hora", t.phHora);
  setText("#sec-horario .acciones-fila button.btn-primary", t.btnAnadirHora);
  setText("#sec-horario .acciones-fila label.btn-secundario", t.btnFotoHorario);
  setText("#sec-horario .acciones-fila button.btn-ok", t.btnPasarMaterias);
  setText("#cuadro-finde-trigger strong", t.findeTitulo);
  setText("#cuadro-finde-trigger span", t.findeSub);
  const findeBtns = document.querySelectorAll("#opciones-finde-box button");
  if (findeBtns[0]) findeBtns[0].innerText = t.btnSoloSabado;
  if (findeBtns[1]) findeBtns[1].innerText = t.btnAmbosFinde;
  if (findeBtns[2]) findeBtns[2].innerText = t.btnCancelar;

  setPh("#nueva-materia", t.phNuevaMateria);
  setText(".materia-header button.btn-primary", t.btnAgregar);
  setText("label[for='input-consigna']", t.lblConsigna);
  setPh("#input-consigna", t.phConsigna);
  setText("#modal-tarea .acciones-fila button.btn-primary", t.btnResolverIA);
  setText("#modal-tarea .acciones-fila label.btn-secundario", t.btnRetomarPDF);
  setText("#respuesta-ia-box h4", t.tituloResolucion);
  const pdfBtns = document.querySelectorAll("#pregunta-pdf-box button");
  if (pdfBtns[0]) pdfBtns[0].innerText = t.btnSiPDF;
  if (pdfBtns[1]) pdfBtns[1].innerText = t.btnSoloResolucion;
  setText("label[for='texto-pdf']", t.lblResumenPDF);
  setText("#resultado-tarea > h4", t.tituloVideos);

  setText("#sec-apuntador > h3", t.tituloApuntador);
  setPh("#guion-expo", t.phGuion);
  setText("#sec-apuntador .acciones-fila button.btn-primary", t.btnIniciarVoz);
  setText("#sec-apuntador .acciones-fila button.btn-danger", t.btnDetenerVoz);
  setText("#estado-voz", t.estadoEspera);
  setText("#planes-box h4", t.planesTitulo);
  const planesSubEl = document.querySelector("#planes-box > p");
  if (planesSubEl && t.planesSub) planesSubEl.innerText = t.planesSub;
  const planItems = document.querySelectorAll("#planes-box .plan-item");
  if (planItems[0]) {
    planItems[0].querySelector("strong").innerText = t.plan1Mes;
    planItems[0].querySelector("button").innerText = t.btnPagar1;
  }
  if (planItems[1]) {
    planItems[1].querySelector("strong").innerText = t.plan3Meses;
    planItems[1].querySelector("button").innerText = t.btnPagar3;
  }

  setText("#sec-chat > .chat-header-bar h3", t.tituloChat);
  setText("#btn-nuevo-chat span", t.btnNuevoChat);
  const primerMsg = document.querySelector("#chat-box .msg-ia");
  if (primerMsg && primerMsg.dataset.inicial === "1") {
    primerMsg.innerText = t.msgBienvenidaChat;
  }
  setPh("#user-msg", t.phChat);
  setText(".chat-btn-enviar span", t.btnEnviar);

  setText("#sec-temas .arte-titulo-grupo h3", t.tituloTemas);
  setText("#sec-temas > .prueba-banner", t.descTemas);
  const h4Temas = document.querySelectorAll("#sec-temas h4");
  if (h4Temas[0]) h4Temas[0].innerText = t.subTemasGratis;
  if (h4Temas[1]) h4Temas[1].innerText = t.subPackColores;
  if (h4Temas[2]) h4Temas[2].innerText = t.subRobot;

  const btnsGratis = document.querySelectorAll("#sec-temas .arte-bloque")[0]?.querySelectorAll("button");
  if (btnsGratis && btnsGratis[0]) btnsGratis[0].innerText = t.btnTemaNegro;
  if (btnsGratis && btnsGratis[1]) btnsGratis[1].innerText = t.btnTemaBlanco;

  const badge5Colores = document.querySelector("#sec-temas .arte-badge");
  if (badge5Colores && t.btnPack5Colores) badge5Colores.innerText = t.btnPack5Colores;

  setText("#pack-colores-lock p", t.descPackColores);
  setText("#pack-colores-lock button", t.btnDesbloquearColores);
  setText("#sec-temas > button.btn-secundario", t.btnSimularTel);

  const robotTxt = document.getElementById("robot-texto");
  if (robotTxt && robotTxt.dataset.inicial === "1") {
    traducirFraseWidget("inicial", t.robotInicial, (txt) => {
      robotTxt.innerText = txt;
    });
  }

  renderizarUIArte();
  renderizarHorario();
  renderizarMaterias();
  actualizarBannerPrueba();
  actualizarBotonDescarga();
}

function traducirConDiccionarioRapido(texto, codigoIdioma) {
  return limpiarPrefijoIdiomaViejo(texto);
}

async function traducirConServicioGratuito(texto, codigoIdioma) {
  const limpio = limpiarPrefijoIdiomaViejo(texto);
  if (!limpio) return limpio;

  const codigoCorto = (codigoIdioma || "es-ES").split("-")[0].toLowerCase();
  if (codigoCorto === "es") return limpio;

  try {
    const trozos = limpio
      .split(/(?<=[.!?…\n])\s+/)
      .reduce((acc, item) => {
        const ultimo = acc[acc.length - 1];
        if (ultimo && (ultimo + " " + item).length <= 360) {
          acc[acc.length - 1] = ultimo + " " + item;
        } else if (item.length > 360) {
          const partes = item.match(/[\s\S]{1,360}(?=\s|$)|[\s\S]{1,360}/g) || [item];
          acc.push(...partes);
        } else {
          acc.push(item);
        }
        return acc;
      }, []);

    const traducidos = [];
    for (const parte of trozos) {
      if (!parte.trim()) continue;
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(parte)}&langpair=es|${encodeURIComponent(codigoCorto)}`;
      const res = await fetch(url);
      if (!res.ok) {
        traducidos.push(parte);
        continue;
      }
      const data = await res.json();
      const trad = data?.responseData?.translatedText;
      if (trad && !/MYMEMORY WARNING/i.test(trad)) {
        traducidos.push(trad.trim());
      } else {
        traducidos.push(parte);
      }
    }

    return traducidos.join(" ").trim() || limpio;
  } catch (e) {
    return limpio;
  }
}

async function traducirTextoAlIdiomaDestino(textoOriginal, codigoIdioma) {
  const limpio = limpiarPrefijoIdiomaViejo(textoOriginal);
  if (!limpio || codigoIdioma === "es-ES") return limpio;

  const nombreIdioma = {
    "es-ES": "español",
    "en-US": "inglés",
    "de-DE": "alemán",
    "zh-CN": "chino simplificado",
    "pt-BR": "portugués",
    "fr-FR": "francés",
    "it-IT": "italiano",
    "ja-JP": "japonés",
    "ko-KR": "coreano",
    "ru-RU": "ruso",
    "ar-SA": "árabe"
  }[codigoIdioma] || codigoIdioma;

  try {
    const keys = JSON.parse(localStorage.getItem("studymate_api_keys") || "{}");
    if (keys.gemini || keys.groq || keys.openrouter) {
      const promptTraduccion = `Traduce exactamente este texto al ${nombreIdioma}. Mantén el sentido original y responde solo en texto plano sin asteriscos (*), almohadillas (#) ni explicaciones extra:\n\n${limpio}`;
      const respIA = limpiarPrefijoIdiomaViejo(limpiarMarkdownPlano(await consultarIA(promptTraduccion)));
      if (respIA && respIA.trim()) return respIA.trim();
    }
  } catch (e) {}

  const traduccionLibre = await traducirConServicioGratuito(limpio, codigoIdioma);
  return limpiarPrefijoIdiomaViejo(traduccionLibre || limpio);
}

async function sincronizarContenidosGuardadosAlIdioma(nuevoIdioma) {
  if (Array.isArray(materias)) {
    for (const mat of materias) {
      if (!Array.isArray(mat.tareas)) continue;
      for (let i = 0; i < mat.tareas.length; i++) {
        const ta = mat.tareas[i];
        if (!ta) continue;
        if (!ta.consignaBase && ta.consigna) ta.consignaBase = limpiarPrefijoIdiomaViejo(ta.consigna);
        if (!ta.resolucionBase && ta.resolucion) ta.resolucionBase = limpiarPrefijoIdiomaViejo(ta.resolucion);
        if (!ta.resumenBase && ta.resumen) ta.resumenBase = limpiarPrefijoIdiomaViejo(ta.resumen);

        if (ta.consignaBase) ta.consigna = await traducirTextoAlIdiomaDestino(ta.consignaBase, nuevoIdioma);
        if (ta.resolucionBase) ta.resolucion = await traducirTextoAlIdiomaDestino(ta.resolucionBase, nuevoIdioma);
        if (ta.resumenBase) ta.resumen = await traducirTextoAlIdiomaDestino(ta.resumenBase, nuevoIdioma);
      }
    }
  }

  if (typeof estadoChats !== "undefined" && estadoChats && Array.isArray(estadoChats.chats)) {
    for (let idx = 0; idx < estadoChats.chats.length; idx++) {
      const chat = estadoChats.chats[idx];
      if (!chat.tituloBase && chat.titulo) chat.tituloBase = limpiarPrefijoIdiomaViejo(chat.titulo);
      if (chat.tituloBase && !/^Chat \d+$/i.test(chat.tituloBase)) {
        chat.titulo = (await traducirTextoAlIdiomaDestino(chat.tituloBase, nuevoIdioma)) || chat.tituloBase;
      }
      if (!Array.isArray(chat.mensajes)) continue;
      for (const m of chat.mensajes) {
        if (m.inicial) {
          m.texto = crearMensajeBienvenidaChat();
        } else {
          if (!m.textoBase && m.texto) m.textoBase = limpiarPrefijoIdiomaViejo(m.texto);
          if (m.textoBase) m.texto = await traducirTextoAlIdiomaDestino(m.textoBase, nuevoIdioma);
        }
      }
    }
    guardarEstadoChats();
    renderizarPestanasChat();
    renderizarMensajesChatActivo();
  }

  guardarEstado();
  renderizarMaterias();
}

function esAppInstaladaEnTelefono() {
  const modoStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  return modoStandalone || configApariencia.simularInstalada;
}

const CLAVE_ULTIMA_VEZ = "studymate_ultima_vez";
const CLAVE_INICIO_ACTIVIDAD = "studymate_inicio_actividad";
let emocionePersonajeActual = "feliz";

function esAvatarNinoONina(personaje) {
  return tienePackColores() && (personaje === "nino" || personaje === "nina");
}

function crearSvgPersonaje(personaje, emocion = "feliz") {
  const tipo = ["robot", "nino", "nina"].includes(personaje) ? personaje : "robot";
  const expr = ["feliz", "preocupado", "triste", "molesto"].includes(emocion) ? emocion : "feliz";

  if (tipo === "nino") {
    const cejas =
      expr === "molesto"
        ? `<path d="M15 15 L22 18" stroke="#4a2c18" stroke-width="2.5" stroke-linecap="round"/><path d="M33 15 L26 18" stroke="#4a2c18" stroke-width="2.5" stroke-linecap="round"/>`
        : expr === "preocupado"
        ? `<path d="M16 14 L22 17" stroke="#4a2c18" stroke-width="2.2" stroke-linecap="round"/><path d="M32 14 L26 17" stroke="#4a2c18" stroke-width="2.2" stroke-linecap="round"/>`
        : expr === "triste"
        ? `<path d="M16 17 L22 14" stroke="#4a2c18" stroke-width="2.2" stroke-linecap="round"/><path d="M32 17 L26 14" stroke="#4a2c18" stroke-width="2.2" stroke-linecap="round"/>`
        : `<path d="M16 15 Q19 13 22 15" fill="none" stroke="#4a2c18" stroke-width="2" stroke-linecap="round"/><path d="M26 15 Q29 13 32 15" fill="none" stroke="#4a2c18" stroke-width="2" stroke-linecap="round"/>`;

    const boca =
      expr === "feliz"
        ? `<path d="M18 26 Q24 32 30 26" fill="none" stroke="#4a2c18" stroke-width="2.4" stroke-linecap="round"/>`
        : expr === "molesto"
        ? `<path d="M18 29 Q24 26 30 29" fill="none" stroke="#4a2c18" stroke-width="2.5" stroke-linecap="round"/>`
        : expr === "preocupado"
        ? `<path d="M18 28 Q21 25 24 28 Q27 31 30 28" fill="none" stroke="#4a2c18" stroke-width="2.2" stroke-linecap="round"/>`
        : `<path d="M18 30 Q24 24 30 30" fill="none" stroke="#4a2c18" stroke-width="2.4" stroke-linecap="round"/>`;

    return `
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
        <circle cx="24" cy="25" r="14" fill="#ffd1a9" stroke="#e09f6c" stroke-width="1.5"/>
        <path d="M10 22 Q12 8 24 8 Q36 8 38 22 Q33 15 24 15 Q15 15 10 22 Z" fill="#4a2c18"/>
        ${cejas}
        <circle cx="19" cy="20" r="2.2" fill="#222"/>
        <circle cx="29" cy="20" r="2.2" fill="#222"/>
        ${boca}
      </svg>`;
  }

  if (tipo === "nina") {
    const cejas =
      expr === "molesto"
        ? `<path d="M15 15 L22 18" stroke="#5a2a18" stroke-width="2.4" stroke-linecap="round"/><path d="M33 15 L26 18" stroke="#5a2a18" stroke-width="2.4" stroke-linecap="round"/>`
        : expr === "preocupado"
        ? `<path d="M16 14 L22 17" stroke="#5a2a18" stroke-width="2.1" stroke-linecap="round"/><path d="M32 14 L26 17" stroke="#5a2a18" stroke-width="2.1" stroke-linecap="round"/>`
        : expr === "triste"
        ? `<path d="M16 17 L22 14" stroke="#5a2a18" stroke-width="2.1" stroke-linecap="round"/><path d="M32 17 L26 14" stroke="#5a2a18" stroke-width="2.1" stroke-linecap="round"/>`
        : `<path d="M16 15 Q19 13 22 15" fill="none" stroke="#5a2a18" stroke-width="1.9" stroke-linecap="round"/><path d="M26 15 Q29 13 32 15" fill="none" stroke="#5a2a18" stroke-width="1.9" stroke-linecap="round"/>`;

    const boca =
      expr === "feliz"
        ? `<path d="M18 26 Q24 32 30 26" fill="none" stroke="#b83b5e" stroke-width="2.4" stroke-linecap="round"/>`
        : expr === "molesto"
        ? `<path d="M18 29 Q24 26 30 29" fill="none" stroke="#b83b5e" stroke-width="2.5" stroke-linecap="round"/>`
        : expr === "preocupado"
        ? `<path d="M18 28 Q21 25 24 28 Q27 31 30 28" fill="none" stroke="#b83b5e" stroke-width="2.2" stroke-linecap="round"/>`
        : `<path d="M18 30 Q24 24 30 30" fill="none" stroke="#b83b5e" stroke-width="2.4" stroke-linecap="round"/>`;

    return `
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
        <circle cx="9" cy="24" r="5" fill="#5a2a18"/>
        <circle cx="39" cy="24" r="5" fill="#5a2a18"/>
        <circle cx="24" cy="25" r="13.5" fill="#ffd6b8" stroke="#e2a67d" stroke-width="1.5"/>
        <path d="M11 21 Q15 10 24 10 Q33 10 37 21 Q30 16 24 16 Q18 16 11 21 Z" fill="#5a2a18"/>
        ${cejas}
        <circle cx="19" cy="20" r="2.2" fill="#222"/>
        <circle cx="29" cy="20" r="2.2" fill="#222"/>
        ${boca}
      </svg>`;
  }

  const ojos =
    expr === "feliz"
      ? `<path d="M15 22 Q18 18 21 22" fill="none" stroke="#29b6f6" stroke-width="2.6" stroke-linecap="round"/><path d="M27 22 Q30 18 33 22" fill="none" stroke="#29b6f6" stroke-width="2.6" stroke-linecap="round"/>`
      : expr === "preocupado"
      ? `<circle cx="18" cy="21" r="2.6" fill="#ffb74d"/><circle cx="30" cy="21" r="2.6" fill="#ffb74d"/><path d="M15 16 L21 18" stroke="#ff8a80" stroke-width="2" stroke-linecap="round"/><path d="M33 16 L27 18" stroke="#ff8a80" stroke-width="2" stroke-linecap="round"/>`
      : `<circle cx="18" cy="21" r="2.3" fill="#90caf9"/><circle cx="30" cy="21" r="2.3" fill="#90caf9"/><path d="M15 18 L21 16" stroke="#90caf9" stroke-width="2" stroke-linecap="round"/><path d="M33 18 L27 16" stroke="#90caf9" stroke-width="2" stroke-linecap="round"/>`;

  const bocaRobot =
    expr === "feliz"
      ? `<path d="M17 28 Q24 34 31 28" fill="none" stroke="#4dd0e1" stroke-width="2.5" stroke-linecap="round"/>`
      : expr === "preocupado"
      ? `<path d="M17 30 Q20.5 27 24 30 Q27.5 33 31 30" fill="none" stroke="#ffb74d" stroke-width="2.3" stroke-linecap="round"/>`
      : `<path d="M17 32 Q24 26 31 32" fill="none" stroke="#90caf9" stroke-width="2.5" stroke-linecap="round"/>`;

  return `
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
      <line x1="24" y1="5" x2="24" y2="11" stroke="#f48fb1" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="24" cy="5" r="2.8" fill="#ffd54f"/>
      <rect x="6" y="19" width="4" height="10" rx="2" fill="#f48fb1"/>
      <rect x="38" y="19" width="4" height="10" rx="2" fill="#f48fb1"/>
      <rect x="11" y="12" width="26" height="25" rx="7" fill="#263238" stroke="#78909c" stroke-width="2"/>
      ${ojos}
      ${bocaRobot}
    </svg>`;
}

function contarTareasPendientes() {
  if (!Array.isArray(materias)) return 0;
  let total = 0;
  materias.forEach((mat) => {
    if (!Array.isArray(mat.tareas)) return;
    mat.tareas.forEach((ta) => {
      if (ta && !ta.resumen && !ta.descargadoEn) total++;
    });
  });
  return total;
}

function hayExpoProxima(texto) {
  return /\b(expo|exposici[oó]n|presentaci[oó]n|defensa|sustentaci[oó]n|exponer)\b/i.test(String(texto || ""));
}

function obtenerPersonajeElegido() {
  const pers = typeof estadoArte !== "undefined" && estadoArte && estadoArte.personaje;
  if (pers === "nino" || pers === "nina") {
    return tienePackColores() ? pers : "robot";
  }
  return "robot";
}

function aplicarCaraPersonaje(personaje, emocion = "feliz") {
  const avatarEl = document.getElementById("robot-avatar");
  if (!avatarEl) return;
  const emocionSegura =
    emocion === "molesto" && !esAvatarNinoONina(personaje) ? "preocupado" : emocion;
  avatarEl.innerHTML = crearSvgPersonaje(personaje, emocionSegura);
}

function detectarEmocionPersonaje(estadoForzado = null, consignaTexto = "", personaje = "robot") {
  if (estadoForzado === "bien") return "feliz";

  const ahora = new Date();
  const hora = ahora.getHours();
  const textoMinuscula = String(consignaTexto || "").toLowerCase();
  const esNinoONina = esAvatarNinoONina(personaje);

  const esMadrugada = hora >= 0 && hora < 6;
  const quedanDosDias = /\b(2\s*d[ií]as|dos\s*d[ií]as|faltan\s*2|quedan\s*dos)\b/.test(textoMinuscula);
  const faltaPocoEntrega =
    quedanDosDias ||
    /\b(1\s*d[ií]a|un\s*d[ií]a|falta\s*1|mañana|manana|hoy|vence|entrega|urgente|a\s*tiempo|casi\s*se\s*cumple)\b/.test(
      textoMinuscula
    );

  const inicioAct = Number(localStorage.getItem(CLAVE_INICIO_ACTIVIDAD) || 0);
  const tardoMucho = inicioAct && ahora.getTime() - inicioAct >= 15 * 60 * 1000;

  if (esNinoONina && (tardoMucho || estadoForzado === "mal")) {
    return "molesto";
  }

  if (faltaPocoEntrega || esMadrugada || estadoForzado === "mal") {
    return "preocupado";
  }

  const ultimaVez = Number(localStorage.getItem(CLAVE_ULTIMA_VEZ) || 0);
  if (ultimaVez && ahora.getTime() - ultimaVez >= 48 * 60 * 60 * 1000) {
    return "triste";
  }

  return "feliz";
}

function registrarActividadRobot() {
  const ahora = Date.now();
  localStorage.setItem(CLAVE_ULTIMA_VEZ, String(ahora));
  localStorage.setItem(CLAVE_INICIO_ACTIVIDAD, String(ahora));
}

function construirMensajeNinoONina(personaje, emocion, consignaTexto) {
  const esNina = personaje === "nina";
  const quedenDosDias = /\b(2\s*d[ií]as|dos\s*d[ií]as|faltan\s*2|quedan\s*dos)\b/i.test(consignaTexto || "");
  const hora = new Date().getHours();
  const esMadrugada = hora >= 0 && hora < 6;
  const pendientes = contarTareasPendientes();
  const tieneExpo = hayExpoProxima(consignaTexto) || hayExpoProxima(document.getElementById("guion-expo")?.value || "");

  if (emocion === "molesto") {
    return {
      titulo: esNina ? "Molesta: te estás tardando" : "Molesto: te estás tardando",
      texto:
        "Oye, llevas rato en esto y no avanzas; te lo digo claro, pero igual aquí estoy para ayudarte cuando quieras."
    };
  }

  if (emocion === "triste") {
    return {
      titulo: esNina ? "Triste: tenías tiempo sin entrar" : "Triste: tenías tiempo sin entrar",
      texto:
        "Tenías tiempo sin entrar a la app y me puse triste; ya volviste, así que vamos a darle."
    };
  }

  if (quedenDosDias) {
    return {
      titulo: esNina ? "Atenta: quedan dos días" : "Atento: quedan dos días",
      texto:
        "Quedan dos días para la entrega, no lo dejes para última hora; igual te ayudo a la hora que sea."
    };
  }

  if (esMadrugada) {
    return {
      titulo: esNina ? "Con sueño: es de madrugada" : "Con sueño: es de madrugada",
      texto:
        "En la madrugada no me hables para ayudarte... bueno, mentira, igual te ayudo a la hora que sea."
    };
  }

  if (tieneExpo) {
    return {
      titulo: esNina ? "Lista para practicar la expo" : "Listo para practicar la expo",
      texto:
        "Oye, tal día tienes la expo, practica conmigo para que te vaya bien."
    };
  }

  if (pendientes >= 3) {
    return {
      titulo: esNina ? "Ojo con las tareas acumuladas" : "Ojo con las tareas acumuladas",
      texto:
        "Oye, tienes varias tareas, no dejes que se te acumulen; vamos saliendo de una por una."
    };
  }

  return {
    titulo: "¡Vas muy bien!",
    texto:
      "Vas bien, sigue así; recuerda que si queda poco o tienes varias tareas, aquí te aviso y te echo una mano a la hora que sea."
  };
}

function construirMensajeRobot(emocion, consignaTexto) {
  const quedenDosDias = /\b(2\s*d[ií]as|dos\s*d[ií]as|faltan\s*2|quedan\s*dos)\b/i.test(consignaTexto || "");
  const hora = new Date().getHours();
  const esMadrugada = hora >= 0 && hora < 6;

  if (emocion === "triste") {
    return {
      titulo: "Triste: tenías tiempo sin entrar",
      texto: "Tenías días sin abrir la app; qué bueno verte de nuevo por aquí."
    };
  }
  if (emocion === "preocupado") {
    return {
      titulo: "Preocupado: falta poco para la entrega",
      texto: quedenDosDias
        ? "Quedan dos días o se acerca el vencimiento; avancemos con esta actividad."
        : esMadrugada
        ? "Es de madrugada y la hora avanza; sigamos con orden."
        : "Falta poco para la entrega; vamos a resolver este punto."
    };
  }
  return {
    titulo: "¡Vas muy bien!",
    texto: "¡Todo marcha excelente! Sigue avanzando así con tus materias."
  };
}

function actualizarRobot(estado, mensaje, emocionDirecta = null) {
  const t = getT();
  const widget = document.getElementById("robot-widget");
  const infoInst = document.getElementById("estado-instalacion");
  const personaje = obtenerPersonajeElegido();

  const consignaActual = document.getElementById("input-consigna")?.value || "";
  const emocion =
    emocionDirecta && ["feliz", "preocupado", "triste", "molesto"].includes(emocionDirecta)
      ? emocionDirecta
      : detectarEmocionPersonaje(estado, consignaActual, personaje);
  emocionePersonajeActual = emocion;

  aplicarCaraPersonaje(personaje, emocion);

  if (!esAppInstaladaEnTelefono()) {
    if (widget) widget.classList.add("hidden");
    if (infoInst) {
      traducirFraseWidget("inst_web", "Estado actual: Navegador web (el acompañante se activa al instalar en teléfono).", (txt) => {
        infoInst.innerText = txt;
      });
    }
    return;
  }

  if (widget) widget.classList.remove("hidden");
  if (infoInst) {
    traducirFraseWidget("inst_pwa", "Estado actual: Instalada en teléfono — Acompañante activo.", (txt) => {
      infoInst.innerText = txt;
    });
  }

  const infoExpr = esAvatarNinoONina(personaje)
    ? construirMensajeNinoONina(personaje, emocion, consignaActual)
    : construirMensajeRobot(emocion, consignaActual);

  const tituloBase =
    estado === "bien" && !emocionDirecta && emocion === "feliz" && !esAvatarNinoONina(personaje)
      ? t.robotBienTitulo || infoExpr.titulo
      : infoExpr.titulo;

  const elTitulo = document.getElementById("robot-estado-titulo");
  if (elTitulo) {
    traducirFraseWidget(`titulo_${personaje}_${emocion}`, tituloBase, (txt) => {
      elTitulo.innerText = txt;
    });
  }

  const elTexto = document.getElementById("robot-texto");
  if (mensaje) {
    if (elTexto) {
      elTexto.dataset.inicial = "0";
      traducirFraseWidget(`msg_${personaje}`, mensaje, (txt) => {
        elTexto.innerText = txt;
      });
    }
  } else if (elTexto && elTexto.dataset.inicial === "1") {
    const textoBase =
      emocion === "feliz" && !esAvatarNinoONina(personaje) ? t.robotInicial : infoExpr.texto;
    traducirFraseWidget(`texto_${personaje}_${emocion}`, textoBase, (txt) => {
      elTexto.innerText = txt;
    });
  }
}

function alternarSimulacionTelefono() {
  configApariencia.simularInstalada = !configApariencia.simularInstalada;
  guardarEstado();
  actualizarRobot(
    "bien",
    "¡Hola! Como ya tienes la app instalada en tu teléfono, te avisaré por escrito cómo vas."
  );
}

function aplicarTema(nombreTema) {
  const temasGratis = ["tema-negro", "tema-blanco"];
  if (!temasGratis.includes(nombreTema) && !tienePackColores()) {
    abrirFlujoPagoPackColores();
    actualizarRobot("mal", "El pack de 5 colores cuesta $1.00. Elige un método de pago para activarlo.");
    return;
  }

  document.body.classList.remove(
    "tema-negro",
    "tema-blanco",
    "tema-azul",
    "tema-verde",
    "tema-morado",
    "tema-ambar",
    "tema-coral"
  );
  document.body.classList.add(nombreTema);
  configApariencia.tema = nombreTema;
  guardarEstado();
}

function desbloquearColores() {
  configApariencia.coloresPagados = true;
  guardarEstado();
  actualizarUITemas();
  actualizarRobot("bien", "¡Pack de 5 colores y personajes extra activado!");
}

function actualizarUITemas() {
  const temaActivo = configApariencia.tema || "tema-negro";
  const temasGratis = ["tema-negro", "tema-blanco"];
  const temaSeguro = temasGratis.includes(temaActivo) || tienePackColores() ? temaActivo : "tema-negro";
  aplicarTema(temaSeguro);

  const lock = document.getElementById("pack-colores-lock");
  const pago = document.getElementById("selector-colores-pago");
  if (tienePackColores()) {
    if (lock) lock.classList.add("hidden");
    if (pago) pago.classList.remove("hidden");
  } else {
    if (lock) lock.classList.remove("hidden");
    if (pago) pago.classList.add("hidden");
  }
}

function mostrarSeccion(sec, btnEl) {
  document.querySelectorAll(".panel").forEach((p) => p.classList.add("hidden"));
  document.querySelectorAll(".nav-btn, .nav-item-menu").forEach((b) => b.classList.remove("active"));
  const seccionEl = document.getElementById("sec-" + sec);
  if (seccionEl) seccionEl.classList.remove("hidden");
  if (btnEl) btnEl.classList.add("active");
  cerrarMenuPrincipal();
}

function cambiarIdioma(lang, btnEl) {
  if (!lang || !TRADUCCIONES[lang]) return;
  idiomaActual = lang;
  localStorage.setItem(CLAVE_IDIOMA_STORAGE, lang);
  actualizarCuadritoIdioma(lang);

  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) {
    btnEl.classList.add("active");
  } else {
    const btnActual = document.getElementById("btn-idioma-actual");
    if (btnActual) btnActual.classList.add("active");
  }

  if (typeof reconocimiento !== "undefined" && reconocimiento) {
    reconocimiento.lang = idiomaActual;
  }

  aplicarIdiomaAInterfaz();
  actualizarRobot();
  sincronizarContenidosGuardadosAlIdioma(lang);
}

function abrirOpcionesFinDeSemana() {
  document.getElementById("opciones-finde-box").classList.remove("hidden");
}

function cerrarOpcionesFinDeSemana() {
  document.getElementById("opciones-finde-box").classList.add("hidden");
}

function activarDiasFinDeSemana(opcion) {
  configHorario.modoFinde = opcion;
  cerrarOpcionesFinDeSemana();
  renderizarHorario();
  actualizarRobot(
    "bien",
    opcion === "sabado"
      ? "Se habilitó Sábado en la tabla para rellenar."
      : "Se habilitaron Sábado y Domingo en la tabla para rellenar."
  );
}

function renderizarHorario() {
  const t = getT();
  const thead = document.getElementById("encabezado-horario");
  const tbody = document.getElementById("cuerpo-horario");
  if (!thead || !tbody) return;

  const diasActivos = obtenerDiasActivos();

  thead.innerHTML = `
    <th>#</th>
    <th>${t.colHora}</th>
    ${diasActivos.map((d) => `<th>${t.dias[d] || d}</th>`).join("")}
  `;

  tbody.innerHTML = "";
  filasHorario.forEach((fila, idx) => {
    const celdasDias = diasActivos
      .map(
        (d) => `
        <td>
          <input type="text" class="celda-input" value="${escapeAttr(fila[d] || "")}" placeholder="-" onchange="actualizarCeldaHorario(${idx}, '${d}', this.value)" />
        </td>`
      )
      .join("");

    tbody.innerHTML += `
      <tr>
        <td>${idx + 1}</td>
        <td>
          <input type="text" class="celda-input celda-hora" value="${escapeAttr(fila.hora)}" placeholder="00:00 - 00:00" onchange="actualizarCeldaHorario(${idx}, 'hora', this.value)" />
        </td>
        ${celdasDias}
      </tr>`;
  });

  guardarEstado();
}

function escapeAttr(val) {
  return String(val || "").replace(/"/g, "&quot;");
}

function actualizarCeldaHorario(filaIdx, campo, valor) {
  if (!filasHorario[filaIdx]) return;
  filasHorario[filaIdx][campo] = valor.trim();
  guardarEstado();
}

function agregarFilaHora() {
  const inputHora = document.getElementById("nueva-franja-hora");
  const horaTexto = inputHora.value.trim() || "Hora nueva";
  filasHorario.push({
    hora: horaTexto,
    lunes: "",
    martes: "",
    miercoles: "",
    jueves: "",
    viernes: "",
    sabado: "",
    domingo: ""
  });
  inputHora.value = "";
  renderizarHorario();
  actualizarRobot("bien", `Añadiste la fila de hora "${horaTexto}" a tu horario.`);
}

function sincronizarHorarioAMaterias() {
  let agregadas = 0;
  const todosDias = [...DIAS_BASE, "sabado", "domingo"];

  filasHorario.forEach((fila) => {
    todosDias.forEach((dia) => {
      const raw = (fila[dia] || "").trim();
      if (!raw) return;
      const nombreLimpio = raw.split("/")[0].trim();
      if (!nombreLimpio) return;

      const yaExiste = materias.some(
        (m) => m.nombre.trim().toLowerCase() === nombreLimpio.toLowerCase()
      );
      if (!yaExiste) {
        materias.push({
          id: Date.now() + Math.floor(Math.random() * 1000),
          nombre: nombreLimpio,
          planEvaluacion: "",
          tareas: Array(6).fill(null)
        });
        agregadas++;
      }
    });
  });

  renderizarMaterias();
  const msg = agregadas > 0
    ? `Se pasaron ${agregadas} materia(s) nueva(s) desde tu horario a Materias.`
    : "Todas las materias de tu horario ya están en Materias.";
  actualizarRobot("bien", msg);
  alert(msg);
}

async function procesarFotoHorario(event) {
  const archivo = event.target.files[0];
  if (!archivo) return;

  const urlImg = URL.createObjectURL(archivo);
  document.getElementById("img-horario-preview").src = urlImg;
  document.getElementById("preview-foto-box").classList.remove("hidden");
  document.getElementById("estado-ocr").innerText = "Leyendo foto del horario...";

  if (!window.Tesseract) {
    document.getElementById("estado-ocr").innerText = "Foto cargada. Escribe o pega el horario abajo para aplicarlo.";
    return;
  }

  try {
    const resultado = await Tesseract.recognize(archivo, "spa+eng");
    const textoDetectado = (resultado.data && resultado.data.text ? resultado.data.text : "").trim();
    document.getElementById("texto-ocr-horario").value = textoDetectado;
    document.getElementById("estado-ocr").innerText = "Foto leída. Revisa o ajusta el texto y pulsa 'Aplicar texto detectado a la tabla'.";
    actualizarRobot("bien", "Leí la foto de tu horario. Revisa si falta algún acento y aplícalo.");
  } catch (err) {
    document.getElementById("estado-ocr").innerText = "No se pudo leer automáticamente; puedes escribir el horario aquí abajo.";
    actualizarRobot("mal", "La foto no se leyó bien; intenta con mejor luz o escríbelo arriba.");
  }
}

function aplicarTextoDetectadoAHorario() {
  const texto = document.getElementById("texto-ocr-horario").value.trim();
  if (!texto) return alert("No hay texto para aplicar.");

  const lineas = texto.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const todosDias = [...DIAS_BASE, "sabado", "domingo"];
  let filaCursor = 0;

  lineas.forEach((linea) => {
    const normalizada = linea.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const matchHora = linea.match(/(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})/);
    const diaEncontrado = todosDias.find((d) => normalizada.includes(d));

    if (matchHora) {
      const horaStr = matchHora[1].replace(/\s+/g, " ");
      const existenteIdx = filasHorario.findIndex((f) => f.hora === horaStr);
      if (existenteIdx >= 0) {
        filaCursor = existenteIdx;
      } else {
        filasHorario.push({
          hora: horaStr,
          lunes: "",
          martes: "",
          miercoles: "",
          jueves: "",
          viernes: "",
          sabado: "",
          domingo: ""
        });
        filaCursor = filasHorario.length - 1;
      }
    }

    if (diaEncontrado && filasHorario[filaCursor]) {
      if (diaEncontrado === "sabado" && configHorario.modoFinde === "ninguno") {
        configHorario.modoFinde = "sabado";
      }
      if (diaEncontrado === "domingo" && configHorario.modoFinde !== "ambos") {
        configHorario.modoFinde = "ambos";
      }

      const materiaTexto = linea
        .replace(/(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})/g, "")
        .replace(new RegExp(diaEncontrado, "i"), "")
        .replace(/[:\-|]+/g, " ")
        .trim();

      if (materiaTexto) {
        filasHorario[filaCursor][diaEncontrado] = materiaTexto;
      }
    }
  });

  renderizarHorario();
  sincronizarHorarioAMaterias();
}

function renderizarMaterias() {
  const t = getT();
  const cont = document.getElementById("contenedor-materias");
  if (!cont) return;
  cont.innerHTML = "";

  materias.forEach((mat) => {
    let cuadrosHTML = "";
    mat.tareas.forEach((ta, idx) => {
      const clase = ta ? "cuadro-tarea completada" : "cuadro-tarea";
      const texto = ta
        ? `${t.tareaLabel} ${idx + 1}: ${ta.consigna.slice(0, 16)}`
        : `${t.tareaLabel} ${idx + 1}`;
      cuadrosHTML += `<div class="${clase}" onclick="abrirTarea(${mat.id}, ${idx})">${texto}</div>`;
    });

    const planTexto = mat.planEvaluacion || "";

    cont.innerHTML += `
      <div class="materia-card">
        <div class="materia-top">
          <strong>${mat.nombre}</strong>
          <button type="button" class="btn-secundario btn-small" onclick="aplicarPlanATareas(${mat.id})">
            ${t.btnRepartirPlan}
          </button>
        </div>
        <div class="plan-box">
          <label for="plan-${mat.id}">${t.lblPlan}</label>
          <textarea id="plan-${mat.id}" rows="2" placeholder="${escapeAttr(t.phPlan)}" onchange="guardarPlanEvaluacion(${mat.id}, this.value)">${planTexto}</textarea>
        </div>
        <div class="grid-tareas">${cuadrosHTML}</div>
      </div>`;
  });

  guardarEstado();
}

function guardarPlanEvaluacion(matId, textoPlan) {
  const mat = materias.find((m) => m.id === matId);
  if (!mat) return;
  mat.planEvaluacion = textoPlan.trim();
  guardarEstado();
}

function aplicarPlanATareas(matId) {
  const mat = materias.find((m) => m.id === matId);
  if (!mat) return;

  const campo = document.getElementById(`plan-${matId}`);
  const texto = (campo ? campo.value : mat.planEvaluacion || "").trim();
  mat.planEvaluacion = texto;

  if (!texto) {
    actualizarRobot("mal", `No escribiste plan de evaluación para ${mat.nombre}.`);
    return alert("Escribe primero el plan de evaluación o temas del profesor.");
  }

  const puntos = texto
    .split(/[\n,;•-]+/)
    .map((p) => p.replace(/^\d+[\).\s-]*/, "").trim())
    .filter(Boolean);

  for (let i = 0; i < 6; i++) {
    if (puntos[i] && !mat.tareas[i]) {
      mat.tareas[i] = {
        consigna: puntos[i],
        consignaBase: puntos[i],
        resolucion: "",
        resolucionBase: "",
        resumen: "",
        resumenBase: ""
      };
    }
  }

  renderizarMaterias();
  actualizarRobot("bien", `Plan de ${mat.nombre} cargado en los cuadros de tareas.`);
}

function agregarMateria() {
  const input = document.getElementById("nueva-materia");
  const nombre = input.value.trim();
  if (!nombre) return;
  materias.push({
    id: Date.now(),
    nombre,
    planEvaluacion: "",
    tareas: Array(6).fill(null)
  });
  input.value = "";
  renderizarMaterias();
  actualizarRobot("bien", `Agregaste la materia "${nombre}". ¡Buen inicio!`);
}

function abrirTarea(matId, idx) {
  limpiarTareasVencidas24h();
  const t = getT();
  materiaActivaId = matId;
  tareaActivaIndex = idx;
  videosVistos.clear();

  const mat = materias.find((m) => m.id === matId);
  if (!mat) return;
  const tarea = mat.tareas[idx];

  document.getElementById("modal-titulo").innerText = `${mat.nombre} — ${t.tareaLabel} ${idx + 1}`;

  const closeBtn = document.querySelector("#modal-tarea .close");
  if (closeBtn) {
    closeBtn.innerText = t.btnVolverMaterias;
    closeBtn.style.fontSize = "0.85rem";
    closeBtn.style.border = "1px solid var(--border)";
    closeBtn.style.padding = "6px 10px";
    closeBtn.style.borderRadius = "6px";
  }

  const consignaInput = document.getElementById("input-consigna");
  consignaInput.value = tarea ? tarea.consigna : "";

  let guiaPregunta = document.getElementById("guia-pregunta-tarea");
  if (!guiaPregunta) {
    guiaPregunta = document.createElement("p");
    guiaPregunta.id = "guia-pregunta-tarea";
    guiaPregunta.className = "status-badge";
    consignaInput.parentNode.insertBefore(guiaPregunta, consignaInput.previousElementSibling);
  }
  guiaPregunta.innerText = t.preguntaQueResolver;

  document.getElementById("pregunta-pdf-box").classList.add("hidden");

  if (tarea && tarea.resolucion) {
    document.getElementById("respuesta-ia-box").classList.remove("hidden");
    document.getElementById("texto-resolucion-ia").value = tarea.resolucion;
  } else {
    document.getElementById("respuesta-ia-box").classList.add("hidden");
    document.getElementById("texto-resolucion-ia").value = "";
  }

  if (tarea && tarea.resumen) {
    document.getElementById("resultado-tarea").classList.remove("hidden");
    document.getElementById("texto-pdf").value = tarea.resumen;
    prepararDosVideos(mat.nombre, tarea.consigna);
  } else {
    document.getElementById("resultado-tarea").classList.add("hidden");
  }

  actualizarBotonDescarga();
  document.getElementById("modal-tarea").classList.remove("hidden");
}

function cerrarModal() {
  document.getElementById("modal-tarea").classList.add("hidden");
}

function responderConsultaReal(consulta, materiaNombre = "Estudio") {
  const texto = consulta.toLowerCase();

  if (texto.includes("to be")) {
    return [
      `Verbo "to be" (${materiaNombre}):`,
      "• Presente: I am (soy/estoy), You/We/They are (eres/somos/son/están), He/She/It is (es/está).",
      "• Afirmativa: Sujeto + am/is/are + complemento. Ej.: 'She is my sister.'",
      "• Negativa: Sujeto + am not / isn't / aren't + complemento. Ej.: 'They aren't at home.'",
      "• Pregunta: Am/Is/Are + sujeto + complemento? Ej.: 'Are you ready?'"
    ].join("\n");
  }

  if (texto.includes("cobertura") || texto.includes("cobertura de la tierra") || texto.includes("land cover")) {
    return [
      "Evolución de la cobertura de la tierra:",
      "• Es cómo ha cambiado la superficie terrestre con el tiempo (bosques, sabanas, suelos desnudos, cuerpos de agua, zonas agrícolas y ciudades).",
      "• Factores naturales: cambios climáticos de largo plazo, glaciaciones, erupciones volcánicas o dinámica de ríos y costas.",
      "• Factores humanos: expansión agrícola y ganadera, deforestación, urbanización, minería y restauración/reforestación.",
      "• ¿Por qué importa? Afecta la biodiversidad, el ciclo del agua, la temperatura local y el almacenamiento de carbono."
    ].join("\n");
  }

  if (texto.includes("fotosintesis") || texto.includes("fotosíntesis")) {
    return [
      "Fotosíntesis:",
      "• Proceso por el cual plantas, algas y algunas bacterias usan luz solar, agua y dióxido de carbono (CO₂) para producir glucosa (energía) y liberar oxígeno (O₂).",
      "• Ocurre principalmente en los cloroplastos de las hojas, gracias a la clorofila."
    ].join("\n");
  }

  const ecuacionMatch = texto.match(/(-?\d+)\s*x\s*([+-]\s*\d+)?\s*=\s*(-?\d+)/);
  if (ecuacionMatch) {
    const a = Number(ecuacionMatch[1]);
    const b = ecuacionMatch[2] ? Number(ecuacionMatch[2].replace(/\s+/g, "")) : 0;
    const c = Number(ecuacionMatch[3]);
    if (a !== 0) {
      const x = (c - b) / a;
      return [
        `Ecuación: ${consulta}`,
        `1. Restamos/sumamos el término independiente (${b}) al otro lado: ${a}x = ${c - b}`,
        `2. Dividimos entre ${a}: x = ${x}`
      ].join("\n");
    }
  }

  if (texto.includes("trabajo") || texto.includes("empleo") || texto.includes("cv") || texto.includes("entrevista")) {
    return [
      "Para buscar trabajo sin dispersarte:",
      "• Resume en 3 líneas qué sabes hacer y qué herramientas manejas.",
      "• Adapta tu mensaje o CV al puesto (remoto, práctica o freelance) en vez de enviar lo mismo a todos.",
      "• Prepara 2 ejemplos reales de problemas que ya resolviste y haz seguimiento educado."
    ].join("\n");
  }

  if (texto.includes("amigo") || texto.includes("amistad") || texto.includes("pareja") || texto.includes("relacion")) {
    return [
      "Cuando algo te pesa en una amistad o relación:",
      "• Separa los hechos de lo que estás suponiendo antes de hablar.",
      "• Di cómo te sentiste en primera persona y qué necesitas de forma concreta.",
      "• Si la otra persona evade o no hay reciprocidad, observa los límites que te toca poner."
    ].join("\n");
  }

  return `Aún no tengo una respuesta guardada sobre "${consulta}" sin inventar datos. Indica un tema específico (como "verbo to be", "cobertura de la tierra", "fotosíntesis" o una ecuación con x) para darte una explicación directa.`;
}

function rechazarPDF() {
  const consigna = document.getElementById("input-consigna").value.trim();
  const resolucion = document.getElementById("texto-resolucion-ia").value.trim();
  const mat = materias.find((m) => m.id === materiaActivaId);
  const previa = mat.tareas[tareaActivaIndex];

  mat.tareas[tareaActivaIndex] = {
    consigna,
    consignaBase: previa?.consignaBase || limpiarPrefijoIdiomaViejo(consigna),
    resolucion,
    resolucionBase: previa?.resolucionBase || limpiarPrefijoIdiomaViejo(resolucion),
    resumen: previa?.resumen || "",
    resumenBase: previa?.resumenBase || ""
  };
  document.getElementById("pregunta-pdf-box").classList.add("hidden");
  renderizarMaterias();
}

function generarResumenPDF() {
  const consigna = document.getElementById("input-consigna").value.trim();
  const resolucion = document.getElementById("texto-resolucion-ia").value.trim();
  const mat = materias.find((m) => m.id === materiaActivaId);

  const resumen = [
    "[RESUMEN_PARA_IA_Y_ESTUDIO]",
    `Materia: ${mat.nombre}`,
    `Tarea: ${tareaActivaIndex + 1}`,
    `Tema / Pregunta: ${consigna}`,
    "",
    "Contenido:",
    resolucion
  ].join("\n");

  mat.tareas[tareaActivaIndex] = {
    consigna,
    consignaBase: limpiarPrefijoIdiomaViejo(consigna),
    resolucion,
    resolucionBase: limpiarPrefijoIdiomaViejo(resolucion),
    resumen,
    resumenBase: limpiarPrefijoIdiomaViejo(resumen)
  };
  document.getElementById("pregunta-pdf-box").classList.add("hidden");
  document.getElementById("resultado-tarea").classList.remove("hidden");
  document.getElementById("texto-pdf").value = resumen;

  prepararDosVideos(mat.nombre, consigna);
  actualizarBotonDescarga();
  renderizarMaterias();
  actualizarRobot("bien", `Resumen guardado para ${mat.nombre}. Ya puedes descargar el PDF.`);
}

function prepararDosVideos(materiaNombre, tema) {
  videosVistos.clear();
  actualizarBotonDescarga();

  const prefijoIdioma = idiomaActual.split("-")[0];
  const pista = ETIQUETAS_VIDEOS[idiomaActual] || "explanation summary";
  const query = encodeURIComponent(`${materiaNombre} ${tema} ${pista}`);

  document.getElementById("lista-videos").innerHTML = `
    <a id="vid-1" href="https://www.youtube.com/results?search_query=${query}+1&hl=${prefijoIdioma}" target="_blank" rel="noopener noreferrer" onclick="marcarVideoVisto(1)">
      Video 1: ${tema}
    </a>
    <a id="vid-2" href="https://www.youtube.com/results?search_query=${query}+2&hl=${prefijoIdioma}" target="_blank" rel="noopener noreferrer" onclick="marcarVideoVisto(2)">
      Video 2: ${tema}
    </a>
  `;
}

function marcarVideoVisto(num) {
  videosVistos.add(num);
  const el = document.getElementById(`vid-${num}`);
  if (el && !el.innerText.startsWith("✓ ")) {
    el.innerText = "✓ " + el.innerText;
  }
  actualizarBotonDescarga();
}

function actualizarBotonDescarga() {
  const t = getT();
  const btn = document.getElementById("btn-descargar-pdf");
  if (!btn) return;
  btn.disabled = false;
  btn.classList.remove("bloqueado");
  btn.innerText = t.btnDescargarListo;
}

const TIEMPO_EXPIRACION_PDF_MS = 24 * 60 * 60 * 1000;

function limpiarTareasVencidas24h() {
  if (!Array.isArray(materias)) return false;
  const ahora = Date.now();
  let huboCambios = false;

  materias.forEach((mat) => {
    if (!Array.isArray(mat.tareas)) return;
    mat.tareas.forEach((tarea, idx) => {
      if (tarea && typeof tarea.descargadoEn === "number") {
        if (ahora - tarea.descargadoEn >= TIEMPO_EXPIRACION_PDF_MS) {
          mat.tareas[idx] = null;
          huboCambios = true;
        }
      }
    });
  });

  if (huboCambios) guardarEstado();
  return huboCambios;
}

function descargarPDF() {
  const textoPdf =
    document.getElementById("texto-pdf")?.value ||
    document.getElementById("texto-resolucion-ia")?.value ||
    "";
  const { jsPDF } = window.jspdf || {};
  if (jsPDF) {
    const doc = new jsPDF();
    const lineas = doc.splitTextToSize(textoPdf, 180);
    doc.text(lineas, 15, 20);
    doc.save(`Resumen_Tarea_${(tareaActivaIndex ?? 0) + 1}.pdf`);
  }

  const mat = materias.find((m) => m.id === materiaActivaId);
  if (mat && Array.isArray(mat.tareas) && tareaActivaIndex !== null) {
    const actual = mat.tareas[tareaActivaIndex] || {
      consigna: document.getElementById("input-consigna")?.value.trim() || "",
      resolucion: document.getElementById("texto-resolucion-ia")?.value.trim() || "",
      resumen: textoPdf.trim()
    };
    mat.tareas[tareaActivaIndex] = {
      ...actual,
      descargadoEn: Date.now()
    };
    guardarEstado();
  }

  actualizarRobot("bien", "¡PDF descargado! En 24 horas se limpiará este cuadro automáticamente.");
}

async function retomarDesdePDF(event) {
  const archivo = event.target.files[0];
  if (!archivo || !window.pdfjsLib) return;

  const buffer = await archivo.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  let texto = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    texto += content.items.map((item) => item.str).join(" ") + "\n";
  }

  document.getElementById("texto-pdf").value = texto.trim();
  document.getElementById("resultado-tarea").classList.remove("hidden");
  actualizarBotonDescarga();
  actualizarRobot("bien", "¡Tarea retomada desde tu PDF!");
}

let bloquesGuion = [];
let indiceActual = 0;
let ultimaFrase = "";
let timerSesion = null;
let segundosRestantes = DURACION_SESION_SEG;
let iaHablandoEnVoz = false;
let respondiendoEnVivo = false;

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const reconocimiento = SpeechRecognition ? new SpeechRecognition() : null;

function actualizarBannerPrueba() {
  normalizarAccesoVozDiario();
  const t = getT();
  const banner = document.getElementById("info-prueba");
  if (!banner) return;

  if (typeof esCuentaCreadora === "function" && esCuentaCreadora()) {
    banner.innerText = "Cuenta de creadora activa: sesiones de voz ilimitadas y sin cobro.";
    return;
  }

  if (accesoVoz.planActivo) {
    banner.innerText = t.bannerPlan(accesoVoz.planActivo);
    return;
  }

  if (accesoVoz.sesionesUsadas < MAX_SESIONES_GRATIS) {
    const sesionesRestantes = Math.max(0, MAX_SESIONES_GRATIS - accesoVoz.sesionesUsadas);
    banner.innerText = t.bannerGratis(sesionesRestantes, MAX_SESIONES_GRATIS);
  } else {
    const restHoy = Math.max(0, MAX_SESIONES_DIARIAS_POST_GRATIS - (accesoVoz.sesionesHoyPostGratis || 0));
    banner.innerText = t.bannerDiaria(restHoy);
  }
}

function puedeUsarVoz() {
  normalizarAccesoVozDiario();
  if (typeof esCuentaCreadora === "function" && esCuentaCreadora()) return true;
  if (accesoVoz.planActivo) return true;
  if (accesoVoz.sesionesUsadas < MAX_SESIONES_GRATIS) return true;
  return (accesoVoz.sesionesHoyPostGratis || 0) < MAX_SESIONES_DIARIAS_POST_GRATIS;
}

function hablar(texto, alTerminar = null) {
  const limpio = limpiarMarkdownPlano(texto || "").trim();
  if (!limpio) {
    if (typeof alTerminar === "function") alTerminar();
    return;
  }

  window.speechSynthesis.cancel();
  iaHablandoEnVoz = true;
  if (reconocimiento) {
    try { reconocimiento.stop(); } catch (e) {}
  }

  const u = new SpeechSynthesisUtterance(limpio);
  u.lang = idiomaActual;

  const finalizarVoz = () => {
    iaHablandoEnVoz = false;
    if (reconocimiento && timerSesion) {
      try {
        reconocimiento.lang = idiomaActual;
        reconocimiento.start();
      } catch (e) {}
    }
    if (typeof alTerminar === "function") alTerminar();
  };

  u.onend = finalizarVoz;
  u.onerror = finalizarVoz;
  window.speechSynthesis.speak(u);
}

function esPreguntaODebate(frase) {
  const f = (frase || "").trim().toLowerCase();
  if (!f) return false;
  if (f.includes("?")) return true;
  return /^(qu[eé]|por qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|cu[aá]l|qui[eé]n|es cierto|no es cierto|pero|en cambio|sin embargo|y si|o sea|t[uú] dices|dicen que)\b/.test(f);
}

async function generarApoyoEnVivo(fraseEscuchada) {
  const contextoGuion = bloquesGuion.join(" ").slice(0, 800);
  const promptVivo = [
    `Estás asistiendo en vivo a un estudiante en una exposición o debate. Idioma de respuesta: ${idiomaActual}.`,
    contextoGuion ? `Tema/guion del estudiante: ${contextoGuion}` : "",
    `Lo que acaban de decir o preguntar en vivo: "${fraseEscuchada}".`,
    "Responde en máximo 2 o 3 frases cortas, claras y naturales para decir en voz alta:",
    "1) Si es una afirmación o debate, reconoce brevemente lo que sí es cierto y da el argumento o matiz clave para responder.",
    "2) Si es una pregunta, da la respuesta directa y útil al momento.",
    "Sin asteriscos (*), sin almohadillas (#) ni viñetas."
  ].filter(Boolean).join("\n");

  try {
    const respIA = limpiarMarkdownPlano(await consultarIA(promptVivo));
    if (respIA && respIA.trim()) return respIA.trim();
  } catch (err) {}

  const base = responderConsultaReal(fraseEscuchada, "Exposición / Debate");
  if (idiomaActual === "es-ES") return base;
  return limpiarMarkdownPlano(await traducirConServicioGratuito(base, idiomaActual));
}

if (reconocimiento) {
  reconocimiento.continuous = true;
  reconocimiento.interimResults = false;

  reconocimiento.onresult = async (e) => {
    if (iaHablandoEnVoz || respondiendoEnVivo) return;

    const dicho = e.results[e.results.length - 1][0].transcript.trim();
    const dichoNorm = dicho.toLowerCase();
    if (!dichoNorm) return;

    const estadoEl = document.getElementById("estado-voz");

    if (esPreguntaODebate(dichoNorm)) {
      respondiendoEnVivo = true;
      if (estadoEl) estadoEl.innerText = `Apoyo en vivo para: "${dicho.slice(0, 45)}"...`;
      actualizarRobot("bien", "Escuché una pregunta o argumento: preparando respuesta rápida...");

      const apoyo = await generarApoyoEnVivo(dicho);
      respondiendoEnVivo = false;

      if (estadoEl) estadoEl.innerText = `Sugerencia: ${apoyo.slice(0, 90)}`;
      hablar(apoyo);
      ultimaFrase = dichoNorm;
      return;
    }

    if (dichoNorm === ultimaFrase && dichoNorm.length > 3) {
      indiceActual = Math.max(0, indiceActual - 1);
      if (estadoEl) estadoEl.innerText = "Repetición detectada: retrocediendo...";
      actualizarRobot("mal", "Repetiste dos veces la frase, vas un poco trabado. Retrocedemos un punto.");
      hablar("Retomamos: " + bloquesGuion[indiceActual]);
    } else {
      indiceActual++;
      if (indiceActual < bloquesGuion.length) {
        actualizarRobot("bien", `¡Vas bien! Avanzando al punto ${indiceActual + 1} de ${bloquesGuion.length}.`);
        hablar(bloquesGuion[indiceActual]);
      } else {
        actualizarRobot("bien", "¡Terminaste todo tu guion sin trabarte! Excelente exposición.");
      }
    }
    ultimaFrase = dichoNorm;
  };
}

function iniciarSesionVoz() {
  normalizarAccesoVozDiario();
  const esCreadora = typeof esCuentaCreadora === "function" && esCuentaCreadora();

  if (!puedeUsarVoz()) {
    document.getElementById("planes-box").classList.remove("hidden");
    document.getElementById("estado-voz").innerText = "Límite diario alcanzado (1 sesión de 5 min).";
    actualizarRobot("mal", "Ya usaste tus 10 sesiones gratis y tu 1 sesión diaria de 5 min. Vuelve mañana o elige un plan.");
    return;
  }

  const texto = document.getElementById("guion-expo").value.trim();
  bloquesGuion = texto.split(/[.!\n]+/).map((f) => f.trim()).filter(Boolean);
  if (!bloquesGuion.length) {
    actualizarRobot("mal", "No pegaste ningún guion todavía. Escribe tu texto antes de iniciar.");
    return alert("Pega primero un guion para dictar.");
  }

  if (!esCreadora && !accesoVoz.planActivo) {
    if (accesoVoz.sesionesUsadas < MAX_SESIONES_GRATIS) {
      accesoVoz.sesionesUsadas += 1;
    } else {
      accesoVoz.sesionesHoyPostGratis = (accesoVoz.sesionesHoyPostGratis || 0) + 1;
    }
    guardarEstado();
    actualizarBannerPrueba();
  }

  indiceActual = 0;
  ultimaFrase = "";
  iaHablandoEnVoz = false;
  respondiendoEnVivo = false;
  segundosRestantes = DURACION_SESION_SEG;

  if (reconocimiento) {
    reconocimiento.lang = idiomaActual;
    try { reconocimiento.start(); } catch (e) {}
  }

  hablar(bloquesGuion[0]);
  actualizarRobot("bien", "¡Arrancamos! Te apoyo con el guion, preguntas y debates.");

  clearInterval(timerSesion);
  timerSesion = setInterval(() => {
    segundosRestantes--;
    const min = String(Math.floor(segundosRestantes / 60)).padStart(2, "0");
    const seg = String(segundosRestantes % 60).padStart(2, "0");
    const estadoEl = document.getElementById("estado-voz");
    if (estadoEl && !respondiendoEnVivo) {
      estadoEl.innerText = `Sesión activa — Tiempo restante: ${min}:${seg}`;
    }

    if (segundosRestantes <= 0) {
      detenerSesionVoz("Se cumplieron los 5 minutos de la sesión.");
      if (!puedeUsarVoz()) {
        document.getElementById("planes-box").classList.remove("hidden");
      }
    }
  }, 1000);
}

function detenerSesionVoz(motivo = "Detenido") {
  clearInterval(timerSesion);
  timerSesion = null;
  iaHablandoEnVoz = false;
  respondiendoEnVivo = false;
  window.speechSynthesis.cancel();
  if (reconocimiento) {
    try { reconocimiento.stop(); } catch (e) {}
  }
  const estadoEl = document.getElementById("estado-voz");
  if (estadoEl) estadoEl.innerText = `Estado: ${motivo}`;
}

function seleccionarMetodoPago(nombrePlan) {
  planSeleccionadoPago = nombrePlan;
  const caja = document.getElementById("detalle-pago-box");
  const resumen = document.getElementById("resumen-plan-elegido");
  if (resumen) resumen.innerHTML = `<strong>Plan seleccionado:</strong> ${nombrePlan}`;
  if (caja) caja.classList.remove("hidden");
}

function mostrarDatosMetodo(metodo) {
  const box = document.getElementById("datos-metodo-pago");
  if (!box) return;
  if (metodo === "binance") {
    box.innerText = "Binance Pay: Envía el monto exacto por Binance Pay ID y pega aquí tu ID de orden.";
  } else {
    box.innerText = "Pago Móvil: Realiza la transferencia y pega aquí el número de referencia.";
  }
}

function confirmarPagoManual() {
  const refInput = document.getElementById("referencia-pago");
  const ref = (refInput ? refInput.value : "").trim();
  if (!ref) {
    return alert("Escribe el número de referencia o ID de orden para confirmar.");
  }
  if (planSeleccionadoPago.includes("$1.00")) {
    desbloquearColores();
  } else {
    simularCompra(planSeleccionadoPago || "Plan activo");
  }
  if (refInput) refInput.value = "";
}

function simularCompra(nombrePlan) {
  accesoVoz.planActivo = nombrePlan;
  guardarEstado();
  actualizarBannerPrueba();
  document.getElementById("planes-box").classList.add("hidden");
  document.getElementById("estado-voz").innerText = `Plan activado: ${nombrePlan}`;
  actualizarRobot("bien", `¡Plan ${nombrePlan} activado! Ya puedes seguir ensayando.`);
}

const apiModal = document.getElementById("api-modal");

function abrirModalApi() {
  cerrarMenuPrincipal();
  if (!apiModal) return;
  const savedKeys = JSON.parse(localStorage.getItem("studymate_api_keys") || "{}");
  const elGem = document.getElementById("key-gemini");
  const elGroq = document.getElementById("key-groq");
  const elOr = document.getElementById("key-openrouter");
  if (elGem) elGem.value = savedKeys.gemini || "";
  if (elGroq) elGroq.value = savedKeys.groq || "";
  if (elOr) elOr.value = savedKeys.openrouter || "";
  apiModal.classList.remove("hidden");
}

function cerrarModalApi() {
  if (apiModal) apiModal.classList.add("hidden");
}

function guardarApiKeys() {
  const keys = {
    gemini: (document.getElementById("key-gemini")?.value || "").trim(),
    groq: (document.getElementById("key-groq")?.value || "").trim(),
    openrouter: (document.getElementById("key-openrouter")?.value || "").trim()
  };
  localStorage.setItem("studymate_api_keys", JSON.stringify(keys));
  cerrarModalApi();
  alert("Claves guardadas correctamente en este navegador.");
}

async function consultarIA(promptUsuario) {
  const keys = JSON.parse(localStorage.getItem("studymate_api_keys") || "{}");

  if (!keys.gemini && !keys.groq && !keys.openrouter) {
    abrirModalApi();
    throw new Error('Configura al menos una clave API gratuita en "⚙ Claves IA".');
  }

  if (keys.gemini) {
    const modelosGemini = ["gemini-flash-latest", "gemini-2.0-flash"];
    for (const modelo of modelosGemini) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${encodeURIComponent(keys.gemini)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptUsuario }] }]
            })
          }
        );
        if (res.ok) {
          const data = await res.json();
          const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (texto) return texto;
        }
      } catch (err) {}
    }
  }

  if (keys.groq) {
    try {
      const esMistral = keys.groq.startsWith("ms-") || keys.groq.length < 40;
      const url = esMistral
        ? "https://api.mistral.ai/v1/chat/completions"
        : "https://api.groq.com/openai/v1/chat/completions";
      const modelo = esMistral ? "mistral-small-latest" : "llama-3.3-70b-versatile";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${keys.groq}`
        },
        body: JSON.stringify({
          model: modelo,
          messages: [{ role: "user", content: promptUsuario }]
        })
      });
      if (res.ok) {
        const data = await res.json();
        const texto = data?.choices?.[0]?.message?.content;
        if (texto) return texto;
      }
    } catch (err) {}
  }

  if (keys.openrouter) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${keys.openrouter}`
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct:free",
          messages: [{ role: "user", content: promptUsuario }]
        })
      });
      if (res.ok) {
        const data = await res.json();
        const texto = data?.choices?.[0]?.message?.content;
        if (texto) return texto;
      }
    } catch (err) {}
  }

  throw new Error("Ninguna clave respondió correctamente. Verifica tus claves o tu conexión.");
}

function limpiarMarkdownPlano(texto) {
  return String(texto || "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/\*+/g, "")
    .replace(/^\s*#{1,6}\s*/gm, "")
    .replace(/^\s*---+\s*$/gm, "")
    .replace(/\|/g, " ")
    .replace(/^\s*:?-+:?\s*$/gm, "");
}

async function iaResolverYpreguntarPDF() {
  const consignaEl = document.getElementById("input-consigna");
  const consigna = consignaEl ? consignaEl.value.trim() : "";
  if (!consigna) {
    actualizarRobot("mal", "Escribe primero tu pregunta o el tema de la tarea.");
    return alert("Escribe primero lo que vamos a resolver en esta tarea.");
  }

  const mat = materias.find((m) => m.id === materiaActivaId) || { nombre: "Estudio", tareas: [] };
  const cajaRespuesta = document.getElementById("respuesta-ia-box");
  const textareaResolucion = document.getElementById("texto-resolucion-ia");
  const cajaPreguntaPDF = document.getElementById("pregunta-pdf-box");
  const textoPregunta = document.getElementById("texto-pregunta-ia");

  if (cajaRespuesta) cajaRespuesta.classList.remove("hidden");
  if (textareaResolucion) textareaResolucion.value = "Resolviendo con IA...";

  let resolucion = "";
  try {
    const promptTarea = `Materia: ${mat.nombre}. Resuelve y explica de forma clara, ordenada y en el idioma (${idiomaActual}) esta tarea:\n\n${consigna}\n\nResponde en texto plano sin usar asteriscos (*), negritas, almohadillas (#) ni tablas con barras (|).`;
    resolucion = limpiarMarkdownPlano(await consultarIA(promptTarea));
  } catch (err) {
    const baseLocal = responderConsultaReal(consigna, mat.nombre);
    resolucion = limpiarMarkdownPlano(
      idiomaActual === "es-ES"
        ? baseLocal
        : await traducirConServicioGratuito(baseLocal, idiomaActual)
    );
  }

  if (textareaResolucion) textareaResolucion.value = resolucion;

  if (Array.isArray(mat.tareas) && tareaActivaIndex !== null) {
    const baseConsigna = limpiarPrefijoIdiomaViejo(consigna);
    const baseResolucion = limpiarPrefijoIdiomaViejo(resolucion);
    if (!mat.tareas[tareaActivaIndex]) {
      mat.tareas[tareaActivaIndex] = {
        consigna,
        consignaBase: baseConsigna,
        resolucion,
        resolucionBase: baseResolucion,
        resumen: "",
        resumenBase: ""
      };
    } else {
      mat.tareas[tareaActivaIndex].consigna = consigna;
      mat.tareas[tareaActivaIndex].consignaBase = baseConsigna;
      mat.tareas[tareaActivaIndex].resolucion = resolucion;
      mat.tareas[tareaActivaIndex].resolucionBase = baseResolucion;
    }
  }

  if (textoPregunta) {
    const preg = `IA: Terminamos este punto de ${mat.nombre}. ¿Quieres que haga un PDF resumen y lo guarde para ti y para retomar luego?`;
    textoPregunta.innerText =
      idiomaActual === "es-ES" ? preg : await traducirTextoAlIdiomaDestino(preg, idiomaActual);
  }
  if (cajaPreguntaPDF) cajaPreguntaPDF.classList.remove("hidden");

  renderizarMaterias();
  actualizarRobot("bien", `¡Listo! Ya trabajamos "${consigna}" en ${mat.nombre}.`);
}

const CLAVE_CHATS_STORAGE = "studymate_chats_v1";
const CLAVE_ARTE_STORAGE = "studymate_arte_v1";

function cargarEstadoArte() {
  try {
    const saved = JSON.parse(localStorage.getItem(CLAVE_ARTE_STORAGE) || "null");
    if (saved && typeof saved === "object") {
      return {
        personaje: ["robot", "nino", "nina"].includes(saved.personaje) ? saved.personaje : "robot"
      };
    }
  } catch (e) {}
  return { personaje: "robot" };
}

let estadoArte = cargarEstadoArte();

function guardarEstadoArte() {
  localStorage.setItem(CLAVE_ARTE_STORAGE, JSON.stringify(estadoArte));
}

function seleccionarPersonajeArte(personaje) {
  const t = getT();
  if (!["robot", "nino", "nina"].includes(personaje)) return;

  if (personaje !== "robot" && !tienePackColores()) {
    abrirFlujoPagoPackColores();
    actualizarRobot("mal", "El pack de personajes extra (Niño / Niña) cuesta $1.00. Actívalo para usarlo.");
    return;
  }

  estadoArte.personaje = personaje;
  guardarEstadoArte();
  renderizarUIArte();

  aplicarCaraPersonaje(obtenerPersonajeElegido(), emocionePersonajeActual);

  const etiquetas = {
    robot: t.personajeRobot || "Robot",
    nino: t.personajeNino || "Niño",
    nina: t.personajeNina || "Niña"
  };

  traducirFraseWidget("cambio_personaje", `Acompañante cambiado a: ${etiquetas[personaje]}.`, (msg) => {
    actualizarRobot("bien", msg);
  });
}

function renderizarUIArte() {
  const t = getT();
  const etiquetasPersonaje = {
    robot: t.personajeRobot || "Robot",
    nino: t.personajeNino || "Niño",
    nina: t.personajeNina || "Niña"
  };

  document.querySelectorAll("#arte-personajes .arte-opcion").forEach((btn) => {
    const tipo = btn.dataset.personaje;
    btn.classList.toggle("active", tipo === estadoArte.personaje);
    const span = btn.querySelector("span");
    if (span && tipo && etiquetasPersonaje[tipo]) {
      span.innerText = etiquetasPersonaje[tipo];
    }
  });

  const notaPack = document.getElementById("arte-estado-pack");
  if (notaPack) {
    notaPack.innerText = tienePackColores() ? t.artePackActivo : t.artePackLibre;
  }
}

function aplicarArteAlCargar() {
  aplicarCaraPersonaje(obtenerPersonajeElegido(), emocionePersonajeActual);
  renderizarUIArte();
}

function crearMensajeBienvenidaChat() {
  const t = typeof getT === "function" ? getT() : {};
  return t.msgBienvenidaChat || "Escribe una pregunta concreta de estudio.";
}

function cargarEstadoChats() {
  try {
    const raw = JSON.parse(localStorage.getItem(CLAVE_CHATS_STORAGE) || "null");
    if (raw && Array.isArray(raw.chats) && raw.chats.length > 0) {
      const activaValida = raw.chats.some((c) => c.id === raw.activoId)
        ? raw.activoId
        : raw.chats[0].id;
      return { chats: raw.chats, activoId: activaValida };
    }
  } catch (e) {}

  const primerId = "chat_" + Date.now();
  return {
    activoId: primerId,
    chats: [
      {
        id: primerId,
        titulo: "Chat 1",
        tituloBase: "Chat 1",
        mensajes: [{ rol: "ia", texto: crearMensajeBienvenidaChat(), inicial: true }]
      }
    ]
  };
}

let estadoChats = cargarEstadoChats();

function guardarEstadoChats() {
  localStorage.setItem(CLAVE_CHATS_STORAGE, JSON.stringify(estadoChats));
}

function obtenerChatActivo() {
  return estadoChats.chats.find((c) => c.id === estadoChats.activoId) || estadoChats.chats[0];
}

function crearNuevoChat() {
  const numero = estadoChats.chats.length + 1;
  const nuevoId = "chat_" + Date.now() + "_" + Math.floor(Math.random() * 100);
  const nuevoChat = {
    id: nuevoId,
    titulo: `Chat ${numero}`,
    tituloBase: `Chat ${numero}`,
    mensajes: [{ rol: "ia", texto: crearMensajeBienvenidaChat(), inicial: true }]
  };
  estadoChats.chats.push(nuevoChat);
  estadoChats.activoId = nuevoId;
  guardarEstadoChats();
  renderizarPestanasChat();
  renderizarMensajesChatActivo();
}

function seleccionarChat(idChat) {
  if (!estadoChats.chats.some((c) => c.id === idChat)) return;
  estadoChats.activoId = idChat;
  guardarEstadoChats();
  cerrarListaHistorialChats();
  renderizarPestanasChat();
  renderizarMensajesChatActivo();
}

function alternarListaHistorialChats() {
  const panel = document.getElementById("panel-historial-chats");
  const btn = document.getElementById("btn-historial-chats");
  if (!panel) return;

  const estaOculto = panel.classList.contains("hidden");
  if (estaOculto) {
    renderizarPestanasChat();
    panel.classList.remove("hidden");
    if (btn) btn.setAttribute("aria-expanded", "true");
  } else {
    cerrarListaHistorialChats();
  }
}

function cerrarListaHistorialChats() {
  const panel = document.getElementById("panel-historial-chats");
  const btn = document.getElementById("btn-historial-chats");
  if (panel) panel.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function eliminarChat(event, idChat) {
  event.stopPropagation();
  if (estadoChats.chats.length <= 1) {
    estadoChats.chats[0].mensajes = [
      { rol: "ia", texto: crearMensajeBienvenidaChat(), inicial: true }
    ];
    estadoChats.chats[0].titulo = "Chat 1";
    estadoChats.chats[0].tituloBase = "Chat 1";
    guardarEstadoChats();
    renderizarPestanasChat();
    renderizarMensajesChatActivo();
    return;
  }

  estadoChats.chats = estadoChats.chats.filter((c) => c.id !== idChat);
  if (estadoChats.activoId === idChat) {
    estadoChats.activoId = estadoChats.chats[0].id;
  }
  guardarEstadoChats();
  renderizarPestanasChat();
  renderizarMensajesChatActivo();
}

function renderizarPestanasChat() {
  const contenedorTabs = document.getElementById("chat-tabs-lista");
  if (!contenedorTabs) return;

  contenedorTabs.innerHTML = "";
  estadoChats.chats.forEach((chat, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = `chat-tab${chat.id === estadoChats.activoId ? " active" : ""}`;
    tab.onclick = () => seleccionarChat(chat.id);

    const etiqueta = document.createElement("span");
    etiqueta.className = "chat-tab-titulo";
    etiqueta.innerText = limpiarPrefijoIdiomaViejo(chat.titulo) || `Chat ${idx + 1}`;
    tab.appendChild(etiqueta);

    const btnCerrar = document.createElement("button");
    btnCerrar.type = "button";
    btnCerrar.className = "chat-tab-close";
    btnCerrar.title = "Cerrar pestaña";
    btnCerrar.innerHTML = "&times;";
    btnCerrar.onclick = (ev) => eliminarChat(ev, chat.id);
    tab.appendChild(btnCerrar);

    contenedorTabs.appendChild(tab);
  });
}

function renderizarMensajesChatActivo() {
  const box = document.getElementById("chat-box");
  const chat = obtenerChatActivo();
  if (!box || !chat) return;

  box.innerHTML = "";
  chat.mensajes.forEach((m) => {
    const burbuja = document.createElement("div");
    if (m.rol === "user") {
      burbuja.className = "msg-user";
      burbuja.innerText = limpiarPrefijoIdiomaViejo(m.texto);
    } else {
      burbuja.className = "msg-ia";
      burbuja.style.whiteSpace = "pre-line";
      burbuja.innerText = limpiarPrefijoIdiomaViejo(m.texto);
      if (m.inicial) burbuja.dataset.inicial = "1";
    }
    box.appendChild(burbuja);
  });

  box.scrollTop = box.scrollHeight;
}

async function enviarChat() {
  const t = getT();
  const input = document.getElementById("user-msg");
  const box = document.getElementById("chat-box");
  const chat = obtenerChatActivo();
  if (!input || !box || !chat) return;

  const msg = input.value.trim();
  if (!msg) return;

  const tieneMensajesUsuario = chat.mensajes.some((m) => m.rol === "user");
  if (!tieneMensajesUsuario) {
    const tituloCorto = msg.length > 22 ? msg.slice(0, 22).trim() + "..." : msg;
    chat.titulo = tituloCorto;
    chat.tituloBase = limpiarPrefijoIdiomaViejo(tituloCorto);
  }

  chat.mensajes.push({
    rol: "user",
    texto: msg,
    textoBase: limpiarPrefijoIdiomaViejo(msg)
  });
  guardarEstadoChats();
  input.value = "";
  renderizarPestanasChat();
  renderizarMensajesChatActivo();

  const pre = document.createElement("div");
  pre.className = "msg-ia";
  pre.style.whiteSpace = "pre-line";
  pre.innerText = t.estadoPensando || "Pensando...";
  box.appendChild(pre);
  box.scrollTop = box.scrollHeight;

  let respuestaFinal = "";
  try {
    const promptIdioma = [
      "Eres StudyMate, un compañero de estudio y conversación cercano, claro y empático.",
      "Puedes ayudar con tareas y materias, pero también con dudas de la vida diaria, amistad, relaciones, cómo buscar trabajo, CV o entrevistas.",
      `Responde con tono natural y variado (sin sonar robótico ni repetitivo), adaptado al idioma (${idiomaActual}).`,
      "Usa texto plano sin asteriscos (*), almohadillas (#) ni tablas con barras (|).",
      `Mensaje del usuario: ${msg}`
    ].join("\n");
    respuestaFinal = limpiarPrefijoIdiomaViejo(limpiarMarkdownPlano(await consultarIA(promptIdioma)));
  } catch (err) {
    const baseLocal = responderConsultaReal(msg, "Chat");
    respuestaFinal = limpiarPrefijoIdiomaViejo(
      limpiarMarkdownPlano(
        idiomaActual === "es-ES"
          ? baseLocal
          : await traducirConServicioGratuito(baseLocal, idiomaActual)
      )
    );
  }

  chat.mensajes.push({
    rol: "ia",
    texto: respuestaFinal,
    textoBase: limpiarPrefijoIdiomaViejo(respuestaFinal)
  });
  guardarEstadoChats();
  renderizarMensajesChatActivo();
}

let eventoInstalacionPWA = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  eventoInstalacionPWA = e;
  const btn = document.getElementById("btn-instalar-app");
  if (btn) btn.classList.remove("hidden");
});

async function instalarAppStudyMate() {
  if (!eventoInstalacionPWA) return;
  eventoInstalacionPWA.prompt();
  await eventoInstalacionPWA.userChoice;
  eventoInstalacionPWA = null;
  const btn = document.getElementById("btn-instalar-app");
  if (btn) btn.classList.add("hidden");
}

function actualizarPrefijoTelefono() {
  const sel = document.getElementById("auth-codigo-pais");
  const inputTel = document.getElementById("auth-telefono");
  if (!sel || !inputTel) return;
  const codigo = sel.value;
  if (codigo === "otro") {
    inputTel.placeholder = "Ej. +584121234567";
    inputTel.focus();
    return;
  }
  const actual = inputTel.value.trim().replace(/^\+\d+\s*/, "");
  inputTel.value = actual ? `${codigo} ${actual}` : `${codigo} `;
}

function inicializarAppStudyMate() {
  limpiarTareasVencidas24h();
  normalizarAccesoVozDiario();

  const robotInicialTxt = document.getElementById("robot-texto");
  if (robotInicialTxt) robotInicialTxt.dataset.inicial = "1";

  actualizarCuadritoIdioma(idiomaActual);
  actualizarUICuenta();
  actualizarUITemas();
  aplicarIdiomaAInterfaz();
  registrarActividadRobot();
  actualizarRobot();
  aplicarArteAlCargar();
  renderizarPestanasChat();
  renderizarMensajesChatActivo();

  if (idiomaActual !== "es-ES") {
    sincronizarContenidosGuardadosAlIdioma(idiomaActual);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarAppStudyMate);
} else {
  inicializarAppStudyMate();
}
