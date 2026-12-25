
import { useEffect, useState } from "react";
import "./App.css";

const translations = {
  kk: {
    subtitle: "Оқу үлгерімін басқару жүйесі",
    dashboard: "Басты бет",
    grades: "Менің бағаларым",
    addGrade: "Баға қосу",
    average: "Орташа балл",
    average5: "5 балдық жүйе",
    gpa: "GPA көрсеткіші",
    credits: "Жалпы кредит",
    recent: "Бағалар тізімі",
    subject: "Пән атауы",
    score: "Алған балл",
    maxScore: "Максимум балл",
    credit: "Кредит саны",
    add: "Қосу",
    update: "Өзгерту",
    cancel: "Бас тарту",
    edit: "Өңдеу",
    delete: "Өшіру",
    actions: "Әрекеттер",
    date: "Күні",
    result: "Нәтиже",
    empty: "Әзірге бағалар жоқ. Алғашқы бағаңды қос!",
    welcome: "Қош келдің!",
    description: "Оқу үлгеріміңді бір жерден бақыла.",
    search: "Пәнді іздеу...",
    light: "Жарық режим",
    dark: "Қараңғы режим",
    saved: "Мәліметтер автоматты түрде сақталады",
    percentage: "Пайыздық нәтиже",
    grade: "Баға",
    student: "Студент",
    system: "Академиялық көрсеткіштер",
    noResults: "Іздеу бойынша нәтиже табылмады",
    overview: "ШОЛУ",
    analytics: "ТАЛДАУ",
overviewLabel: "ЖАЛПЫ ШОЛУ",
comparison: "САЛЫСТЫРУ",
goalTracker: "МАҚСАТТЫ БАҚЫЛАУ",
    record: "ОҚУ ЖУРНАЛЫ",
    newRecord: "ЖАҢА ЖАЗБА",
    gpaNote: "Есептік GPA",
    subjects: "Пән саны",
    creditShort: "Кредит",
    placeholder: "Мысалы: Математика",
    invalid: "Мәліметтерді дұрыс енгізіңіз: пән атауы бос болмауы, алған балл максимумнан аспауы, кредит 0-ден үлкен болуы керек.",
    confirmDelete: "Бұл бағаны өшіргің келе ме?",
    user: "GRADELY пайдаланушысы",
    chartTitle: "Үлгерім диаграммасы",
    bestSubject: "Үздік пән",
    lowestSubject: "Назар аудару керек",
    goals: "Мақсаттар",
    assistant: "AI көмекші",
assistantDesc: "Сіздің жеке оқу көмекшіңіз",
assistantWelcome: "Сәлем! Мен GRADELY AI көмекшісімін.",
assistantHint: "Оқу үлгерімің туралы сұра...",
assistantSend: "Жіберу",
assistantAnalysis: "Үлгерім талдауы",
assistantRecommendations: "Ұсыныстар",
assistantPlanner: "Оқу жоспары",
assistantNoGrades: "Алдымен бағаларыңды қос. Сонда мен үлгеріміңді талдай аламын.",
assistantAverage: "Сенің орташа нәтижең",
assistantBest: "Ең жақсы пәнің",
assistantWeak: "Назар аудару керек пән",
assistantAsk: "Маған үлгерімімді талдап бер",
    charts: "Диаграммалар",
    lineChart: "Үлгерім динамикасы",
    distribution: "Бағалардың үлестірілуі",
    subjectComparison: "Пәндер бойынша салыстыру",
    excellent: "Өте жақсы (90–100%)",
    good: "Жақсы (75–89%)",
    averageLevel: "Орташа (50–74%)",
    low: "Төмен (0–49%)",
    noChartData: "Диаграмма құру үшін алдымен баға қосыңыз.",
    settings: "Баптаулар",
    profile: "Профиль",
    fullName: "Студенттің аты",
    gradingScale: "Бағалау шкаласы",
    standardScale: "Стандартты (90 / 75 / 50)",
    strictScale: "Жоғары талап (95 / 80 / 60)",
    notifications: "Хабарландырулар",
    notificationsHint: "Жүйелік еске салғыштарды қосу",
    appearance: "Сыртқы көрініс",
    languageLabel: "Интерфейс тілі",
    about: "Жүйе туралы",
    aboutText: "GRADELY — оқу үлгерімін бақылауға және академиялық мақсат қоюға арналған жүйе.",
    settingsSaved: "Баптаулар автоматты түрде сақталады",
    currentAverage: "Қазіргі орташа балл",
    targetAverage: "Мақсатты орташа балл (%)",
    saveGoal: "Мақсатты сақтау",
    goalProgress: "Мақсатқа жету деңгейі",
    remaining: "Қажетті айырмашылық",
    goalReached: "Мақсат орындалды!",
    goalHint: "Келесі семестрге өз мақсатыңды белгіле."
  },
  ru: {
    subtitle: "Система управления успеваемостью",
    dashboard: "Главная",
    grades: "Мои оценки",
    addGrade: "Добавить оценку",
    average: "Средний балл",
    average5: "5-балльная система",
    gpa: "Показатель GPA",
    credits: "Всего кредитов",
    recent: "Список оценок",
    subject: "Название предмета",
    score: "Набранный балл",
    maxScore: "Максимальный балл",
    credit: "Количество кредитов",
    add: "Добавить",
    update: "Изменить",
    cancel: "Отмена",
    edit: "Изменить",
    delete: "Удалить",
    actions: "Действия",
    date: "Дата",
    result: "Результат",
    empty: "Оценок пока нет. Добавь первую!",
    welcome: "Добро пожаловать!",
    description: "Следи за своей успеваемостью в одном месте.",
    search: "Поиск предмета...",
    light: "Светлая тема",
    dark: "Тёмная тема",
    saved: "Данные сохраняются автоматически",
    percentage: "Результат в процентах",
    grade: "Оценка",
    student: "Студент",
    system: "Академические показатели",
    noResults: "Поиск не дал результатов",
    overview: "ОБЗОР",
    analytics: "АНАЛИТИКА",
overviewLabel: "ОБЗОР",
comparison: "СРАВНЕНИЕ",
goalTracker: "КОНТРОЛЬ ЦЕЛИ",
    record: "УЧЕБНЫЕ ЗАПИСИ",
    newRecord: "НОВАЯ ЗАПИСЬ",
    gpaNote: "Расчётный GPA",
    subjects: "Предметов",
    creditShort: "Кредиты",
    placeholder: "Например: Математика",
    invalid: "Проверьте данные: название не должно быть пустым, балл не выше максимального, кредиты больше 0.",
    confirmDelete: "Удалить эту оценку?",
    user: "Пользователь GRADELY",
    chartTitle: "Диаграмма успеваемости",
    bestSubject: "Лучший предмет",
    lowestSubject: "Требует внимания",
    goals: "Цели",
    assistant: "AI-помощник",
assistantDesc: "Твой персональный учебный помощник",
assistantWelcome: "Привет! Я GRADELY AI-помощник.",
assistantHint: "Спроси о своей успеваемости...",
assistantSend: "Отправить",
assistantAnalysis: "Анализ успеваемости",
assistantRecommendations: "Рекомендации",
assistantPlanner: "Учебный план",
assistantNoGrades: "Сначала добавь оценки. Тогда я смогу проанализировать твою успеваемость.",
assistantAverage: "Твой средний результат",
assistantBest: "Лучший предмет",
assistantWeak: "Предмет, требующий внимания",
assistantAsk: "Проанализируй мою успеваемость",
    charts: "Диаграммы",
    lineChart: "Динамика успеваемости",
    distribution: "Распределение оценок",
    subjectComparison: "Сравнение по предметам",
    excellent: "Отлично (90–100%)",
    good: "Хорошо (75–89%)",
    averageLevel: "Средне (50–74%)",
    low: "Низкий результат (0–49%)",
    noChartData: "Сначала добавьте оценки, чтобы построить диаграммы.",
    settings: "Настройки",
    profile: "Профиль",
    fullName: "Имя студента",
    gradingScale: "Шкала оценивания",
    standardScale: "Стандартная (90 / 75 / 50)",
    strictScale: "Повышенные требования (95 / 80 / 60)",
    notifications: "Уведомления",
    notificationsHint: "Включить системные напоминания",
    appearance: "Внешний вид",
    languageLabel: "Язык интерфейса",
    about: "О системе",
    aboutText: "GRADELY — система для отслеживания успеваемости и постановки академических целей.",
    settingsSaved: "Настройки сохраняются автоматически",
    currentAverage: "Текущий средний балл",
    targetAverage: "Целевой средний балл (%)",
    saveGoal: "Сохранить цель",
    goalProgress: "Прогресс достижения цели",
    remaining: "Осталось набрать",
    goalReached: "Цель достигнута!",
    goalHint: "Установите цель на следующий семестр."
  },
  en: {
    subtitle: "Smart Academic Performance System",
    dashboard: "Dashboard",
    grades: "My Grades",
    addGrade: "Add Grade",
    average: "Average Score",
    average5: "5-point scale",
    gpa: "GPA Score",
    credits: "Total Credits",
    recent: "Grade List",
    subject: "Subject Name",
    score: "Earned Score",
    maxScore: "Maximum Score",
    credit: "Number of Credits",
    add: "Add",
    update: "Update",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    actions: "Actions",
    date: "Date",
    result: "Result",
    empty: "No grades yet. Add your first grade!",
    welcome: "Welcome!",
    description: "Track your academic performance in one place.",
    search: "Search subject...",
    light: "Light mode",
    dark: "Dark mode",
    saved: "Your data is saved automatically",
    percentage: "Percentage result",
    grade: "Grade",
    student: "Student",
    system: "Academic Statistics",
    noResults: "No matching results",
    overview: "OVERVIEW",
    analytics: "ANALYTICS",
overviewLabel: "OVERVIEW",
comparison: "COMPARISON",
goalTracker: "GOAL TRACKER",
    record: "ACADEMIC RECORD",
    newRecord: "NEW RECORD",
    gpaNote: "GPA estimate",
    subjects: "Subjects",
    creditShort: "Credits",
    placeholder: "e.g. Mathematics",
    invalid: "Check the data: the subject name is required, the score cannot exceed the maximum, and credits must be above 0.",
    confirmDelete: "Delete this grade?",
    user: "GRADELY user",
    chartTitle: "Performance Chart",
    bestSubject: "Top subject",
    lowestSubject: "Needs focus",
    goals: "Goals",
    assistant: "AI Assistant",
assistantDesc: "Your personal study assistant",
assistantWelcome: "Hello! I am your GRADELY AI assistant.",
assistantHint: "Ask about your academic performance...",
assistantSend: "Send",
assistantAnalysis: "Performance Analysis",
assistantRecommendations: "Recommendations",
assistantPlanner: "Study Planner",
assistantNoGrades: "Add your grades first so I can analyze your performance.",
assistantAverage: "Your average score",
assistantBest: "Best subject",
assistantWeak: "Subject that needs attention",
assistantAsk: "Analyze my academic performance",
    charts: "Charts",
    lineChart: "Performance over time",
    distribution: "Grade distribution",
    subjectComparison: "Subject comparison",
    excellent: "Excellent (90–100%)",
    good: "Good (75–89%)",
    averageLevel: "Average (50–74%)",
    low: "Low (0–49%)",
    noChartData: "Add grades first to display charts.",
    settings: "Settings",
    profile: "Profile",
    fullName: "Student name",
    gradingScale: "Grading scale",
    standardScale: "Standard (90 / 75 / 50)",
    strictScale: "Advanced (95 / 80 / 60)",
    notifications: "Notifications",
    notificationsHint: "Enable system reminders",
    appearance: "Appearance",
    languageLabel: "Interface language",
    about: "About the system",
    aboutText: "GRADELY is a system for tracking academic performance and setting study goals.",
    settingsSaved: "Settings are saved automatically",
    currentAverage: "Current average",
    targetAverage: "Target average (%)",
    saveGoal: "Save goal",
    goalProgress: "Goal progress",
    remaining: "Points remaining",
    goalReached: "Goal achieved!",
    goalHint: "Set your target for the next semester."
  }
};

function getFivePoint(percent, scale = "standard") {
  if (scale === "strict") {
    if (percent >= 95) return 5;
    if (percent >= 80) return 4;
    if (percent >= 60) return 3;
    return 2;
  }
  if (percent >= 90) return 5;
  if (percent >= 75) return 4;
  if (percent >= 50) return 3;
  return 2;
}

function getGPA(percent) {
  if (percent >= 95) return 4.0;
  if (percent >= 90) return 3.7;
  if (percent >= 85) return 3.3;
  if (percent >= 80) return 3.0;
  if (percent >= 75) return 2.7;
  if (percent >= 70) return 2.3;
  if (percent >= 65) return 2.0;
  if (percent >= 60) return 1.7;
  if (percent >= 55) return 1.3;
  if (percent >= 50) return 1.0;
  return 0;
}

function App() {
  const [grades, setGrades] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gradely-grades")) || [];
    } catch {
      return [];
    }
  });

  const [language, setLanguage] = useState(
    () => localStorage.getItem("gradely-language") || "kk"
  );

  const [dark, setDark] = useState(
    () => localStorage.getItem("gradely-theme") !== "light"
  );

  const [editingId, setEditingId] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [assistantInput, setAssistantInput] = useState("");
const [assistantMessages, setAssistantMessages] = useState([]);

  const [goalTarget, setGoalTarget] = useState(() => {
    const saved = Number(localStorage.getItem("gradely-goal-target"));
    return Number.isFinite(saved) && saved > 0 ? String(saved) : "90";
  });
  const [goalInput, setGoalInput] = useState(goalTarget);
  const [profileName, setProfileName] = useState(() => localStorage.getItem("gradely-profile-name") || "Студент");
  const [gradingScale, setGradingScale] = useState(() => localStorage.getItem("gradely-grading-scale") || "standard");
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => localStorage.getItem("gradely-notifications") !== "false");

  const [form, setForm] = useState({
    subject: "",
    score: "",
    maxScore: "100",
    credit: "3"
  });

  const t = translations[language] || translations.kk;

  useEffect(() => {
    localStorage.setItem("gradely-grades", JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    localStorage.setItem("gradely-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("gradely-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("gradely-goal-target", goalTarget);
  }, [goalTarget]);

  useEffect(() => {
    localStorage.setItem("gradely-profile-name", profileName);
  }, [profileName]);

  useEffect(() => {
    localStorage.setItem("gradely-grading-scale", gradingScale);
  }, [gradingScale]);

  useEffect(() => {
    localStorage.setItem("gradely-notifications", String(notificationsEnabled));
  }, [notificationsEnabled]);

  const preparedGrades = grades.map((item) => ({
    ...item,
    percent: (Number(item.score) / Number(item.maxScore)) * 100
  }));

  const totalCredits = grades.reduce(
    (sum, item) => sum + Number(item.credit),
    0
  );

  const average = totalCredits
    ? preparedGrades.reduce(
        (sum, item) => sum + item.percent * Number(item.credit),
        0
      ) / totalCredits
    : 0;

  const average5 = grades.length ? getFivePoint(average) : 0;

  const gpa = totalCredits
    ? preparedGrades.reduce(
        (sum, item) => sum + getGPA(item.percent) * Number(item.credit),
        0
      ) / totalCredits
    : 0;

  const filteredGrades = preparedGrades.filter((item) =>
    item.subject.toLowerCase().includes(search.toLowerCase())
  );

  const sortedByPercent = [...preparedGrades].sort(
    (a, b) => b.percent - a.percent
  );

  const bestGrade = sortedByPercent[0];
  const lowestGrade = sortedByPercent[sortedByPercent.length - 1];

  // Диаграммаларға арналған деректер
  const chartGrades = [...preparedGrades];
  const gradeBuckets = [
    { key: "excellent", count: chartGrades.filter((item) => item.percent >= 90).length, color: "#22c58b" },
    { key: "good", count: chartGrades.filter((item) => item.percent >= 75 && item.percent < 90).length, color: "#6688ff" },
    { key: "averageLevel", count: chartGrades.filter((item) => item.percent >= 50 && item.percent < 75).length, color: "#f4b544" },
    { key: "low", count: chartGrades.filter((item) => item.percent < 50).length, color: "#f06b78" },
  ];
  const distributionTotal = gradeBuckets.reduce((sum, item) => sum + item.count, 0);
  let donutCursor = 0;
  const donutGradient = distributionTotal
    ? `conic-gradient(${gradeBuckets.map((item) => {
        const start = donutCursor;
        donutCursor += (item.count / distributionTotal) * 100;
        return `${item.color} ${start}% ${donutCursor}%`;
      }).join(", ")})`
    : "conic-gradient(#687080 0% 100%)";
  const linePoints = chartGrades.map((item, index) => ({
    x: chartGrades.length === 1 ? 50 : 12 + (index / (chartGrades.length - 1)) * 76,
    y: 88 - (Math.max(0, Math.min(100, item.percent)) / 100) * 76,
    ...item,
  }));

  function resetForm() {
    setForm({
      subject: "",
      score: "",
      maxScore: "100",
      credit: "3"
    });
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const score = Number(form.score);
    const maxScore = Number(form.maxScore);
    const credit = Number(form.credit);

    if (
      !form.subject.trim() ||
      form.score === "" ||
      !Number.isFinite(score) ||
      !Number.isFinite(maxScore) ||
      !Number.isFinite(credit) ||
      maxScore <= 0 ||
      credit <= 0 ||
      score < 0 ||
      score > maxScore
    ) {
      alert(t.invalid);
      return;
    }

    const oldGrade = grades.find((item) => item.id === editingId);

    const gradeData = {
      id: editingId || Date.now(),
      subject: form.subject.trim(),
      score,
      maxScore,
      credit,
      date: oldGrade?.date || new Date().toLocaleDateString()
    };

    if (editingId) {
      setGrades((previous) =>
        previous.map((item) =>
          item.id === editingId ? gradeData : item
        )
      );
    } else {
      setGrades((previous) => [...previous, gradeData]);
    }

    resetForm();
  }

  function editGrade(item) {
    setEditingId(item.id);
    setForm({
      subject: item.subject,
      score: String(item.score),
      maxScore: String(item.maxScore),
      credit: String(item.credit)
    });

    setActivePage("dashboard");

    setTimeout(() => {
      document.getElementById("grade-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  }

  function deleteGrade(id) {
    if (window.confirm(t.confirmDelete)) {
      setGrades((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    }
  }

  function saveGoal(event) {
    event.preventDefault();
    const value = Number(goalInput);

    if (!Number.isFinite(value) || value <= 0 || value > 100) {
      alert(language === "ru"
        ? "Введите цель от 1 до 100."
        : language === "en"
        ? "Enter a target between 1 and 100."
        : "Мақсатты 1 мен 100 аралығында енгізіңіз.");
      return;
    }

    setGoalTarget(String(value));
  }

function sendAssistantMessage(message = assistantInput) {
  const text = message.trim();

  if (!text) return;

  const userMessage = {
    id: Date.now(),
    role: "user",
    text
  };

  let response = "";

  const normalized = text.toLowerCase();

const isPlanner = [
  "жоспар",
  "кесте",
  "план",
  "расписан",
  "planner",
  "schedule",
  "study plan",
  "create a plan",
  "make a plan"
].some((word) => normalized.includes(word));

  const isRecommendation = [
    "ұсыныс", "кеңес", "рекоменд", "совет",
    "recommend", "advice", "suggest"
  ].some((word) => normalized.includes(word));

  if (grades.length === 0) {
    response = t.assistantNoGrades;
  } else if (isPlanner) {
    // ОҚУ ЖОСПАРЫ
    const planSubjects = [...preparedGrades]
      .sort((a, b) => a.percent - b.percent)
      .slice(0, 5);

    const days = language === "ru"
      ? ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница"]
      : language === "en"
      ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
      : ["Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма"];

    const tasks = language === "ru"
      ? [
          "Повтори основные темы и формулы.",
          "Реши практические задания.",
          "Изучи новую тему и сделай конспект.",
          "Выполни дополнительные упражнения.",
          "Повтори материал и проверь свои знания."
        ]
      : language === "en"
      ? [
          "Review the main topics and formulas.",
          "Solve practical exercises.",
          "Study a new topic and make notes.",
          "Complete additional exercises.",
          "Review the material and test yourself."
        ]
      : [
          "Негізгі тақырыптар мен формулаларды қайтала.",
          "Практикалық есептер шығар.",
          "Жаңа тақырыпты оқып, конспект жаса.",
          "Қосымша жаттығулар орында.",
          "Материалды қайталап, біліміңді тексер."
        ];

    const plan = planSubjects.map((item, index) =>
      `${days[index]} — ${item.subject} (${item.percent.toFixed(1)}%)\n${tasks[index]}`
    ).join("\n\n");

    response = language === "ru"
      ? `Твой индивидуальный учебный план:\n\n${plan}\n\nРекомендую заниматься по 30–40 минут в день и делать небольшие перерывы. В выходные можно повторить сложные темы.`
      : language === "en"
      ? `Your personal study plan:\n\n${plan}\n\nI recommend studying for 30–40 minutes a day and taking short breaks. Use the weekend to review difficult topics.`
      : `Сенің жеке оқу жоспарың:\n\n${plan}\n\nКүніне 30–40 минут оқуға және арасында қысқа үзіліс жасауға кеңес беремін. Демалыс күні қиын тақырыптарды қайтала.`;

  } else if (isRecommendation) {
    // ЖЕКЕ ҰСЫНЫСТАР
    const weakestSubjects = [...preparedGrades]
      .sort((a, b) => a.percent - b.percent)
      .slice(0, 3);

    const recommendations = weakestSubjects.map((item) => {
      let advice = "";

      if (item.percent < 75) {
        advice = language === "ru"
          ? "Повтори базовые темы, разбери ошибки и решай дополнительные задания."
          : language === "en"
          ? "Review the basic topics, analyze mistakes, and complete extra exercises."
          : "Негізгі тақырыптарды қайталап, қателеріңді талда және қосымша тапсырмалар орында.";
      } else if (item.percent < 90) {
        advice = language === "ru"
          ? "Закрепи изученный материал и удели внимание сложным заданиям."
          : language === "en"
          ? "Consolidate what you have learned and focus on difficult exercises."
          : "Өткен материалды бекітіп, күрделі тапсырмаларға көңіл бөл.";
      } else {
        advice = language === "ru"
          ? "Поддерживай результат и продолжай практиковаться."
          : language === "en"
          ? "Maintain your result and keep practicing."
          : "Осы нәтижені сақтап, тұрақты түрде жаттығуды жалғастыр.";
      }

      return `• ${item.subject} — ${item.percent.toFixed(1)}%\n${advice}`;
    }).join("\n\n");

    response = language === "ru"
      ? `Мои рекомендации по твоей успеваемости:\n\n${recommendations}\n\nОбщие советы:\n• Распределяй учебную нагрузку по дням.\n• Повторяй пройденный материал.\n• Проверяй свои знания с помощью практических заданий.\n\nСредний балл: ${average.toFixed(1)}%.`
      : language === "en"
      ? `My recommendations for your academic progress:\n\n${recommendations}\n\nGeneral tips:\n• Distribute your study workload across the week.\n• Review previously studied material.\n• Test your knowledge with practical exercises.\n\nAverage score: ${average.toFixed(1)}%.`
      : `Оқу үлгерімің бойынша ұсыныстарым:\n\n${recommendations}\n\nЖалпы кеңестер:\n• Оқу жүктемесін аптаның күндеріне бөл.\n• Өткен материалдарды үнемі қайтала.\n• Практикалық тапсырмалар арқылы біліміңді тексер.\n\nОрташа нәтижең: ${average.toFixed(1)}%.`;

  } else {
    // ҮЛГЕРІМ ТАЛДАУЫ
    const best = bestGrade;
    const weak = lowestGrade;

    if (language === "ru") {
      response =
        `Вот анализ твоей успеваемости:\n\n` +
        `Средний балл: ${average.toFixed(1)}%.\n` +
        `Лучший предмет: ${best.subject} (${best.percent.toFixed(1)}%).\n` +
        `Предмет, требующий внимания: ${weak.subject} (${weak.percent.toFixed(1)}%).\n\n` +
        (average >= 90
          ? "Отличный результат! Продолжай поддерживать такой уровень."
          : average >= 75
          ? "Хороший результат. Постарайся улучшить результаты по предметам с более низкими баллами."
          : "Рекомендую повторить сложные темы и составить регулярный план занятий.") +
        `\n\nЭто анализ на основе оценок, сохранённых в GRADELY.`;

    } else if (language === "en") {
      response =
        `Here is your academic performance analysis:\n\n` +
        `Average score: ${average.toFixed(1)}%.\n` +
        `Best subject: ${best.subject} (${best.percent.toFixed(1)}%).\n` +
        `Subject that needs attention: ${weak.subject} (${weak.percent.toFixed(1)}%).\n\n` +
        (average >= 90
          ? "Excellent result! Keep maintaining this level."
          : average >= 75
          ? "Good result. Try to improve your scores in subjects with lower results."
          : "Review difficult topics and create a regular study plan.") +
        `\n\nThis analysis is based on grades saved in GRADELY.`;

    } else {
      response =
        `Сенің оқу үлгеріміңнің талдауы:\n\n` +
        `Орташа нәтижең: ${average.toFixed(1)}%.\n` +
        `Үздік пәнің: ${best.subject} (${best.percent.toFixed(1)}%).\n` +
        `Назар аудару керек пән: ${weak.subject} (${weak.percent.toFixed(1)}%).\n\n` +
        (average >= 90
          ? "Керемет нәтиже! Осы деңгейді сақтауға тырыс."
          : average >= 75
          ? "Жақсы нәтиже. Баллы төмен пәндерге көбірек көңіл бөл."
          : "Қиын тақырыптарды қайталап, тұрақты оқу жоспарын құруды ұсынамын.") +
        `\n\nБұл талдау GRADELY жүйесінде сақталған бағаларыңа негізделген.`;
    }
  }

  setAssistantMessages((previous) => [
    ...previous,
    userMessage,
    {
      id: Date.now() + 1,
      role: "assistant",
      text: response
    }
  ]);

  setAssistantInput("");
}

  function openPage(page) {
    setActivePage(page);
    setEditingId(null);
    setSearch("");
  }

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">G</div>
          <div>
            <h2>GRADELY</h2>
            <span>SMART SYSTEM</span>
          </div>
        </div>

        <div className="sidebar-label">{t.system}</div>

        <button
          type="button"
          className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => openPage("dashboard")}
        >
          <span>▦</span> {t.dashboard}
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "grades" ? "active" : ""}`}
          onClick={() => openPage("grades")}
        >
          <span>▤</span> {t.grades}
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "charts" ? "active" : ""}`}
          onClick={() => openPage("charts")}
        >
          <span>▥</span> {t.charts}
        </button>

        <button
          type="button"
          className={`nav-item ${activePage === "goals" ? "active" : ""}`}
          onClick={() => openPage("goals")}
        >
          <span>◎</span> {t.goals}
        </button>
        <button
  type="button"
  className={`nav-item ${activePage === "assistant" ? "active" : ""}`}
  onClick={() => openPage("assistant")}
>
  <span>✦</span> {t.assistant}
  <span className="ai-badge">AI</span>
</button>

        <button
          type="button"
          className={`nav-item ${activePage === "settings" ? "active" : ""}`}
          onClick={() => openPage("settings")}
        >
          <span>⚙</span> {t.settings}
        </button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">{(profileName.trim()[0] || "S").toUpperCase()}</div>
            <div>
              <strong>{profileName || t.student}</strong>
              <small>{t.user}</small>
            </div>
          </div>
          <small className="saved-text">● {t.saved}</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand">GRADELY</div>

          <div className="top-actions">
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Language"
            >
              <option value="kk">ҚАЗ</option>
              <option value="ru">РУС</option>
              <option value="en">ENG</option>
            </select>

            <button
              className="theme-button"
              type="button"
              onClick={() => setDark((previous) => !previous)}
              title={dark ? t.light : t.dark}
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </header>

        {activePage === "dashboard" && (
          <>
            <section className="welcome">
              <div>
                <div className="eyebrow">GRADELY / {t.overview}</div>
                <h1>{t.welcome}</h1>
                <p>{t.description}</p>
              </div>
              <div className="welcome-mark">G.</div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>{t.average}</span>
                  <span className="stat-icon purple">↗</span>
                </div>
                <div className="stat-value">
                  {average.toFixed(1)}<small>%</small>
                </div>
                <div className="stat-note">{t.percentage}</div>
                <div className="progress">
                  <div style={{ width: `${Math.min(average, 100)}%` }} />
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>{t.average5}</span>
                  <span className="stat-icon blue">★</span>
                </div>
                <div className="stat-value">{average5}<small>/ 5</small></div>
                <div className="stat-note">{t.result}</div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>{t.gpa}</span>
                  <span className="stat-icon green">◆</span>
                </div>
                <div className="stat-value">{gpa.toFixed(2)}<small>/ 4</small></div>
                <div className="stat-note">{t.gpaNote}</div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>{t.credits}</span>
                  <span className="stat-icon orange">▣</span>
                </div>
                <div className="stat-value">{totalCredits}</div>
                <div className="stat-note">{t.subjects}: {grades.length}</div>
              </div>
            </section>

            {preparedGrades.length > 0 && (
              <section className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">{t.system}</div>
                    <h2>{t.chartTitle}</h2>
                  </div>

                  {preparedGrades.length >= 2 && (
                    <div className="chart-highlights">
                      <span className="highlight-badge best">
                        ▲ {t.bestSubject}: {bestGrade.subject} ({bestGrade.percent.toFixed(0)}%)
                      </span>
                      <span className="highlight-badge low">
                        ▼ {t.lowestSubject}: {lowestGrade.subject} ({lowestGrade.percent.toFixed(0)}%)
                      </span>
                    </div>
                  )}
                </div>

                <div className="bars-list">
                  {preparedGrades.map((item) => {
                    const barClass =
                      item.percent >= 90
                        ? "bar-high"
                        : item.percent >= 75
                        ? "bar-mid"
                        : "bar-low";

                    return (
                      <div className="bar-row" key={item.id}>
                        <div className="bar-info">
                          <span className="bar-subject">{item.subject}</span>
                          <span className="bar-meta">
                            {item.score}/{item.maxScore} · {item.percent.toFixed(1)}%
                          </span>
                        </div>
                        <div className="bar-track">
                          <div
                            className={`bar-fill ${barClass}`}
                            style={{ width: `${Math.min(item.percent, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="content-grid">
              <div className="panel grade-panel">
                <div className="panel-heading">
                  <div>
                    <div className="eyebrow">{t.record}</div>
                    <h2>{t.recent}</h2>
                  </div>
                  <span className="count-badge">{grades.length}</span>
                </div>

                <input
                  className="search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.search}
                />

                {filteredGrades.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">▤</div>
                    <p>{grades.length === 0 ? t.empty : t.noResults}</p>
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>{t.subject}</th>
                          <th>{t.result}</th>
                          <th>{t.grade}</th>
                          <th>{t.date}</th>
                          <th>{t.actions}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredGrades.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <strong>{item.subject}</strong>
                              <small className="subject-credit">
                                {t.creditShort}: {item.credit}
                              </small>
                            </td>
                            <td>
                              <strong>{item.score}/{item.maxScore}</strong>
                              <small className="subject-credit">
                                {item.percent.toFixed(1)}%
                              </small>
                            </td>
                            <td>
                              <span className="grade-pill">
                                {getFivePoint(item.percent, gradingScale)}
                              </span>
                            </td>
                            <td>{item.date}</td>
                            <td>
                              <div className="row-actions">
                                <button
                                  className="edit-button"
                                  type="button"
                                  onClick={() => editGrade(item)}
                                  title={t.edit}
                                >
                                  ✎
                                </button>
                                <button
                                  className="delete-button"
                                  type="button"
                                  onClick={() => deleteGrade(item.id)}
                                  title={t.delete}
                                >
                                  ×
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="panel form-panel" id="grade-form">
                <div className="eyebrow">{t.newRecord}</div>
                <h2>{editingId ? t.update : t.addGrade}</h2>

                <form onSubmit={handleSubmit}>
                  <label>{t.subject}</label>
                  <input
                    type="text"
                    placeholder={t.placeholder}
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    required
                  />

                  <div className="form-row">
                    <div>
                      <label>{t.score}</label>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={form.score}
                        onChange={(e) =>
                          setForm({ ...form, score: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label>{t.maxScore}</label>
                      <input
                        type="number"
                        min="1"
                        step="any"
                        value={form.maxScore}
                        onChange={(e) =>
                          setForm({ ...form, maxScore: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <label>{t.credit}</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={form.credit}
                    onChange={(e) =>
                      setForm({ ...form, credit: e.target.value })
                    }
                    required
                  />

                  <button className="submit-button" type="submit">
                    {editingId ? t.update : `+ ${t.add}`}
                  </button>

                  {editingId && (
                    <button
                      className="cancel-button"
                      type="button"
                      onClick={resetForm}
                    >
                      {t.cancel}
                    </button>
                  )}
                </form>
              </div>
            </section>
          </>
        )}


{activePage === "assistant" && (
  <section className="assistant-page">
    <div className="panel assistant-hero">
      <div>
        <div className="eyebrow">GRADELY / PERSONAL AI</div>
        <h1>{t.assistant}</h1>
        <p>{t.assistantDesc}</p>
      </div>
      <div className="assistant-hero-icon">✦</div>
    </div>

    <div className="assistant-chat panel">
      <div className="assistant-chat-header">
        <div className="assistant-avatar">✦</div>
        <div>
          <h3>GRADELY AI</h3>
          <span>● {language === "ru" ? "Учебный помощник" : language === "en" ? "Study assistant" : "Оқу көмекшісі"}</span>
        </div>
      </div>

      <div className="assistant-messages">
        <div className="assistant-message bot-message">
          <div className="message-avatar">✦</div>
          <div className="message-content">
            <strong>GRADELY AI</strong>
            <p>{t.assistantWelcome}</p>
            <p>
              {language === "ru"
                ? "Я могу проанализировать твои оценки и предложить рекомендации."
                : language === "en"
                ? "I can analyze your grades and suggest study recommendations."
                : "Мен бағаларыңды талдап, оқу бойынша ұсыныстар бере аламын."}
            </p>
          </div>
        </div>

        {assistantMessages.map((message) => (
          <div
            key={message.id}
            className={`assistant-message ${message.role === "user" ? "user-message" : "bot-message"}`}
          >
            {message.role === "assistant" && (
              <div className="message-avatar">✦</div>
            )}
            <div className="message-content">
              <strong>
                {message.role === "user"
                  ? language === "ru" ? "Вы" : language === "en" ? "You" : "Сен"
                  : "GRADELY AI"}
              </strong>
              <p>{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="assistant-suggestions">
        <button
          type="button"
          onClick={() => sendAssistantMessage(t.assistantAsk)}
        >
          ✦ {t.assistantAsk}
        </button>

        <button
          type="button"
          onClick={() => sendAssistantMessage(
            language === "ru"
              ? "Дай рекомендации по учёбе"
              : language === "en"
              ? "Give me study recommendations"
              : "Оқу бойынша ұсыныстар бер"
          )}
        >
          ✧ {t.assistantRecommendations}
        </button>

        <button
          type="button"
          onClick={() => sendAssistantMessage(
            language === "ru"
              ? "Составь мне учебный план"
              : language === "en"
              ? "Create a study plan for me"
              : "Маған оқу жоспарын құрып бер"
          )}
        >
          ▦ {t.assistantPlanner}
        </button>
      </div>

      <form
        className="assistant-input-area"
        onSubmit={(event) => {
          event.preventDefault();
          sendAssistantMessage();
        }}
      >
        <input
          type="text"
          value={assistantInput}
          onChange={(event) => setAssistantInput(event.target.value)}
          placeholder={t.assistantHint}
        />

        <button type="submit" disabled={!assistantInput.trim()}>
          {t.assistantSend} ↗
        </button>
      </form>

      <div className="assistant-disclaimer">
        {language === "ru"
          ? "Анализ основан на оценках, сохранённых в GRADELY."
          : language === "en"
          ? "Analysis is based on grades saved in GRADELY."
          : "Талдау GRADELY жүйесінде сақталған бағаларға негізделеді."}
      </div>
    </div>
  </section>
)}

        {activePage === "charts" && (
          <section className="charts-page">
            <div className="panel charts-heading">
              <div className="eyebrow">GRADELY / {t.analytics}</div>
              <h2>{t.charts}</h2>
              <p>{t.chartTitle}</p>
            </div>

            {chartGrades.length === 0 ? (
              <div className="panel chart-empty"><p>{t.noChartData}</p></div>
            ) : (
              <>
                <div className="charts-grid">
                  <section className="panel analytics-card line-card">
                    <div className="eyebrow">01 / {t.analytics}</div>
                    <h3>{t.lineChart}</h3>
                    <div className="line-chart-wrap">
                      <div className="line-y-labels"><span>100%</span><span>50%</span><span>0%</span></div>
                      <svg className="line-chart" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={t.lineChart}>
                        {[12, 50, 88].map((y) => <line key={y} x1="0" y1={y} x2="100" y2={y} className="chart-grid-line" />)}
                        {linePoints.length > 1 && <polyline points={linePoints.map((point) => `${point.x},${point.y}`).join(" ")} className="chart-line" />}
                        {linePoints.map((point) => <circle key={point.id} cx={point.x} cy={point.y} r="1.8" className="chart-point"><title>{point.subject}: {point.percent.toFixed(1)}%</title></circle>)}
                      </svg>
                    </div>
                    <div className="line-chart-labels">
                      {linePoints.map((point) => <span key={point.id} title={point.subject}>{point.subject}</span>)}
                    </div>
                    <small className="chart-footnote">{language === "ru" ? "Порядок добавления оценок" : language === "en" ? "Grades in entry order" : "Бағалар енгізілген ретімен көрсетіледі"}</small>
                  </section>
                  <section className="panel analytics-card donut-card">
                    <div className="eyebrow">02 / {t.overviewLabel}</div>
                    <h3>{t.distribution}</h3>
<div className="donut-layout">
  <div
    className="donut-chart"
    style={{ background: donutGradient }}
  >
    <div
      className="donut-hole"
      style={{
        background: dark ? "#151a27" : "#ffffff",
        color: dark ? "#ffffff" : "#202638",
      }}
    >
      <strong>{distributionTotal}</strong>
      <small>{t.subjects}</small>
    </div>
  </div>

  <div className="donut-legend">
    {gradeBuckets.map((item) => (
      <div className="legend-row" key={item.key}>
        <span
          className="legend-dot"
          style={{ background: item.color }}
        />
        <span>{t[item.key]}</span>
        <strong>{item.count}</strong>
      </div>
    ))}
  </div>
</div>
                  </section>
                  <section className="panel analytics-card subject-chart-card">
                    <div className="eyebrow">03 / {t.comparison}</div>
                    <h3>{t.subjectComparison}</h3>
                    <div className="analytics-bars">
                      {chartGrades.map((item) => (
                        <div className="analytics-bar-row" key={item.id}>
                          <div className="analytics-bar-heading"><span>{item.subject}</span><strong>{item.percent.toFixed(1)}%</strong></div>
                          <div className="analytics-bar-track"><div style={{ width: `${Math.min(100, Math.max(0, item.percent))}%` }} /></div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="panel analytics-card goal-chart-card">
                    <div className="eyebrow">04 / {t.goalTracker}</div>
                    <h3>{t.goalProgress}</h3>
                    <div className="goal-chart-number">{average >= Number(goalTarget) ? 100 : Math.min(100, (average / Number(goalTarget)) * 100).toFixed(0)}<small>%</small></div>
                    <div className="analytics-goal-track"><div style={{ width: `${average >= Number(goalTarget) ? 100 : Math.min(100, (average / Number(goalTarget)) * 100)}%` }} /></div>
                    <div className="goal-chart-meta"><span>{t.currentAverage}: {average.toFixed(1)}%</span><span>{t.targetAverage}: {Number(goalTarget).toFixed(1)}%</span></div>
                    <p className="chart-footnote">{average >= Number(goalTarget) ? t.goalReached : `${t.remaining}: ${Math.max(0, Number(goalTarget) - average).toFixed(1)}%`}</p>
                  </section>
                </div>
              </>
            )}
          </section>
        )}

        {activePage === "goals" && (
          <section className="content-grid grades-page">
            <div className="panel grade-panel">
              <div className="eyebrow">GRADELY / GOALS</div>
              <h2>{t.goals}</h2>
              <p>{t.goalHint}</p>
              <div className="goal-visual">
  <img
    src="/images/goals-illustration.png"
    alt="Academic goals illustration"
  />
</div>

              <div className="stats-grid goal-stats">
                <div className="stat-card">
                  <div className="stat-top"><span>{t.currentAverage}</span></div>
                  <div className="stat-value">{average.toFixed(1)}<small>%</small></div>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>{t.targetAverage}</span></div>
                  <div className="stat-value">{Number(goalTarget).toFixed(1)}<small>%</small></div>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>{t.remaining}</span></div>
                  <div className="stat-value">
                    {Math.max(0, Number(goalTarget) - average).toFixed(1)}<small>%</small>
                  </div>
                </div>
              </div>

              <div className="panel goal-progress-panel">
                <div className="panel-heading">
                  <h3>{t.goalProgress}</h3>
                  <strong>{average >= Number(goalTarget) ? 100 : Math.min(100, (average / Number(goalTarget)) * 100).toFixed(0)}%</strong>
                </div>
                <div className="progress goal-progress">
                  <div
                    style={{
                      width: `${average >= Number(goalTarget) ? 100 : Math.min(100, (average / Number(goalTarget)) * 100)}%`
                    }}
                  />
                </div>
                <p>
                  {average >= Number(goalTarget)
                    ? t.goalReached
                    : `${t.remaining}: ${Math.max(0, Number(goalTarget) - average).toFixed(1)}%`}
                </p>
              </div>

              <form className="goal-form" onSubmit={saveGoal}>
                <label>{t.targetAverage}</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  step="0.1"
                  value={goalInput}
                  onChange={(event) => setGoalInput(event.target.value)}
                  required
                />
                <button className="submit-button" type="submit">{t.saveGoal}</button>
              </form>
            </div>
          </section>
        )}

        {activePage === "settings" && (
          <section className="settings-page">
            <div className="panel settings-header">
              <div className="eyebrow">GRADELY / SETTINGS</div>
              <h2>{t.settings}</h2>
              <p>{t.settingsSaved}</p>
            </div>

            <div className="settings-grid">
              <section className="panel settings-card">
                <div className="settings-card-heading">
                  <span className="settings-icon">◉</span>
                  <div>
                    <h3>{t.profile}</h3>
                    <p>{t.fullName}</p>
                  </div>
                </div>
                <label htmlFor="profile-name">{t.fullName}</label>
                <input
                  id="profile-name"
                  type="text"
                  value={profileName}
                  maxLength={40}
                  onChange={(event) => setProfileName(event.target.value)}
                  placeholder={t.student}
                />
              </section>

              <section className="panel settings-card">
                <div className="settings-card-heading">
                  <span className="settings-icon">▤</span>
                  <div>
                    <h3>{t.gradingScale}</h3>
                    <p>{t.result}</p>
                  </div>
                </div>
                <label htmlFor="grading-scale">{t.gradingScale}</label>
                <select
                  id="grading-scale"
                  value={gradingScale}
                  onChange={(event) => setGradingScale(event.target.value)}
                >
                  <option value="standard">{t.standardScale}</option>
                  <option value="strict">{t.strictScale}</option>
                </select>
                <small className="settings-note">{language === "ru" ? "Изменение шкалы обновит отображаемые оценки." : language === "en" ? "Changing the scale updates displayed grades." : "Шкаланы өзгерту пән бағаларын қайта есептейді."}</small>
              </section>

              <section className="panel settings-card">
                <div className="settings-card-heading">
                  <span className="settings-icon">◌</span>
                  <div>
                    <h3>{t.notifications}</h3>
                    <p>{t.notificationsHint}</p>
                  </div>
                </div>
                <label className="settings-toggle">
                  <span>{t.notifications}</span>
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={(event) => setNotificationsEnabled(event.target.checked)}
                  />
                  <span className="toggle-track" aria-hidden="true" />
                </label>
              </section>

              <section className="panel settings-card">
                <div className="settings-card-heading">
                  <span className="settings-icon">◐</span>
                  <div>
                    <h3>{t.appearance}</h3>
                    <p>{t.languageLabel}</p>
                  </div>
                </div>
                <label htmlFor="settings-language">{t.languageLabel}</label>
                <select
                  id="settings-language"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                >
                  <option value="kk">Қазақша</option>
                  <option value="ru">Русский</option>
                  <option value="en">English</option>
                </select>
                <label className="settings-toggle settings-theme-toggle">
                  <span>{dark ? t.dark : t.light}</span>
                  <input
                    type="checkbox"
                    checked={dark}
                    onChange={(event) => setDark(event.target.checked)}
                  />
                  <span className="toggle-track" aria-hidden="true" />
                </label>
              </section>

              <section className="panel settings-card settings-about">
              <div className="about-visual">
  <img
    src="/images/about-bg.png"
    alt="Modern university"
  />
</div>
                <div className="settings-card-heading">
                  <span className="settings-icon">G</span>
                  <div>
                    <h3>{t.about}</h3>
                    <p>GRADELY · 2026</p>
                  </div>
                </div>
                <p>{t.aboutText}</p>
                <small className="settings-note">SMART ACADEMIC PERFORMANCE SYSTEM</small>
              </section>
            </div>
          </section>
        )}

        {activePage === "grades" && (
          <section className="content-grid grades-page">
            <div className="panel grade-panel">
              <div className="panel-heading">
                <div>
                  <div className="eyebrow">{t.record}</div>
                  <h2>{t.recent}</h2>
                </div>
                <span className="count-badge">{grades.length}</span>
              </div>

              <input
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.search}
              />

              {filteredGrades.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">▤</div>
                  <p>{grades.length === 0 ? t.empty : t.noResults}</p>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{t.subject}</th>
                        <th>{t.result}</th>
                        <th>{t.grade}</th>
                        <th>{t.date}</th>
                        <th>{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredGrades.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.subject}</strong>
                            <small className="subject-credit">
                              {t.creditShort}: {item.credit}
                            </small>
                          </td>
                          <td>
                            <strong>{item.score}/{item.maxScore}</strong>
                            <small className="subject-credit">
                              {item.percent.toFixed(1)}%
                            </small>
                          </td>
                          <td>
                            <span className="grade-pill">
                              {getFivePoint(item.percent, gradingScale)}
                            </span>
                          </td>
                          <td>{item.date}</td>
                          <td>
                            <div className="row-actions">
                              <button
                                className="edit-button"
                                type="button"
                                onClick={() => editGrade(item)}
                                title={t.edit}
                              >
                                ✎
                              </button>
                              <button
                                className="delete-button"
                                type="button"
                                onClick={() => deleteGrade(item.id)}
                                title={t.delete}
                              >
                                ×
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        <footer>
          <span>GRADELY © 2026</span>
          <span>SMART ACADEMIC PERFORMANCE SYSTEM</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
