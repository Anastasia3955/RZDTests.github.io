const STORAGE_KEY = "rzd-digital-literacy-modules-v3";
const USER_DB_KEY = "rzd-digital-literacy-users-v2";
const ACTIVE_USER_KEY = "rzd-digital-literacy-active-user-v1";
const API_ENABLED = false; // данные хранятся в браузере пользователя
const PASS_SCORE = 70;

const i18n = {
  ru: {
    brandTitle: "РЖД Цифровая грамотность",
    brandSubtitle: "Учебные модули для сотрудников",
    appKicker: "Адаптивная обучающая система",
    navOverview: "Обзор",
    navInstruction: "Инструкция",
    navDiagnostic: "Диагностика",
    navModules: "Модули",
    navReport: "Отчет",
    navJournal: "Журнал",
    resetProgress: "Сбросить прогресс",
    logoutButton: "Выйти",
    overview: "Обзор",
    instruction: "Инструкция",
    diagnostic: "Диагностика",
    modules: "Модули",
    report: "Отчет",
    journal: "Журнал",
    loginSubtitle: "Вход в учебную базу сотрудников",
    loginKicker: "Авторизация",
    loginTitle: "Вход по логину и паролю",
    loginLabel: "Логин",
    passwordLabel: "Пароль",
    loginButton: "Войти",
    loginHint: "Введите логин и пароль учетной записи или зарегистрируйтесь в форме справа.",
    navAdmin: "Админ-панель",
    admin: "Админ-панель",
    roleAdmin: "Администратор",
    roleUser: "Сотрудник",
    adminStatsTitle: "Сводка по системе",
    adminStatsUsers: "Пользователей",
    adminStatsAttempts: "Всего попыток",
    adminStatsAvg: "Средний результат",
    adminStatsToday: "Попыток сегодня",
    adminTestsTitle: "Управление тестами",
    adminTestsHint: "Выберите модуль, чтобы добавить, изменить или удалить вопросы теста. Изменения сразу видны всем пользователям этого браузера.",
    adminModuleLabel: "Модуль",
    adminQuestionsCount: "вопросов",
    adminAddQuestion: "Добавить вопрос",
    adminEdit: "Изменить",
    adminDelete: "Удалить",
    adminNewQuestionTitle: "Новый вопрос",
    adminEditQuestionTitle: "Редактирование вопроса",
    adminQuestionText: "Текст вопроса",
    adminOption: "Вариант",
    adminCorrect: "Правильный вариант",
    adminExplanation: "Пояснение к ответу",
    adminSave: "Сохранить вопрос",
    adminCancel: "Отмена",
    adminNeedFields: "Заполните текст вопроса и все четыре варианта ответа.",
    adminDeleteConfirm: "Удалить этот вопрос из теста?",
    adminUsersHint: "Здесь можно сбросить прогресс сотрудника, сменить его пароль или удалить учетную запись.",
    adminResetUser: "Сбросить",
    adminChangePassword: "Пароль",
    adminDeleteUser: "Удалить",
    adminDeleteUserConfirm: "Удалить учетную запись и все ее результаты?",
    adminPasswordPrompt: "Новый пароль для пользователя",
    adminCannotDeleteSelf: "Нельзя удалить учетную запись, под которой выполнен вход.",
    adminLastActivity: "Последняя активность",
    adminRoleCol: "Роль",
    adminActionsCol: "Действия",
    adminNoActivity: "—",

    loginError: "Неверный логин или пароль.",
    registerKicker: "Регистрация",
    registerTitle: "Новый пользователь",
    registerLoginLabel: "Логин для входа",
    registerPasswordLabel: "Пароль",
    registerButton: "Зарегистрироваться",
    registerNeedFields: "Заполните фамилию, имя, логин и пароль.",
    registerDuplicate: "Такой логин уже есть в базе.",
    registerSuccess: "Пользователь зарегистрирован и добавлен в базу.",
    readiness: "готовности",
    fullNameMissing: "ФИО не указано",
    overallProgressLabel: "Общий прогресс",
    completedModulesLabel: "Завершено модулей",
    averageScoreLabel: "Средний результат тестов",
    averageScoreHint: "Учитываются только пройденные тесты.",
    fioTitle: "Данные обучающегося",
    lastNameLabel: "Фамилия",
    firstNameLabel: "Имя",
    patronymicLabel: "Отчество",
    saveFio: "Сохранить ФИО",
    routeTitleText: "Рекомендуемый порядок",
    goLearning: "Перейти к обучению",
    scenarioTitle: "РЖД-сценарий дня",
    skillMapTitle: "Карта навыков",
    nextActionsTitle: "Ближайшие действия",
    modulesToPass: "Модули для прохождения",
    theory: "Теория",
    test: "Тест",
    theoryRead: "Теория изучена",
    markTheory: "Отметить теорию изученной",
    goToTest: "Перейти к тесту",
    testAgain: "Пройти тест заново",
    finishTest: "Завершить тест",
    passScore: "Проходной результат",
    answered: "Отвечено",
    questions: "Вопросов",
    testLocked: "Сначала прочитайте теорию и отметьте ее как изученную.",
    result: "Результат",
    yourAnswer: "Ваш ответ",
    correctAnswer: "Правильный ответ",
    correct: "Верно",
    wrong: "Неверно",
    needAllAnswers: "Ответьте на все вопросы модуля.",
    passed: "Модуль зачтен. Можно переходить дальше.",
    failed: "Результат ниже проходного. Повторите теорию и пройдите тест заново.",
    notStarted: "Не начат",
    theoryDone: "Теория изучена",
    retryNeeded: "Тест нужно повторить",
    completed: "Завершен",
    testNotPassed: "не пройден",
    openModule: "Открыть модуль",
    professionalValue: "Профессиональная польза",
    testBrief: "Перед тестом повторите",
    completedHintStart: "Начните с теории и теста по первому модулю.",
    completedHintContinue: "Продолжайте проходить оставшиеся модули.",
    from: "из",
    nextStep: "Следующий шаг",
    profile: "Профиль",
    completedLabel: "Завершено",
    averageResult: "Средний результат",
    reportTitle: "Итоговый отчет по обучению",
    theoryCol: "Теория",
    testCol: "Тест",
    progressCol: "Прогресс",
    userBaseTitle: "База пользователей",
    userBaseHint: "ФИО связано с логином, поэтому при изменении ФИО отчет обновляется для текущего пользователя.",
    userCol: "Пользователь",
    loginCol: "Логин",
    currentUser: "Текущий пользователь",
    calendarTitle: "Календарь прохождения тестов",
    surveyStatsTitle: "Статистика опросов",
    testingJournalTitle: "Журнал тестирования",
    noJournal: "Пока нет пройденных тестов.",
    globalJournalHint: "В журнале отображаются все пользователи базы, дата, время, модуль и количество попыток.",
    attempts: "Попыток",
    lastAttempt: "Последняя попытка",
    successfulAttempts: "Успешно",
    dateCol: "Дата",
    timeCol: "Время",
    attemptCol: "Попытка",
    userAttemptsCol: "Всего попыток",
    scoreCol: "Результат",
    statusCol: "Статус",
    routeLabels: ["Горячие клавиши", "Windows", "Безопасность", "Excel", "Word", "Отчеты"],
    placeholders: ["Колесникова", "Анастасия", "Евгеньевна"]
  },
  en: {
    brandTitle: "RZD Digital Literacy",
    brandSubtitle: "Training modules for employees",
    appKicker: "Adaptive learning system",
    navOverview: "Overview",
    navInstruction: "Instruction",
    navDiagnostic: "Learning",
    navModules: "Modules",
    navReport: "Report",
    navJournal: "Journal",
    resetProgress: "Reset progress",
    logoutButton: "Log out",
    overview: "Overview",
    instruction: "Instruction",
    diagnostic: "Learning",
    modules: "Modules",
    report: "Report",
    journal: "Journal",
    loginSubtitle: "Employee training database login",
    loginKicker: "Authorization",
    loginTitle: "Login and password",
    loginLabel: "Login",
    passwordLabel: "Password",
    loginButton: "Sign in",
    loginHint: "Enter your account login and password or register using the form on the right.",
    navAdmin: "Admin panel",
    admin: "Admin panel",
    roleAdmin: "Administrator",
    roleUser: "Employee",
    adminStatsTitle: "System summary",
    adminStatsUsers: "Users",
    adminStatsAttempts: "Total attempts",
    adminStatsAvg: "Average score",
    adminStatsToday: "Attempts today",
    adminTestsTitle: "Test management",
    adminTestsHint: "Select a module to add, edit, or delete test questions. Changes are immediately visible to all users of this browser.",
    adminModuleLabel: "Module",
    adminQuestionsCount: "questions",
    adminAddQuestion: "Add question",
    adminEdit: "Edit",
    adminDelete: "Delete",
    adminNewQuestionTitle: "New question",
    adminEditQuestionTitle: "Edit question",
    adminQuestionText: "Question text",
    adminOption: "Option",
    adminCorrect: "Correct option",
    adminExplanation: "Answer explanation",
    adminSave: "Save question",
    adminCancel: "Cancel",
    adminNeedFields: "Fill in the question text and all four options.",
    adminDeleteConfirm: "Delete this question from the test?",
    adminUsersHint: "Here you can reset an employee's progress, change their password, or delete the account.",
    adminResetUser: "Reset",
    adminChangePassword: "Password",
    adminDeleteUser: "Delete",
    adminDeleteUserConfirm: "Delete this account and all its results?",
    adminPasswordPrompt: "New password for user",
    adminCannotDeleteSelf: "You cannot delete the account you are signed in with.",
    adminLastActivity: "Last activity",
    adminRoleCol: "Role",
    adminActionsCol: "Actions",
    adminNoActivity: "—",

    loginError: "Incorrect login or password.",
    registerKicker: "Registration",
    registerTitle: "New user",
    registerLoginLabel: "Login for access",
    registerPasswordLabel: "Password",
    registerButton: "Register",
    registerNeedFields: "Fill in last name, first name, login, and password.",
    registerDuplicate: "This login already exists in the database.",
    registerSuccess: "The user has been registered and added to the database.",
    readiness: "ready",
    fullNameMissing: "Full name is not set",
    overallProgressLabel: "Overall progress",
    completedModulesLabel: "Completed modules",
    averageScoreLabel: "Average test score",
    averageScoreHint: "Only completed tests are included.",
    fioTitle: "Learner details",
    lastNameLabel: "Last name",
    firstNameLabel: "First name",
    patronymicLabel: "Middle name",
    saveFio: "Save full name",
    routeTitleText: "Recommended path",
    goLearning: "Start learning",
    scenarioTitle: "RZD scenario of the day",
    skillMapTitle: "Skill map",
    nextActionsTitle: "Next actions",
    modulesToPass: "Modules to complete",
    theory: "Theory",
    test: "Test",
    theoryRead: "Theory completed",
    markTheory: "Mark theory as completed",
    goToTest: "Go to test",
    testAgain: "Retake test",
    finishTest: "Finish test",
    passScore: "Pass score",
    answered: "Answered",
    questions: "Questions",
    testLocked: "Read the theory and mark it as completed first.",
    result: "Score",
    yourAnswer: "Your answer",
    correctAnswer: "Correct answer",
    correct: "Correct",
    wrong: "Wrong",
    needAllAnswers: "Answer all questions in the module.",
    passed: "Module passed. You can continue.",
    failed: "The result is below the pass score. Review the theory and retake the test.",
    notStarted: "Not started",
    theoryDone: "Theory completed",
    retryNeeded: "Test needs retake",
    completed: "Completed",
    testNotPassed: "not passed",
    openModule: "Open module",
    professionalValue: "Professional value",
    testBrief: "Before the test, review",
    completedHintStart: "Start with theory and the first module test.",
    completedHintContinue: "Continue with the remaining modules.",
    from: "of",
    nextStep: "Next step",
    profile: "Profile",
    completedLabel: "Completed",
    averageResult: "Average result",
    reportTitle: "Final learning report",
    theoryCol: "Theory",
    testCol: "Test",
    progressCol: "Progress",
    userBaseTitle: "User database",
    userBaseHint: "The full name is linked to the login, so updating it refreshes the current user's report.",
    userCol: "User",
    loginCol: "Login",
    currentUser: "Current user",
    calendarTitle: "Test calendar",
    surveyStatsTitle: "Survey statistics",
    testingJournalTitle: "Testing journal",
    noJournal: "No completed tests yet.",
    globalJournalHint: "The journal shows all database users, date, time, module, and attempt count.",
    attempts: "Attempts",
    lastAttempt: "Last attempt",
    successfulAttempts: "Passed",
    dateCol: "Date",
    timeCol: "Time",
    attemptCol: "Attempt",
    userAttemptsCol: "Total attempts",
    scoreCol: "Score",
    statusCol: "Status",
    routeLabels: ["Hotkeys", "Windows", "Security", "Excel", "Word", "Reports"],
    placeholders: ["Ivanova", "Anastasia", "Evgenievna"]
  }
};

function tr(key) {
  return i18n[appState?.lang || "ru"][key] || i18n.ru[key] || key;
}

function tx(ru, en) {
  return { ru, en };
}

function q(ru, en, optionsRu, optionsEn, answer, explanationRu, explanationEn) {
  return {
    text: tx(ru, en),
    options: tx(optionsRu, optionsEn),
    answer,
    explanation: tx(explanationRu, explanationEn)
  };
}

const modules = [
  {
    id: "hotkeys",
    shortTitle: tx("Горячие клавиши Windows", "Windows hotkeys"),
    title: tx("Операционная эффективность: горячие клавиши Windows", "Operational efficiency: Windows hotkeys"),
    subtitle: tx(
      "Быстрое управление окнами, файлами, текстом, поиском и безопасной блокировкой рабочего места.",
      "Fast control of windows, files, text, search, and secure workstation locking."
    ),
    professionalValue: tx(
      "Сотрудник быстрее переключается между отчетом, таблицей, письмом и проводником, не теряя контекст рабочей задачи.",
      "The employee switches faster between a report, spreadsheet, email, and File Explorer without losing task context."
    ),
    rzdCase: tx(
      "Ситуация: специалист сверяет заявку в Excel, письмо от подразделения и папку с актами. Alt + Tab, Win + стрелки и Ctrl + F позволяют выполнить сверку без постоянного поиска окон мышью.",
      "Scenario: an employee compares an Excel request register, a department email, and a folder with acts. Alt + Tab, Win + arrows, and Ctrl + F make the check faster."
    ),
    testBrief: tx(
      ["блокировку рабочего места", "управление окнами", "копирование и отмену действий", "поиск и снимки экрана"],
      ["workstation locking", "window management", "copying and undoing actions", "search and screenshots"]
    ),
    theory: [
      {
        title: tx("Почему горячие клавиши важны в работе", "Why hotkeys matter at work"),
        paragraphs: tx([
          "Горячие клавиши Windows – это сочетания клавиш, которые выполняют команду без поиска кнопки мышью. В офисной и производственной работе это сокращает время на повторяющиеся действия: переключение между окнами, сохранение документа, поиск строки, копирование фрагмента, блокировка компьютера.",
          "Для сотрудников ОАО «РЖД» такие приемы полезны при работе с отчетами, заявками, папками подразделений и корпоративными порталами. Сотрудник не отвлекается на лишние действия и быстрее возвращается к сути задачи: проверить данные, найти документ, исправить таблицу или подготовить файл к отправке."
        ], [
          "Windows hotkeys are key combinations that run commands without searching for buttons with a mouse. In office and operational work, they reduce time spent on repetitive actions: switching windows, saving documents, searching, copying, and locking the computer.",
          "For RZD employees, these techniques are useful when working with reports, requests, department folders, and corporate portals. The employee spends less time on mechanics and more on checking data and preparing documents."
        ])
      },
      {
        title: tx("Навигация и безопасность рабочего места", "Navigation and workstation security"),
        paragraphs: tx([
          "Win открывает меню «Пуск», Win + S открывает поиск Windows, Win + D показывает рабочий стол, Alt + Tab переключает окна. Win + L блокирует компьютер. Последнее сочетание особенно важно: рабочее место с открытыми служебными документами нельзя оставлять без блокировки.",
          "Win + Tab открывает представление задач. Оно удобно, если открыто много окон: Excel с реестром заявок, Word с пояснением, браузер с инструкцией, проводник с документами. Через это представление легче найти нужное окно."
        ], [
          "Win opens Start, Win + S opens Windows Search, Win + D shows the desktop, and Alt + Tab switches windows. Win + L locks the computer. Locking is especially important when official documents are open.",
          "Win + Tab opens Task View. It helps when several windows are open: Excel with a request register, Word with notes, a browser with instructions, and File Explorer with documents."
        ]),
        table: tx([
          ["Сочетание", "Назначение", "Где использовать"],
          ["Win + L", "Блокировка компьютера", "Уход от рабочего места"],
          ["Alt + Tab", "Переключение окон", "Отчет, письмо, таблица"],
          ["Win + S", "Поиск Windows", "Запуск Excel, Word, проводника"],
          ["Win + D", "Показать рабочий стол", "Быстрый доступ к ярлыкам"],
          ["Win + Tab", "Представление задач", "Поиск нужного окна"]
        ], [
          ["Shortcut", "Purpose", "Where to use"],
          ["Win + L", "Lock computer", "Leaving the workstation"],
          ["Alt + Tab", "Switch windows", "Report, email, spreadsheet"],
          ["Win + S", "Windows Search", "Open Excel, Word, Explorer"],
          ["Win + D", "Show desktop", "Quick access to shortcuts"],
          ["Win + Tab", "Task View", "Find the needed window"]
        ])
      },
      {
        title: tx("Окна, текст, файлы и скриншоты", "Windows, text, files, and screenshots"),
        paragraphs: tx([
          "Win + стрелка влево или вправо закрепляет окно на половине экрана. Это удобно для одновременной работы с инструкцией и таблицей. Ctrl + C копирует, Ctrl + X вырезает, Ctrl + V вставляет, Ctrl + Z отменяет действие, Ctrl + Y повторяет отмененное действие.",
          "Ctrl + F ищет текст в документе или на странице. F2 переименовывает выделенный файл. Win + Shift + S делает снимок выбранной области экрана. Такой скриншот удобно прикреплять к обращению в поддержку или к инструкции для коллег."
        ], [
          "Win + Left/Right arrow snaps a window to half of the screen. This is useful for working with an instruction and a spreadsheet side by side. Ctrl + C copies, Ctrl + X cuts, Ctrl + V pastes, Ctrl + Z undoes, Ctrl + Y redoes.",
          "Ctrl + F searches inside a document or page. F2 renames the selected file. Win + Shift + S captures a selected screen area, which is useful for support requests or instructions."
        ]),
        table: tx([
          ["Сочетание", "Назначение", "Пример РЖД-задачи"],
          ["Ctrl + F", "Поиск", "Найти номер заявки в реестре"],
          ["F2", "Переименование", "Переименовать акт по дате"],
          ["Win + ← / →", "Разделить экран", "Сравнить инструкцию и таблицу"],
          ["Win + Shift + S", "Снимок экрана", "Зафиксировать ошибку формы"],
          ["Ctrl + S", "Сохранение", "Сохранить отчет после правки"]
        ], [
          ["Shortcut", "Purpose", "RZD task example"],
          ["Ctrl + F", "Search", "Find a request number in a register"],
          ["F2", "Rename", "Rename an act by date"],
          ["Win + ← / →", "Split screen", "Compare instruction and spreadsheet"],
          ["Win + Shift + S", "Screenshot", "Capture a form error"],
          ["Ctrl + S", "Save", "Save a report after editing"]
        ])
      }
    ],
    test: [
      q("Какое сочетание блокирует компьютер?", "Which shortcut locks the computer?", ["Win + L", "Ctrl + P", "Alt + F4", "Ctrl + A"], ["Win + L", "Ctrl + P", "Alt + F4", "Ctrl + A"], 0, "Win + L блокирует рабочее место.", "Win + L locks the workstation."),
      q("Как быстро переключиться между открытыми окнами?", "How do you quickly switch between open windows?", ["Alt + Tab", "Ctrl + S", "Win + L", "F2"], ["Alt + Tab", "Ctrl + S", "Win + L", "F2"], 0, "Alt + Tab переключает активные окна.", "Alt + Tab switches active windows."),
      q("Что делает Win + D?", "What does Win + D do?", ["Показывает рабочий стол", "Удаляет файл", "Печатает документ", "Открывает корзину"], ["Shows the desktop", "Deletes a file", "Prints a document", "Opens Recycle Bin"], 0, "Win + D показывает или возвращает рабочий стол.", "Win + D shows or restores the desktop."),
      q("Как открыть поиск Windows?", "How do you open Windows Search?", ["Win + S", "Ctrl + B", "Alt + F4", "Shift + Delete"], ["Win + S", "Ctrl + B", "Alt + F4", "Shift + Delete"], 0, "Win + S открывает системный поиск.", "Win + S opens system search."),
      q("Как переименовать выделенный файл?", "How do you rename a selected file?", ["F2", "F5", "Ctrl + W", "Win + Tab"], ["F2", "F5", "Ctrl + W", "Win + Tab"], 0, "F2 используется для переименования.", "F2 is used for renaming."),
      q("Какое сочетание отменяет последнее действие?", "Which shortcut undoes the last action?", ["Ctrl + Z", "Ctrl + Y", "Ctrl + T", "Ctrl + P"], ["Ctrl + Z", "Ctrl + Y", "Ctrl + T", "Ctrl + P"], 0, "Ctrl + Z отменяет последнее действие.", "Ctrl + Z undoes the last action."),
      q("Как сделать снимок выбранной области экрана?", "How do you capture a selected screen area?", ["Win + Shift + S", "Ctrl + Shift + T", "Ctrl + S", "Win + D"], ["Win + Shift + S", "Ctrl + Shift + T", "Ctrl + S", "Win + D"], 0, "Win + Shift + S открывает инструмент фрагмента экрана.", "Win + Shift + S opens screen snipping."),
      q("Какое сочетание открывает диспетчер задач напрямую?", "Which shortcut opens Task Manager directly?", ["Ctrl + Shift + Esc", "Ctrl + L", "Win + D", "Ctrl + U"], ["Ctrl + Shift + Esc", "Ctrl + L", "Win + D", "Ctrl + U"], 0, "Ctrl + Shift + Esc открывает диспетчер задач.", "Ctrl + Shift + Esc opens Task Manager."),
      q("Что делает Ctrl + F?", "What does Ctrl + F do?", ["Открывает поиск", "Закрывает Windows", "Переименовывает файл", "Печатает"], ["Opens search", "Shuts down Windows", "Renames a file", "Prints"], 0, "Ctrl + F ищет текст в активном окне.", "Ctrl + F searches in the active window."),
      q("Как закрепить окно на половине экрана?", "How do you snap a window to half of the screen?", ["Win + стрелка", "Ctrl + Enter", "Alt + Shift", "F1"], ["Win + arrow", "Ctrl + Enter", "Alt + Shift", "F1"], 0, "Win + стрелки управляют положением окна.", "Win + arrows manage window position."),
      q("Какое сочетание восстанавливает закрытую вкладку браузера?", "Which shortcut restores a closed browser tab?", ["Ctrl + Shift + T", "Ctrl + T", "Ctrl + W", "Win + L"], ["Ctrl + Shift + T", "Ctrl + T", "Ctrl + W", "Win + L"], 0, "Ctrl + Shift + T возвращает последнюю закрытую вкладку.", "Ctrl + Shift + T restores the last closed tab."),
      q("Как выделить все файлы в папке?", "How do you select all files in a folder?", ["Ctrl + A", "Ctrl + I", "Alt + Tab", "Win + S"], ["Ctrl + A", "Ctrl + I", "Alt + Tab", "Win + S"], 0, "Ctrl + A выделяет все объекты.", "Ctrl + A selects all items."),
      q("Какое сочетание опасно удалением без корзины?", "Which shortcut deletes without Recycle Bin?", ["Shift + Delete", "Ctrl + V", "Win + Tab", "Ctrl + B"], ["Shift + Delete", "Ctrl + V", "Win + Tab", "Ctrl + B"], 0, "Shift + Delete удаляет без помещения в корзину.", "Shift + Delete deletes without Recycle Bin."),
      q("Как быстро сохранить отчет?", "How do you quickly save a report?", ["Ctrl + S", "Ctrl + P", "Ctrl + L", "Ctrl + W"], ["Ctrl + S", "Ctrl + P", "Ctrl + L", "Ctrl + W"], 0, "Ctrl + S сохраняет файл.", "Ctrl + S saves the file."),
      q("Для чего удобно использовать Win + стрелка вправо?", "What is Win + Right arrow useful for?", ["Разместить окно справа", "Удалить лист", "Изменить пароль", "Открыть печать"], ["Snap window to the right", "Delete a sheet", "Change password", "Open print"], 0, "Это помогает работать с двумя окнами рядом.", "It helps work with two windows side by side."),
      q("Какое сочетание закрывает активное окно?", "Which shortcut closes the active window?", ["Alt + F4", "Ctrl + F", "Win + D", "F2"], ["Alt + F4", "Ctrl + F", "Win + D", "F2"], 0, "Alt + F4 закрывает активное окно.", "Alt + F4 closes the active window."),
      q("Как открыть новую вкладку в браузере?", "How do you open a new browser tab?", ["Ctrl + T", "Ctrl + W", "Ctrl + P", "Win + S"], ["Ctrl + T", "Ctrl + W", "Ctrl + P", "Win + S"], 0, "Ctrl + T создает новую вкладку.", "Ctrl + T opens a new tab."),
      q("Как выделить адресную строку браузера?", "How do you focus the browser address bar?", ["Ctrl + L", "Ctrl + Z", "F2", "Win + L"], ["Ctrl + L", "Ctrl + Z", "F2", "Win + L"], 0, "Ctrl + L выделяет адресную строку.", "Ctrl + L focuses the address bar.")
    ]
  },
  {
    id: "windows",
    shortTitle: tx("Среда Windows", "Windows environment"),
    title: tx("Рабочая среда Windows: навигация и управление файлами", "Windows workspace: navigation and file management"),
    subtitle: tx("Рабочий стол, проводник, папки, поиск, параметры, корзина и организация служебных документов.", "Desktop, File Explorer, folders, search, settings, Recycle Bin, and document organization."),
    professionalValue: tx("Помогает быстро находить нужный отчет, не терять версии документов и аккуратно работать с папками подразделений.", "Helps find reports quickly, avoid losing document versions, and manage department folders accurately."),
    rzdCase: tx("Ситуация: за день поступили акты, ведомости и таблицы заявок. Нужно разложить файлы по месяцу, подразделению и типу документа, чтобы руководитель быстро нашел последнюю версию.", "Scenario: acts, sheets, and request files arrived during the day. They must be sorted by month, department, and document type so the manager can find the latest version."),
    testBrief: tx(["проводник", "имена файлов", "поиск и сортировку", "корзину и параметры Windows"], ["File Explorer", "file names", "search and sorting", "Recycle Bin and Windows settings"]),
    theory: [
      {
        title: tx("Основные элементы Windows", "Main Windows elements"),
        paragraphs: tx([
          "Windows предоставляет рабочую среду для запуска программ, хранения файлов, подключения устройств и настройки компьютера. Основные элементы: рабочий стол, меню «Пуск», панель задач, область уведомлений, окна программ и проводник.",
          "Рабочий стол лучше использовать для ярлыков и временных файлов, а не как единственный архив документов. Для служебной информации нужна структура папок, где понятно, к какому периоду, подразделению и задаче относится документ."
        ], [
          "Windows provides a workspace for launching programs, storing files, connecting devices, and configuring the computer. Key elements include the desktop, Start menu, taskbar, notification area, program windows, and File Explorer.",
          "The desktop is best used for shortcuts and temporary files, not as the only document archive. Official information needs a clear folder structure by period, department, and task."
        ])
      },
      {
        title: tx("Проводник и организация папок", "File Explorer and folder organization"),
        paragraphs: tx([
          "Проводник Windows показывает диски, папки, документы, загрузки, рабочий стол и сетевые расположения. Через него создают папки, копируют, перемещают, переименовывают, удаляют и ищут файлы.",
          "Для РЖД-задач удобно использовать единый принцип именования: дата, тип документа, подразделение, версия. Например: 2026-05-отчет-заявки-ПЧ12.xlsx. Такое имя помогает найти файл через месяц и отличить последнюю версию от черновика."
        ], [
          "File Explorer shows drives, folders, documents, downloads, desktop, and network locations. It is used to create folders, copy, move, rename, delete, and search files.",
          "For RZD tasks, a consistent naming rule is useful: date, document type, department, version. For example: 2026-05-request-report-PCH12.xlsx."
        ]),
        table: tx([
          ["Действие", "Как выполнить", "Пример"],
          ["Создать папку", "Правая кнопка → Создать → Папку", "Папка «Отчеты/2026/Май»"],
          ["Переименовать", "F2", "Добавить дату и подразделение"],
          ["Копировать", "Ctrl + C → Ctrl + V", "Сделать копию перед правкой"],
          ["Переместить", "Ctrl + X → Ctrl + V", "Перенести файл в архив"],
          ["Восстановить", "Корзина → Восстановить", "Вернуть ошибочно удаленный файл"]
        ], [
          ["Action", "How to do it", "Example"],
          ["Create folder", "Right click → New → Folder", "Reports/2026/May folder"],
          ["Rename", "F2", "Add date and department"],
          ["Copy", "Ctrl + C → Ctrl + V", "Create a copy before editing"],
          ["Move", "Ctrl + X → Ctrl + V", "Move a file to archive"],
          ["Restore", "Recycle Bin → Restore", "Restore a mistakenly deleted file"]
        ])
      },
      {
        title: tx("Поиск, сортировка и параметры", "Search, sorting, and settings"),
        paragraphs: tx([
          "Поиск в проводнике помогает найти файл по части имени, типу или дате изменения. Запрос *.xlsx показывает книги Excel, а слово «заявки» помогает найти документы с этим словом в названии. Сортировка по дате изменения показывает последнюю версию файла.",
          "В параметрах Windows настраивают экран, язык ввода, принтеры, сеть, устройства и обновления. Сотруднику важно уметь проверить подключение к сети, выбрать принтер, изменить масштаб экрана и понять, почему документ не печатается."
        ], [
          "File Explorer search can find a file by part of its name, type, or modification date. The query *.xlsx shows Excel workbooks, and a keyword helps locate documents by name.",
          "Windows Settings manage display, input language, printers, network, devices, and updates. Employees should be able to check network connection, choose a printer, and adjust display scale."
        ])
      }
    ],
    test: [
      q("Для чего используется проводник Windows?", "What is File Explorer used for?", ["Работа с файлами и папками", "Создание формул", "Печать билетов", "Настройка шрифта Word"], ["Working with files and folders", "Creating formulas", "Printing tickets", "Setting Word font"], 0, "Проводник управляет файлами и папками.", "File Explorer manages files and folders."),
      q("Какое имя файла лучше для отчета РЖД?", "Which file name is best for an RZD report?", ["2026-05-отчет-заявки-ПЧ12.xlsx", "новый.xlsx", "1.xlsx", "таблица последняя.xlsx"], ["2026-05-request-report-PCH12.xlsx", "new.xlsx", "1.xlsx", "final table.xlsx"], 0, "Имя содержит дату, смысл и подразделение.", "The name contains date, meaning, and department."),
      q("Где восстановить обычным образом удаленный локальный файл?", "Where can a normally deleted local file be restored?", ["В корзине", "В меню Пуск", "В Excel", "В браузере"], ["Recycle Bin", "Start menu", "Excel", "Browser"], 0, "Корзина хранит многие удаленные локальные файлы.", "Recycle Bin stores many deleted local files."),
      q("Как найти все Excel-файлы в папке?", "How can you find all Excel files in a folder?", ["*.xlsx", "*.docx", "print", "Alt + F4"], ["*.xlsx", "*.docx", "print", "Alt + F4"], 0, "Маска *.xlsx ищет книги Excel.", "The *.xlsx mask searches Excel workbooks."),
      q("Что показывает панель задач?", "What does the taskbar show?", ["Открытые и закрепленные приложения", "Только удаленные файлы", "Только свойства принтера", "Только формулы"], ["Open and pinned apps", "Only deleted files", "Only printer properties", "Only formulas"], 0, "Панель задач помогает переключаться между программами.", "The taskbar helps switch between programs."),
      q("Что лучше сделать перед правкой важного файла?", "What should you do before editing an important file?", ["Создать копию", "Удалить архив", "Переименовать случайно", "Отключить сеть"], ["Create a copy", "Delete archive", "Rename randomly", "Turn off network"], 0, "Копия защищает от потери исходной версии.", "A copy protects the original version."),
      q("Для чего сортируют файлы по дате изменения?", "Why sort files by modification date?", ["Найти последнюю версию", "Изменить язык", "Проверить звук", "Создать формулу"], ["Find the latest version", "Change language", "Check sound", "Create a formula"], 0, "Дата изменения помогает найти свежий файл.", "Modification date helps find the newest file."),
      q("Где настраиваются принтеры?", "Where are printers configured?", ["Параметры Windows", "Корзина", "Формулы Excel", "Оглавление Word"], ["Windows Settings", "Recycle Bin", "Excel formulas", "Word table of contents"], 0, "Принтеры настраиваются в параметрах устройств.", "Printers are configured in device settings."),
      q("Почему рабочий стол не должен быть архивом всех документов?", "Why should the desktop not be the only document archive?", ["Сложнее искать и контролировать версии", "Windows не хранит файлы", "Там нельзя создать папку", "Все файлы удаляются"], ["Harder to search and control versions", "Windows does not store files there", "Folders cannot be created", "All files are deleted"], 0, "Нужна понятная структура папок.", "A clear folder structure is needed."),
      q("Что делать с зависшей программой?", "What should you do with a frozen app?", ["Открыть диспетчер задач", "Удалить все документы", "Выключить монитор", "Переименовать диск"], ["Open Task Manager", "Delete all documents", "Turn off monitor", "Rename drive"], 0, "Диспетчер задач помогает завершить зависшее приложение.", "Task Manager can end a frozen app."),
      q("Какая привычка безопасна?", "Which habit is safe?", ["Блокировать компьютер при уходе", "Хранить пароль в документе", "Открывать любые вложения", "Удалять без проверки"], ["Lock computer when leaving", "Store password in a document", "Open any attachment", "Delete without checking"], 0, "Блокировка защищает открытые данные.", "Locking protects open data."),
      q("Что показывают свойства файла?", "What do file properties show?", ["Размер, путь, даты", "Только погоду", "Только сайты", "Только диаграммы"], ["Size, path, dates", "Only weather", "Only websites", "Only charts"], 0, "Свойства помогают проверить версию и расположение.", "Properties help check version and location."),
      q("Как создать папку в проводнике?", "How do you create a folder in Explorer?", ["Правая кнопка → Создать → Папку", "Ctrl + P", "Alt + Tab", "Win + L"], ["Right click → New → Folder", "Ctrl + P", "Alt + Tab", "Win + L"], 0, "Это стандартный способ создания папки.", "This is the standard way to create a folder."),
      q("Что означает расширение .docx?", "What does .docx mean?", ["Документ Word", "Книга Excel", "Архив", "Изображение"], ["Word document", "Excel workbook", "Archive", "Image"], 0, ".docx – формат Word.", ".docx is a Word format."),
      q("Что означает расширение .xlsx?", "What does .xlsx mean?", ["Книга Excel", "Документ Word", "PDF", "Программа"], ["Excel workbook", "Word document", "PDF", "Program"], 0, ".xlsx – формат Excel.", ".xlsx is an Excel format."),
      q("Для чего нужны сетевые папки?", "What are network folders for?", ["Совместное хранение служебных файлов", "Только для картинок", "Для удаления Windows", "Для изменения пароля"], ["Shared storage of official files", "Only for pictures", "Deleting Windows", "Changing password"], 0, "Сетевые папки помогают совместно работать с документами.", "Network folders support shared document work."),
      q("Что делать, если файл не найден вручную?", "What should you do if a file cannot be found manually?", ["Использовать поиск проводника", "Создать пустой файл с тем же именем", "Удалить папку", "Отключить монитор"], ["Use Explorer search", "Create empty file with same name", "Delete folder", "Turn off monitor"], 0, "Поиск помогает найти файл по имени, типу или дате.", "Search helps find by name, type, or date."),
      q("Что важно при хранении отчетов по месяцам?", "What is important when storing monthly reports?", ["Единая структура папок", "Случайные имена", "Хранение только на рабочем столе", "Отсутствие копий"], ["Consistent folder structure", "Random names", "Only desktop storage", "No copies"], 0, "Структура ускоряет поиск и снижает ошибки.", "Structure speeds search and reduces errors.")
    ]
  },
  {
    id: "security",
    shortTitle: tx("Цифровая безопасность", "Digital security"),
    title: tx("Цифровая безопасность и служебные данные", "Digital security and official data"),
    subtitle: tx("Пароли, вложения, ссылки, резервные копии, права доступа и аккуратная работа с корпоративной информацией.", "Passwords, attachments, links, backups, access rights, and careful work with corporate information."),
    professionalValue: tx("Снижает риск потери отчетов, случайной отправки данных и заражения рабочего компьютера.", "Reduces the risk of losing reports, accidental data sharing, and infecting the work computer."),
    rzdCase: tx("Ситуация: сотруднику пришло письмо с вложением «срочно_акт.exe». Правильное действие – не открывать файл, проверить отправителя и уточнить канал передачи.", "Scenario: an employee receives an attachment named urgent_act.exe. The right action is not to open it, check the sender, and verify the channel."),
    testBrief: tx(["пароли", "подозрительные письма", "резервные копии", "права доступа"], ["passwords", "suspicious emails", "backups", "access rights"]),
    theory: [
      {
        title: tx("Почему безопасность – часть цифровой грамотности", "Why security is part of digital literacy"),
        paragraphs: tx([
          "Цифровая грамотность включает не только умение работать с программами, но и безопасное поведение. Служебные документы, таблицы и переписка могут содержать важную информацию. Ошибка пользователя иногда опаснее технической неисправности: файл можно отправить не тому адресату, удалить без копии или открыть вредоносное вложение.",
          "В рабочей среде нужно соблюдать принцип минимально необходимого доступа: сотрудник должен видеть те документы, которые нужны для выполнения задач. Чем меньше лишних копий, открытых папок и неактуальных файлов, тем проще контролировать информацию."
        ], [
          "Digital literacy includes not only software skills but also safe behavior. Official documents, spreadsheets, and correspondence may contain important information. User mistakes can be more dangerous than technical issues.",
          "In a workplace, the least-necessary-access principle matters: employees should access only documents required for their tasks. Fewer unnecessary copies and outdated files mean better control."
        ])
      },
      {
        title: tx("Пароли, вложения и ссылки", "Passwords, attachments, and links"),
        paragraphs: tx([
          "Пароль нельзя хранить в открытом документе, отправлять в мессенджере или записывать на стикере рядом с монитором. Надежный пароль должен быть достаточно длинным и не повторяться во всех сервисах. Если система требует смены пароля, нельзя использовать очевидные варианты.",
          "Подозрительные вложения и ссылки нужно проверять до открытия. Опасны файлы с необычными расширениями, письма с давлением «срочно», ошибки в адресе отправителя и просьбы ввести пароль на неизвестной странице."
        ], [
          "Passwords must not be stored in open documents, sent through messengers, or written on a sticker near the monitor. A strong password should be long enough and not reused everywhere.",
          "Suspicious attachments and links must be checked before opening. Risk signs include unusual extensions, urgent pressure, sender address mistakes, and requests to enter passwords on unknown pages."
        ]),
        table: tx([
          ["Риск", "Правильное действие", "Почему"],
          ["Неизвестное вложение", "Не открывать, уточнить отправителя", "Можно получить вредоносный файл"],
          ["Ссылка на ввод пароля", "Проверить адрес сайта", "Можно попасть на поддельную страницу"],
          ["Файл с паролями", "Не хранить в открытом виде", "Пароли могут быть раскрыты"],
          ["Общий доступ", "Выдавать только нужным людям", "Снижается риск утечки"]
        ], [
          ["Risk", "Right action", "Why"],
          ["Unknown attachment", "Do not open, verify sender", "It may be malicious"],
          ["Password link", "Check website address", "It may be fake"],
          ["Password file", "Do not store openly", "Passwords may leak"],
          ["Shared access", "Give only to needed users", "Reduces leakage risk"]
        ])
      },
      {
        title: tx("Резервные копии и аккуратная отправка", "Backups and careful sending"),
        paragraphs: tx([
          "Перед массовыми изменениями в таблице или документе нужно сделать копию. Особенно это важно для отчетов, которые уже согласованы или переданы руководителю. Копия помогает вернуться к исходной версии, если формула, сортировка или фильтр были применены неверно.",
          "Перед отправкой файла следует проверить адресата, название файла, актуальность версии и наличие лишних данных. Если в таблице есть скрытые листы или фильтры, их нужно проверить отдельно. Нельзя отправлять служебную информацию в случайные каналы связи."
        ], [
          "Before major changes in a spreadsheet or document, create a copy. This is especially important for reports already approved or sent to a manager.",
          "Before sending a file, check the recipient, file name, version, and unnecessary data. Hidden sheets and filters should also be checked."
        ])
      }
    ],
    test: [
      q("Что делать с подозрительным вложением?", "What should you do with a suspicious attachment?", ["Не открывать и уточнить отправителя", "Сразу открыть", "Переслать всем", "Сохранить в автозагрузку"], ["Do not open and verify sender", "Open immediately", "Forward to everyone", "Save to startup"], 0, "Сначала проверяют источник.", "The source must be checked first."),
      q("Где нельзя хранить пароль?", "Where should a password not be stored?", ["В открытом файле Пароли.docx", "В памяти пользователя", "В утвержденном менеджере паролей", "В корпоративном регламенте"], ["In an open Passwords.docx file", "In user's memory", "In an approved password manager", "In corporate policy"], 0, "Открытый файл легко раскрыть.", "An open file is easy to expose."),
      q("Что проверить перед вводом пароля на сайте?", "What should be checked before entering a password on a website?", ["Адрес сайта", "Цвет кнопки", "Размер монитора", "Название принтера"], ["Website address", "Button color", "Monitor size", "Printer name"], 0, "Поддельные сайты часто отличаются адресом.", "Fake sites often differ by address."),
      q("Что сделать перед массовой правкой отчета?", "What should be done before mass editing a report?", ["Создать копию", "Удалить исходник", "Отключить проверку", "Переименовать случайно"], ["Create a copy", "Delete original", "Disable checking", "Rename randomly"], 0, "Копия позволяет восстановиться.", "A copy allows recovery."),
      q("Какой принцип доступа безопаснее?", "Which access principle is safer?", ["Минимально необходимый доступ", "Доступ всем без ограничений", "Один пароль на всех", "Публичная ссылка"], ["Least necessary access", "Access to everyone", "One password for all", "Public link"], 0, "Доступ должен быть ограничен задачей.", "Access should match the task."),
      q("Что проверить перед отправкой таблицы?", "What should be checked before sending a spreadsheet?", ["Адресата, версию, лишние данные", "Только цвет заливки", "Только размер окна", "Только заставку"], ["Recipient, version, unnecessary data", "Only fill color", "Only window size", "Only wallpaper"], 0, "Это снижает риск ошибочной отправки.", "This reduces incorrect sending risk."),
      q("Какой файл вызывает подозрение?", "Which file looks suspicious?", ["акт.exe", "отчет.xlsx", "письмо.docx", "скан.pdf"], ["act.exe", "report.xlsx", "letter.docx", "scan.pdf"], 0, ".exe – исполняемый файл.", ".exe is executable."),
      q("Что делать при письме с давлением «срочно введите пароль»?", "What should you do with an email pressuring you to enter a password urgently?", ["Проверить источник и не вводить сразу", "Ввести пароль", "Переслать пароль", "Отключить антивирус"], ["Check the source and do not enter immediately", "Enter password", "Forward password", "Disable antivirus"], 0, "Давление – частый признак фишинга.", "Pressure is a common phishing sign."),
      q("Почему опасны лишние копии служебных файлов?", "Why are unnecessary copies of official files risky?", ["Их труднее контролировать", "Они всегда быстрее", "Они улучшают безопасность", "Они печатаются сами"], ["They are harder to control", "They are always faster", "They improve security", "They print themselves"], 0, "Копии увеличивают риск устаревших и лишних данных.", "Copies increase outdated/uncontrolled data risk."),
      q("Что делать при уходе от компьютера?", "What should you do when leaving the computer?", ["Заблокировать рабочее место", "Оставить все открытым", "Сообщить пароль", "Удалить папки"], ["Lock workstation", "Leave everything open", "Share password", "Delete folders"], 0, "Блокировка защищает открытые документы.", "Locking protects open documents."),
      q("Что означает резервная копия?", "What is a backup copy?", ["Дополнительная копия для восстановления", "Случайное имя файла", "Удаление отчета", "Смена языка"], ["Additional copy for recovery", "Random file name", "Deleting report", "Changing language"], 0, "Резервная копия нужна для восстановления.", "Backup is used for recovery."),
      q("Как поступить с доступом к папке после окончания проекта?", "What should happen to folder access after a project ends?", ["Проверить и убрать лишний доступ", "Открыть всем", "Удалить все файлы", "Переименовать диск"], ["Review and remove unnecessary access", "Open to everyone", "Delete all files", "Rename drive"], 0, "Доступ должен оставаться актуальным.", "Access should stay relevant."),
      q("Что проверить в таблице перед отправкой?", "What should be checked in a spreadsheet before sending?", ["Скрытые листы и фильтры", "Только обои Windows", "Только громкость", "Только ярлык"], ["Hidden sheets and filters", "Only Windows wallpaper", "Only volume", "Only shortcut"], 0, "Скрытые данные могут уйти случайно.", "Hidden data may be sent accidentally."),
      q("Какой канал лучше для служебного документа?", "Which channel is better for an official document?", ["Разрешенный корпоративный канал", "Случайный личный чат", "Публичная ссылка", "Неизвестный сайт"], ["Approved corporate channel", "Random personal chat", "Public link", "Unknown website"], 0, "Служебные данные передают по утвержденным каналам.", "Official data should use approved channels."),
      q("Что делать, если случайно отправили не тот файл?", "What should you do if the wrong file was sent?", ["Сообщить ответственному и уточнить порядок действий", "Скрыть ошибку", "Удалить переписку", "Отправить пароль"], ["Inform the responsible person and clarify actions", "Hide the mistake", "Delete correspondence", "Send password"], 0, "Ошибку нужно быстро зафиксировать и исправить.", "The mistake must be reported and corrected quickly."),
      q("Зачем обновлять систему?", "Why update the system?", ["Для безопасности и стабильности", "Чтобы удалить документы", "Чтобы скрыть файлы", "Чтобы отключить клавиатуру"], ["For security and stability", "To delete documents", "To hide files", "To disable keyboard"], 0, "Обновления закрывают ошибки и уязвимости.", "Updates fix bugs and vulnerabilities."),
      q("Что нельзя делать с паролем?", "What must not be done with a password?", ["Передавать коллегам в чате", "Запоминать", "Менять по регламенту", "Использовать безопасно"], ["Send it to colleagues in chat", "Remember it", "Change by policy", "Use safely"], 0, "Пароль нельзя передавать.", "A password must not be shared."),
      q("Что полезно сделать с устаревшими файлами?", "What is useful for outdated files?", ["Перенести в архив по правилам", "Оставить среди текущих отчетов", "Разослать всем", "Сделать публичными"], ["Move to archive according to rules", "Leave among current reports", "Send to everyone", "Make public"], 0, "Архив отделяет старое от текущего.", "Archive separates old from current files.")
    ]
  },
  {
    id: "excel",
    shortTitle: tx("Microsoft Excel", "Microsoft Excel"),
    title: tx("Табличная аналитика: базовые инструменты Microsoft Excel", "Spreadsheet analytics: Microsoft Excel basics"),
    subtitle: tx("Создание таблиц, формулы, функции, фильтры, проверка данных, диаграммы и подготовка отчетов.", "Tables, formulas, functions, filters, data validation, charts, and report preparation."),
    professionalValue: tx("Помогает готовить реестры заявок, сводки по подразделениям, контроль сроков и расчет показателей без ручного пересчета.", "Helps prepare request registers, department summaries, deadline control, and metrics without manual recalculation."),
    rzdCase: tx("Ситуация: нужно подсчитать просроченные заявки по подразделениям и выделить строки с нулевым сроком. Для этого используются фильтр, СЧЕТЕСЛИ и условное форматирование.", "Scenario: overdue requests must be counted by department and rows with zero days highlighted. Filters, COUNTIF, and conditional formatting help."),
    testBrief: tx(["структуру книги", "формулы и функции", "фильтры", "проверку данных", "печать таблиц"], ["workbook structure", "formulas and functions", "filters", "data validation", "printing tables"]),
    theory: [
      {
        title: tx("Книга, лист, ячейка и диапазон", "Workbook, sheet, cell, and range"),
        paragraphs: tx([
          "Файл Excel называется книгой. Внутри книги находятся листы. Лист состоит из строк и столбцов, а пересечение строки и столбца называется ячейкой. Адрес ячейки состоит из буквы столбца и номера строки: A1, B5, C12.",
          "Диапазон – это группа ячеек, например A1:D20. При создании служебной таблицы важно использовать понятные заголовки, единый формат данных и не оставлять пустых строк внутри диапазона."
        ], [
          "An Excel file is called a workbook. A workbook contains sheets. A sheet consists of rows and columns; their intersection is a cell. A cell address consists of a column letter and row number: A1, B5, C12.",
          "A range is a group of cells, such as A1:D20. Official tables need clear headers, consistent data formats, and no empty rows inside the data range."
        ])
      },
      {
        title: tx("Формулы, функции и ссылки", "Formulas, functions, and references"),
        paragraphs: tx([
          "Формула начинается со знака =. Например, =B2*C2 умножает значения двух ячеек. Относительная ссылка меняется при копировании формулы, а абсолютная ссылка с символом $, например $A$1, остается закрепленной.",
          "Частые функции: СУММ, СРЗНАЧ, МИН, МАКС, ЕСЛИ, СЧЕТЕСЛИ, СЕГОДНЯ. В РЖД-отчетах они помогают считать количество заявок, контролировать просрочку, выводить статус и формировать итоговые показатели."
        ], [
          "A formula starts with =. For example, =B2*C2 multiplies two cell values. A relative reference changes when copied; an absolute reference with $, such as $A$1, stays fixed.",
          "Common functions include SUM, AVERAGE, MIN, MAX, IF, COUNTIF, TODAY. In RZD reports, they help count requests, control overdue items, return statuses, and calculate totals."
        ]),
        table: tx([
          ["Функция", "Пример", "Задача"],
          ["СУММ", "=СУММ(B2:B20)", "Итог заявок"],
          ["ЕСЛИ", "=ЕСЛИ(D2=0;\"Срочно\";\"Норма\")", "Статус по сроку"],
          ["СЧЕТЕСЛИ", "=СЧЕТЕСЛИ(E:E;\"Просрочено\")", "Количество просрочек"],
          ["СРЗНАЧ", "=СРЗНАЧ(C2:C20)", "Средний срок"],
          ["СЕГОДНЯ", "=СЕГОДНЯ()", "Текущая дата"]
        ], [
          ["Function", "Example", "Task"],
          ["SUM", "=SUM(B2:B20)", "Request total"],
          ["IF", "=IF(D2=0,\"Urgent\",\"OK\")", "Deadline status"],
          ["COUNTIF", "=COUNTIF(E:E,\"Overdue\")", "Overdue count"],
          ["AVERAGE", "=AVERAGE(C2:C20)", "Average deadline"],
          ["TODAY", "=TODAY()", "Current date"]
        ])
      },
      {
        title: tx("Фильтры, проверка данных и диаграммы", "Filters, data validation, and charts"),
        paragraphs: tx([
          "Фильтр показывает только строки, которые подходят под условие: подразделение, статус, дата, срок. Проверка данных ограничивает ввод списком допустимых значений, например «План», «В работе», «Выполнено», «Просрочено». Это снижает ошибки в статусах.",
          "Диаграммы помогают увидеть динамику и сравнение. Столбчатая диаграмма подходит для сравнения подразделений, линейная – для динамики по датам. Перед печатью таблицы нужно проверить область печати, ориентацию и масштаб."
        ], [
          "A filter shows only rows matching a condition: department, status, date, or deadline. Data validation restricts input to allowed values, such as Planned, In progress, Done, Overdue.",
          "Charts help see trends and comparisons. Column charts compare departments; line charts show dynamics over dates. Before printing, check print area, orientation, and scaling."
        ])
      }
    ],
    test: [
      q("Как называется файл Excel?", "What is an Excel file called?", ["Книга", "Абзац", "Слайд", "Архив"], ["Workbook", "Paragraph", "Slide", "Archive"], 0, "Файл Excel называется книгой.", "An Excel file is a workbook."),
      q("С какого знака начинается формула?", "What sign starts a formula?", ["=", "+", "#", "@"], ["=", "+", "#", "@"], 0, "Формула начинается со знака =.", "A formula starts with =."),
      q("Что такое диапазон A1:D10?", "What is range A1:D10?", ["Группа ячеек", "Имя принтера", "Тип файла", "Папка"], ["Group of cells", "Printer name", "File type", "Folder"], 0, "Диапазон – несколько ячеек.", "A range is multiple cells."),
      q("Какая функция складывает значения?", "Which function adds values?", ["СУММ", "ЕСЛИ", "СЕГОДНЯ", "ЛЕВСИМВ"], ["SUM", "IF", "TODAY", "LEFT"], 0, "СУММ складывает диапазон.", "SUM adds a range."),
      q("Как посчитать просроченные строки?", "How can overdue rows be counted?", ["СЧЕТЕСЛИ", "СРЗНАЧ", "МАКС", "СЕГОДНЯ"], ["COUNTIF", "AVERAGE", "MAX", "TODAY"], 0, "СЧЕТЕСЛИ считает по условию.", "COUNTIF counts by condition."),
      q("Для чего нужен фильтр?", "What is a filter for?", ["Показать строки по условию", "Закрыть книгу", "Удалить лист", "Изменить пароль"], ["Show rows by condition", "Close workbook", "Delete sheet", "Change password"], 0, "Фильтр отбирает строки.", "A filter selects rows."),
      q("Что ограничивает ввод статусом из списка?", "What restricts status input to a list?", ["Проверка данных", "Цвет заливки", "Масштаб", "Шрифт"], ["Data validation", "Fill color", "Scale", "Font"], 0, "Проверка данных задает допустимые значения.", "Data validation sets allowed values."),
      q("Что делает условное форматирование?", "What does conditional formatting do?", ["Выделяет данные по правилу", "Создает папку", "Печатает", "Блокирует ПК"], ["Highlights data by rule", "Creates folder", "Prints", "Locks PC"], 0, "Оно меняет оформление по условию.", "It changes formatting by condition."),
      q("Какая ссылка не меняется при копировании?", "Which reference does not change when copied?", ["$A$1", "A1", "A:D", "Лист"], ["$A$1", "A1", "A:D", "Sheet"], 0, "Абсолютная ссылка закреплена символом $.", "An absolute reference is fixed with $."),
      q("Какая диаграмма подходит для сравнения подразделений?", "Which chart suits department comparison?", ["Столбчатая", "Круговая всегда", "Текстовая", "Нет подходящей"], ["Column chart", "Always pie", "Text chart", "None"], 0, "Столбчатая диаграмма хорошо сравнивает категории.", "A column chart compares categories well."),
      q("Почему вредны пустые строки внутри таблицы?", "Why are empty rows inside a table bad?", ["Мешают диапазонам и фильтрам", "Удаляют Excel", "Запрещают печать", "Меняют пароль"], ["They break ranges and filters", "Delete Excel", "Prevent printing", "Change password"], 0, "Пустые строки нарушают обработку данных.", "Empty rows break data processing."),
      q("Что проверить перед печатью широкой таблицы?", "What should be checked before printing a wide table?", ["Область печати, масштаб, ориентацию", "Только обои", "Только пароль", "Только корзину"], ["Print area, scaling, orientation", "Only wallpaper", "Only password", "Only Recycle Bin"], 0, "Это влияет на вид печатной таблицы.", "These affect printed table layout."),
      q("Какая функция возвращает результат по условию?", "Which function returns a result by condition?", ["ЕСЛИ", "СУММ", "МИН", "СЕГОДНЯ"], ["IF", "SUM", "MIN", "TODAY"], 0, "ЕСЛИ проверяет условие.", "IF checks a condition."),
      q("Что делает «Форматировать как таблицу»?", "What does Format as Table do?", ["Оформляет диапазон с фильтрами", "Удаляет формулы", "Выключает Windows", "Создает папку"], ["Formats a range with filters", "Deletes formulas", "Shuts Windows down", "Creates folder"], 0, "Команда превращает диапазон в таблицу.", "It turns a range into a table."),
      q("Какой формат лучше для даты?", "Which format is best for dates?", ["Настоящий формат даты", "Текст с пробелами", "Случайные слова", "Картинка"], ["Real date format", "Text with spaces", "Random words", "Picture"], 0, "Даты нужно вводить как даты.", "Dates should be entered as dates."),
      q("Что такое лист Excel?", "What is an Excel sheet?", ["Рабочая область внутри книги", "Папка Windows", "Страница сайта", "Принтер"], ["Workspace inside a workbook", "Windows folder", "Website page", "Printer"], 0, "Книга состоит из листов.", "A workbook contains sheets."),
      q("Что лучше для статусов заявок?", "What is best for request statuses?", ["Единый список значений", "Свободный ввод как угодно", "Разные сокращения", "Пустые ячейки"], ["Single list of values", "Free random input", "Different abbreviations", "Empty cells"], 0, "Единый список упрощает фильтр и подсчет.", "A single list simplifies filtering and counting."),
      q("Что показывает линейная диаграмма лучше всего?", "What does a line chart show best?", ["Динамику по датам", "Пароли", "Имена файлов", "Папки"], ["Trend over dates", "Passwords", "File names", "Folders"], 0, "Линейная диаграмма подходит для динамики.", "A line chart suits trends.")
    ]
  },
  {
    id: "word",
    shortTitle: tx("Microsoft Word", "Microsoft Word"),
    title: tx("Деловое документоведение: базовые инструменты Microsoft Word", "Business documentation: Microsoft Word basics"),
    subtitle: tx("Создание, редактирование, оформление, печать и подготовка служебных документов с учетом требований ГОСТ.", "Creating, editing, formatting, printing, and preparing official documents with GOST-based requirements."),
    professionalValue: tx("Помогает оформлять заявления, инструкции, пояснительные записки, отчеты и приложения аккуратно и единообразно.", "Helps prepare statements, instructions, explanatory notes, reports, and appendices accurately and consistently."),
    rzdCase: tx("Ситуация: нужно оформить пояснительную записку к отчету: титульный лист, содержание, разделы, таблицы, рисунки и печать без съехавших страниц.", "Scenario: an explanatory note must be prepared: cover page, contents, sections, tables, figures, and printing without broken pages."),
    testBrief: tx(["стили", "абзацы и интервалы", "ГОСТ-поля", "оглавление", "печать"], ["styles", "paragraphs and spacing", "GOST margins", "table of contents", "printing"]),
    theory: [
      {
        title: tx("Структура документа Word", "Word document structure"),
        paragraphs: tx([
          "Word используют для служебных писем, заявлений, инструкций, отчетов, пояснительных записок и приложений. Документ состоит из страниц, абзацев, заголовков, списков, таблиц, рисунков, колонтитулов и номеров страниц.",
          "Хороший документ оформлен не пробелами вручную, а параметрами: стили, отступы, интервалы, выравнивание, разрывы страниц. Это делает документ устойчивым: при редактировании разделы не «разъезжаются»."
        ], [
          "Word is used for official letters, statements, instructions, reports, explanatory notes, and appendices. A document consists of pages, paragraphs, headings, lists, tables, figures, headers/footers, and page numbers.",
          "A good document is formatted with settings, not manual spaces: styles, indents, spacing, alignment, and page breaks. This keeps the document stable during editing."
        ])
      },
      {
        title: tx("ГОСТ и типовые параметры оформления", "GOST and common formatting settings"),
        paragraphs: tx([
          "В учебных и отчетных работах часто ориентируются на ГОСТ 7.32-2017: формат A4, левое поле 30 мм, правое 15 мм, верхнее и нижнее по 20 мм. В методических указаниях колледжа обычно уточняют шрифт Times New Roman 14, полуторный интервал, абзацный отступ 1,25 см и выравнивание по ширине.",
          "Для организационно-распорядительных документов применяют ГОСТ Р 7.0.97-2016. Он связан с реквизитами, датами, адресатом, подписью и приложениями. Важно сверять документ не только с ГОСТ, но и с методическими требованиями учебного заведения."
        ], [
          "Academic and report documents often refer to GOST 7.32-2017: A4 page, left margin 30 mm, right 15 mm, top and bottom 20 mm. College guidelines often specify Times New Roman 14, 1.5 line spacing, 1.25 cm first-line indent, and justified text.",
          "Administrative documents use GOST R 7.0.97-2016 for requisites, dates, addressee, signature, and appendices. Always check both GOST and local college guidelines."
        ]),
        table: tx([
          ["Параметр", "Частое требование", "Зачем"],
          ["Формат", "A4", "Единый размер"],
          ["Поля", "30/15/20/20 мм", "Переплет и читаемость"],
          ["Шрифт", "Times New Roman 14", "Единый вид"],
          ["Интервал", "1,5", "Удобство проверки"],
          ["Отступ", "1,25 см", "Начало абзаца"]
        ], [
          ["Setting", "Common requirement", "Why"],
          ["Format", "A4", "Standard size"],
          ["Margins", "30/15/20/20 mm", "Binding and readability"],
          ["Font", "Times New Roman 14", "Consistent view"],
          ["Spacing", "1.5", "Easy review"],
          ["Indent", "1.25 cm", "Paragraph start"]
        ])
      },
      {
        title: tx("Оглавление, таблицы, рисунки и печать", "Contents, tables, figures, and printing"),
        paragraphs: tx([
          "Автоматическое оглавление строится на стилях «Заголовок 1», «Заголовок 2». Если заголовки оформлены вручную, Word не сможет корректно собрать содержание. Таблицы и рисунки нужно подписывать единообразно: «Таблица 1 – Название», «Рисунок 1 – Название».",
          "Перед печатью нужно проверить предварительный просмотр: поля, номера страниц, ориентацию, пустые страницы, разрывы, переносы таблиц, актуальность оглавления. Для печати выбирают принтер, диапазон страниц, число копий и односторонний или двусторонний режим."
        ], [
          "Automatic contents are built from Heading 1 and Heading 2 styles. If headings are formatted manually, Word cannot build contents correctly. Tables and figures need consistent captions.",
          "Before printing, check preview: margins, page numbers, orientation, blank pages, breaks, table splits, and updated contents. Choose printer, page range, copies, and one-sided or two-sided mode."
        ])
      }
    ],
    test: [
      q("Для чего нужны стили Word?", "What are Word styles for?", ["Единое оформление и оглавление", "Удаление Windows", "Создание формул", "Настройка сети"], ["Consistent formatting and contents", "Deleting Windows", "Creating formulas", "Network setup"], 0, "Стили позволяют единообразно оформлять документ.", "Styles ensure consistent formatting."),
      q("Как начать раздел с новой страницы?", "How do you start a section on a new page?", ["Разрыв страницы", "Много Enter", "Много пробелов", "Переименование файла"], ["Page break", "Many Enter presses", "Many spaces", "Rename file"], 0, "Разрыв страницы – правильный способ.", "Page break is the correct way."),
      q("Какое левое поле часто указывают по ГОСТ 7.32-2017?", "What left margin is often specified by GOST 7.32-2017?", ["30 мм", "5 мм", "100 мм", "0 мм"], ["30 mm", "5 mm", "100 mm", "0 mm"], 0, "Левое поле 30 мм оставляет место для переплета.", "30 mm left margin leaves space for binding."),
      q("Какие верхнее и нижнее поля часто применяются?", "What top and bottom margins are often used?", ["20 мм", "5 мм", "45 мм", "80 мм"], ["20 mm", "5 mm", "45 mm", "80 mm"], 0, "Верхнее и нижнее поля часто 20 мм.", "Top and bottom margins are often 20 mm."),
      q("Что проверить перед печатью?", "What should be checked before printing?", ["Поля, страницы, оглавление", "Только обои", "Только корзину", "Только звук"], ["Margins, pages, contents", "Only wallpaper", "Only Recycle Bin", "Only sound"], 0, "Предпросмотр помогает увидеть ошибки.", "Preview helps find layout errors."),
      q("Что исправляет повторяющуюся ошибку?", "What fixes repeated errors?", ["Поиск и замена", "Корзина", "Фильтр Excel", "Диспетчер задач"], ["Find and Replace", "Recycle Bin", "Excel filter", "Task Manager"], 0, "Поиск и замена исправляет повторы.", "Find and Replace fixes repeated text."),
      q("Какой абзацный отступ часто требуют?", "What first-line indent is often required?", ["1,25 см", "10 см", "0 мм всегда", "5 строк"], ["1.25 cm", "10 cm", "Always 0 mm", "5 lines"], 0, "В учебных работах часто используют 1,25 см.", "Academic works often use 1.25 cm."),
      q("Почему нельзя выравнивать пробелами?", "Why should spaces not be used for alignment?", ["Оформление ломается", "Word не сохраняет", "Нельзя печатать", "Пропадает клавиатура"], ["Formatting breaks", "Word cannot save", "Printing is impossible", "Keyboard disappears"], 0, "Пробелы нестабильны при редактировании.", "Spaces are unstable during editing."),
      q("На чем строится автосодержание?", "What is automatic contents based on?", ["Стилях заголовков", "Цвете стола", "Имени принтера", "Размере корзины"], ["Heading styles", "Desktop color", "Printer name", "Recycle Bin size"], 0, "Оглавление строится по стилям.", "Contents are built from styles."),
      q("Где выбирают принтер и страницы?", "Where do you choose printer and pages?", ["Окно печати", "Ячейка Excel", "Меню языка", "Корзина"], ["Print dialog", "Excel cell", "Language menu", "Recycle Bin"], 0, "Параметры печати задаются в окне печати.", "Print settings are in the print dialog."),
      q("Как обычно подписывают рисунок?", "How is a figure usually captioned?", ["Рисунок 1 – Название", "Картинка", "Фото", "Без подписи"], ["Figure 1 – Title", "Picture", "Photo", "No caption"], 0, "Подпись должна быть понятной и нумерованной.", "Caption should be clear and numbered."),
      q("Что сделать с оглавлением перед сдачей?", "What should be done with contents before submission?", ["Обновить", "Удалить", "Скрыть", "Сделать картинкой"], ["Update", "Delete", "Hide", "Make an image"], 0, "После правок номера страниц меняются.", "Page numbers change after editing."),
      q("Какой шрифт часто требуют в учебных работах?", "Which font is often required in academic work?", ["Times New Roman 14", "Comic Sans 20", "Arial 8", "Любой"], ["Times New Roman 14", "Comic Sans 20", "Arial 8", "Any"], 0, "Частое требование – Times New Roman 14.", "A common requirement is Times New Roman 14."),
      q("Что такое колонтитул?", "What is a header/footer?", ["Область сверху или снизу страницы", "Тип формулы", "Папка", "Кнопка Windows"], ["Area at top or bottom of page", "Formula type", "Folder", "Windows button"], 0, "Колонтитулы используют для номеров и реквизитов.", "Headers/footers are used for page numbers and details."),
      q("Для чего нужны подписи таблиц?", "Why are table captions needed?", ["Чтобы понятно ссылаться на таблицу", "Чтобы удалить строки", "Чтобы сменить пароль", "Чтобы скрыть документ"], ["To refer to the table clearly", "To delete rows", "To change password", "To hide document"], 0, "Подпись связывает таблицу с текстом.", "Caption links table with text."),
      q("Какой ГОСТ связан с организационно-распорядительными документами?", "Which GOST relates to administrative documents?", ["ГОСТ Р 7.0.97-2016", "ГОСТ на клавиатуру", "Только Excel", "Нет такого"], ["GOST R 7.0.97-2016", "Keyboard GOST", "Only Excel", "No such thing"], 0, "ГОСТ Р 7.0.97-2016 описывает реквизиты документов.", "GOST R 7.0.97-2016 covers document requisites."),
      q("Что лучше использовать для перечисления задач?", "What is best for listing tasks?", ["Маркированный или нумерованный список", "Много пробелов", "Случайные табуляции", "Скриншот текста"], ["Bulleted or numbered list", "Many spaces", "Random tabs", "Screenshot of text"], 0, "Списки делают структуру понятной.", "Lists make structure clear."),
      q("Что делать после изменения заголовков?", "What should be done after changing headings?", ["Обновить оглавление", "Удалить титульный лист", "Сменить монитор", "Очистить корзину"], ["Update contents", "Delete cover page", "Change monitor", "Empty Recycle Bin"], 0, "Оглавление должно соответствовать новым заголовкам.", "Contents must match updated headings.")
    ]
  },
  {
    id: "reports",
    shortTitle: tx("Отчеты РЖД", "RZD reports"),
    title: tx("Служебные отчеты РЖД: качество данных и автоматизация", "RZD operational reports: data quality and automation"),
    subtitle: tx("Как собирать данные из таблиц, проверять статусы, готовить сводку и оформлять результат без ручных ошибок.", "How to collect spreadsheet data, check statuses, prepare summaries, and format results without manual errors."),
    professionalValue: tx("Связывает навыки Windows, Excel и Word с реальными задачами: реестры, сроки, статусы, сводки и пояснительные записки.", "Connects Windows, Excel, and Word skills with real tasks: registers, deadlines, statuses, summaries, and notes."),
    rzdCase: tx("Ситуация: руководитель просит к 16:00 сводку по заявкам подразделений. Нужно проверить исходные файлы, объединить строки, найти просрочку и подготовить краткое пояснение.", "Scenario: a manager asks for a department request summary by 16:00. Source files must be checked, rows combined, overdue items found, and a short note prepared."),
    testBrief: tx(["качество данных", "сводки", "контроль сроков", "пояснения к отчету"], ["data quality", "summaries", "deadline control", "report notes"]),
    theory: [
      {
        title: tx("Что такое качественные данные", "What is quality data"),
        paragraphs: tx([
          "Качественные данные – это данные, которые можно проверить, обработать и использовать для решения. В таблице должны быть единые статусы, заполненные обязательные поля, корректные даты, понятные единицы измерения и отсутствие дубликатов.",
          "В отчетах РЖД это особенно важно: если подразделение записано по-разному, статус введен с ошибкой или дата стала текстом, фильтр и формулы дадут неверный результат. Поэтому перед сводкой нужно провести первичную проверку."
        ], [
          "Quality data can be checked, processed, and used for decisions. A table should have consistent statuses, filled required fields, correct dates, clear units, and no duplicates.",
          "In RZD reports, this is especially important: if a department is written differently, a status has a typo, or a date is stored as text, filters and formulas may produce incorrect results."
        ])
      },
      {
        title: tx("Как готовить сводку", "How to prepare a summary"),
        paragraphs: tx([
          "Сводка начинается с проверки исходных файлов: актуальная ли версия, все ли подразделения прислали данные, нет ли пустых строк. Затем данные приводятся к единой структуре: одинаковые столбцы, одинаковые статусы, одинаковые форматы дат.",
          "После этого применяются фильтры, СЧЕТЕСЛИ, СУММ, условное форматирование и диаграммы. В Word можно подготовить краткое пояснение: что проверено, какие отклонения найдены, какие подразделения требуют внимания."
        ], [
          "A summary starts with source file checking: current version, all departments included, no empty rows. Then data is standardized: same columns, same statuses, same date formats.",
          "Then filters, COUNTIF, SUM, conditional formatting, and charts are applied. Word can be used to prepare a short explanation: what was checked, which deviations were found, and which departments need attention."
        ]),
        table: tx([
          ["Этап", "Действие", "Инструмент"],
          ["Сбор", "Проверить версии файлов", "Проводник"],
          ["Очистка", "Убрать пустые строки и дубли", "Excel"],
          ["Контроль", "Найти просрочки", "Фильтр, СЧЕТЕСЛИ"],
          ["Сводка", "Посчитать итоги", "СУММ, диаграмма"],
          ["Пояснение", "Описать результат", "Word"]
        ], [
          ["Stage", "Action", "Tool"],
          ["Collection", "Check file versions", "File Explorer"],
          ["Cleaning", "Remove empty rows and duplicates", "Excel"],
          ["Control", "Find overdue items", "Filter, COUNTIF"],
          ["Summary", "Calculate totals", "SUM, chart"],
          ["Explanation", "Describe result", "Word"]
        ])
      },
      {
        title: tx("Как избежать ручных ошибок", "How to avoid manual errors"),
        paragraphs: tx([
          "Главный способ снизить ошибки – не пересчитывать вручную то, что может считать формула. Для повторяющегося отчета создают шаблон: лист исходных данных, лист проверки, лист сводки и краткую инструкцию. Тогда каждую неделю меняются только исходные данные, а расчеты обновляются автоматически.",
          "Перед отправкой результата нужно проверить фильтры, скрытые строки, итоговые формулы, дату отчета, название файла и адресата. Хорошая сводка должна быть не только правильной, но и понятной для руководителя."
        ], [
          "The main way to reduce errors is not to calculate manually what formulas can calculate. A repeated report should use a template: source data sheet, check sheet, summary sheet, and a short instruction.",
          "Before sending results, check filters, hidden rows, totals, report date, file name, and recipient. A good summary must be correct and clear for the manager."
        ])
      }
    ],
    test: [
      q("Что относится к качественным данным?", "What is a sign of quality data?", ["Единые статусы и корректные даты", "Случайные статусы", "Пустые строки", "Дубликаты без проверки"], ["Consistent statuses and correct dates", "Random statuses", "Empty rows", "Unchecked duplicates"], 0, "Качественные данные можно надежно обработать.", "Quality data can be processed reliably."),
      q("С чего начинается подготовка сводки?", "What starts summary preparation?", ["Проверка исходных файлов", "Случайная печать", "Удаление формул", "Смена обоев"], ["Checking source files", "Random printing", "Deleting formulas", "Changing wallpaper"], 0, "Сначала проверяют актуальность и полноту данных.", "First check relevance and completeness."),
      q("Что помогает найти просроченные строки?", "What helps find overdue rows?", ["Фильтр по статусу", "Смена шрифта", "Отключение сети", "Переименование монитора"], ["Status filter", "Font change", "Network off", "Monitor rename"], 0, "Фильтр отбирает строки по условию.", "A filter selects rows by condition."),
      q("Какая функция считает строки по условию?", "Which function counts rows by condition?", ["СЧЕТЕСЛИ", "СУММ", "МИН", "СЕГОДНЯ"], ["COUNTIF", "SUM", "MIN", "TODAY"], 0, "СЧЕТЕСЛИ считает совпадения.", "COUNTIF counts matches."),
      q("Что нужно проверить перед отправкой сводки?", "What should be checked before sending a summary?", ["Фильтры, формулы, дату и адресата", "Только цвет", "Только звук", "Только ярлык"], ["Filters, formulas, date, recipient", "Only color", "Only sound", "Only shortcut"], 0, "Это снижает риск неверной сводки.", "This reduces summary errors."),
      q("Что лучше для еженедельного отчета?", "What is best for a weekly report?", ["Шаблон с формулами", "Новый файл с нуля", "Ручной подсчет", "Скриншоты вместо данных"], ["Template with formulas", "New file from scratch", "Manual counting", "Screenshots instead of data"], 0, "Шаблон уменьшает повторную работу.", "A template reduces repeated work."),
      q("Какой инструмент нужен для пояснительной записки?", "Which tool is useful for an explanatory note?", ["Word", "Корзина", "Диспетчер задач", "Калькулятор только"], ["Word", "Recycle Bin", "Task Manager", "Calculator only"], 0, "Пояснение удобно оформить в Word.", "A note is conveniently prepared in Word."),
      q("Что значит дубликат в реестре?", "What is a duplicate in a register?", ["Повтор одной и той же записи", "Новый лист", "Шрифт", "Папка"], ["Repeated same record", "New sheet", "Font", "Folder"], 0, "Дубликаты искажают итоги.", "Duplicates distort totals."),
      q("Почему даты не должны быть текстом?", "Why should dates not be text?", ["Их сложнее сортировать и фильтровать", "Они становятся паролем", "Они удаляют строки", "Они отключают Word"], ["Harder to sort and filter", "They become passwords", "They delete rows", "They disable Word"], 0, "Настоящие даты корректно обрабатываются.", "Real dates are processed correctly."),
      q("Какой лист полезен в шаблоне отчета?", "Which sheet is useful in a report template?", ["Лист проверки", "Лист случайных картинок", "Пустой лист без названия", "Скрытый пароль"], ["Check sheet", "Random pictures sheet", "Untitled blank sheet", "Hidden password"], 0, "Лист проверки помогает контролировать ошибки.", "A check sheet helps control errors."),
      q("Что делать с пустыми строками перед сводкой?", "What should be done with empty rows before summary?", ["Проверить и удалить при необходимости", "Оставить внутри данных", "Сделать красными", "Переименовать"], ["Check and remove if needed", "Leave inside data", "Make red", "Rename"], 0, "Пустые строки мешают обработке.", "Empty rows interfere with processing."),
      q("Что важно в названии итогового файла?", "What matters in the final file name?", ["Дата, тема, подразделение", "Случайный номер", "Только слово новый", "Смайлики"], ["Date, topic, department", "Random number", "Only word new", "Emojis"], 0, "Название помогает найти и отличить версию.", "Name helps find and distinguish versions."),
      q("Что показывает диаграмма в сводке?", "What does a chart show in a summary?", ["Сравнение и динамику", "Пароли", "Скрытые файлы", "Список принтеров"], ["Comparison and trend", "Passwords", "Hidden files", "Printer list"], 0, "Диаграмма визуализирует показатели.", "A chart visualizes metrics."),
      q("Почему ручной подсчет опасен?", "Why is manual counting risky?", ["Легко ошибиться и трудно проверить", "Он всегда точнее", "Он удаляет вирусы", "Он ускоряет печать"], ["Easy to make mistakes and hard to check", "Always more accurate", "Removes viruses", "Speeds printing"], 0, "Формулы проверяемее ручных действий.", "Formulas are more verifiable than manual actions."),
      q("Что делать, если подразделение не прислало данные?", "What if a department did not send data?", ["Отметить отсутствие и уточнить", "Придумать данные", "Удалить подразделение", "Скрыть строку"], ["Mark missing data and clarify", "Invent data", "Delete department", "Hide row"], 0, "Нельзя подменять отсутствующие данные.", "Missing data must not be invented."),
      q("Какой статус должен быть единообразным?", "Which status should be consistent?", ["Просрочено", "Просрочка/проср./поздно одновременно", "Любой текст", "Пусто"], ["Overdue", "Many inconsistent versions", "Any text", "Blank"], 0, "Единый статус помогает фильтровать.", "Consistent status supports filtering."),
      q("Что нужно сделать после обновления исходных данных?", "What should be done after source data update?", ["Проверить пересчет формул", "Удалить заголовки", "Отключить фильтр навсегда", "Сменить язык Windows"], ["Check formula recalculation", "Delete headers", "Disable filter forever", "Change Windows language"], 0, "Итоги должны обновиться корректно.", "Totals must update correctly."),
      q("Какой итог полезен руководителю?", "Which result is useful for a manager?", ["Краткая сводка с отклонениями", "Сырой файл без пояснений", "Случайный скриншот", "Пустая таблица"], ["Short summary with deviations", "Raw file without notes", "Random screenshot", "Empty table"], 0, "Руководителю нужны выводы и отклонения.", "A manager needs conclusions and deviations.")
    ]
  }
];

const TESTS_KEY = "rzd-digital-literacy-tests-v1";

function loadTestOverrides() {
  try {
    const saved = JSON.parse(localStorage.getItem(TESTS_KEY));
    if (saved && typeof saved === "object") return saved;
  } catch {
    // переопределений нет
  }
  return {};
}

function applyTestOverrides() {
  const overrides = loadTestOverrides();
  modules.forEach((module) => {
    if (Array.isArray(overrides[module.id]) && overrides[module.id].length) {
      module.test = overrides[module.id];
    }
  });
}

function saveTestOverrides() {
  const overrides = {};
  modules.forEach((module) => {
    overrides[module.id] = module.test;
  });
  localStorage.setItem(TESTS_KEY, JSON.stringify(overrides));
}

applyTestOverrides();

const scenarios = [
  tx("Проверьте, есть ли в таблице заявок строки со статусом «Просрочено», и подготовьте короткое пояснение для руководителя.", "Check whether the request table contains rows with the Overdue status and prepare a short note for the manager."),
  tx("Разложите полученные файлы по папкам: год, месяц, подразделение, тип документа. Затем переименуйте файл по единому правилу.", "Sort received files into folders by year, month, department, and document type. Rename the file using one rule."),
  tx("Перед отправкой отчета проверьте адресата, версию файла, скрытые листы Excel и актуальность оглавления Word.", "Before sending a report, check recipient, file version, hidden Excel sheets, and updated Word contents.")
];

const defaultState = {
  lang: "ru",
  person: { lastName: "", firstName: "", patronymic: "" },
  activeModule: "hotkeys",
  activeTab: "theory",
  modules: {}
};

let userDatabase = loadUserDatabase();
let activeUserId = localStorage.getItem(ACTIVE_USER_KEY);
let appState = loadState();
let currentView = "overview";
let globalJournal = [];
let globalJournalLoaded = false;

function cloneDefaultState() {
  return JSON.parse(JSON.stringify(defaultState));
}

function createModuleState() {
  return { theoryRead: false, answers: {}, score: null, submittedAnswers: null };
}

function loadFreshState() {
  const state = cloneDefaultState();
  modules.forEach((module) => {
    state.modules[module.id] = createModuleState();
  });
  return state;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeAnswersForCorrect(module, correctCount) {
  const answers = {};
  module.test.forEach((question, index) => {
    answers[index] = index < correctCount
      ? question.answer
      : (question.answer + 1) % question.options.ru.length;
  });
  return answers;
}

function seedUsers() {
  const rand = mulberry32(20260612);
  const people = [
    { login: "kolesnikova", password: "12345", lastName: "Колесникова", firstName: "Анастасия", patronymic: "Евгеньевна" },
    { login: "ivanova", password: "1111", lastName: "Иванова", firstName: "Мария", patronymic: "Петровна" },
    { login: "petrov", password: "2222", lastName: "Петров", firstName: "Илья", patronymic: "Сергеевич" },
    { login: "smirnov", password: "3333", lastName: "Смирнов", firstName: "Алексей", patronymic: "Викторович" },
    { login: "kuznetsova", password: "4444", lastName: "Кузнецова", firstName: "Ольга", patronymic: "Андреевна" },
    { login: "volkov", password: "5555", lastName: "Волков", firstName: "Дмитрий", patronymic: "Николаевич" },
    { login: "fedorova", password: "6666", lastName: "Федорова", firstName: "Екатерина", patronymic: "Сергеевна" },
    { login: "nikitin", password: "7777", lastName: "Никитин", firstName: "Павел", patronymic: "Олегович" },
    { login: "orlova", password: "8888", lastName: "Орлова", firstName: "Светлана", patronymic: "Игоревна" },
    { login: "makarov", password: "9999", lastName: "Макаров", firstName: "Сергей", patronymic: "Владимирович" },
    { login: "sokolova", password: "1234", lastName: "Соколова", firstName: "Татьяна", patronymic: "Михайловна" },
    { login: "belov", password: "4321", lastName: "Белов", firstName: "Андрей", patronymic: "Юрьевич" }
  ];

  const users = people.map((person) => ({
    id: `u-${person.login}`,
    login: person.login,
    password: person.password,
    role: "user",
    person: { lastName: person.lastName, firstName: person.firstName, patronymic: person.patronymic },
    state: { ...loadFreshState(), person: { lastName: person.lastName, firstName: person.firstName, patronymic: person.patronymic } },
    journal: []
  }));

  // траектория обучения: индекс текущего модуля и счетчик попыток по модулям
  const progressMap = users.map(() => ({ moduleIndex: 0, attempts: {} }));
  const now = new Date();
  const DAYS = 34;

  for (let dayOffset = DAYS; dayOffset >= 0; dayOffset -= 1) {
    // каждый день активны 1–3 сотрудника
    const activeCount = 1 + Math.floor(rand() * 3);
    const startIndex = Math.floor(rand() * users.length);
    for (let k = 0; k < activeCount; k += 1) {
      const userIndex = (startIndex + k * 5) % users.length;
      const user = users[userIndex];
      const track = progressMap[userIndex];
      const attemptsToday = 1 + Math.floor(rand() * 2);
      for (let a = 0; a < attemptsToday; a += 1) {
        const moduleIndex = Math.min(track.moduleIndex, modules.length - 1);
        const module = modules[moduleIndex];
        const total = module.test.length;
        const firstTry = !(track.attempts[module.id] > 0);
        // первый заход чаще ниже, пересдача выше
        const minShare = firstTry ? 0.5 : 0.7;
        const correct = Math.min(total, Math.floor(total * (minShare + rand() * (1 - minShare))) + (rand() > 0.5 ? 1 : 0));
        const score = Math.round((correct / total) * 100);
        track.attempts[module.id] = (track.attempts[module.id] || 0) + 1;

        const date = new Date(now);
        date.setDate(now.getDate() - dayOffset);
        date.setHours(8 + Math.floor(rand() * 10), Math.floor(rand() * 60), Math.floor(rand() * 60), 0);
        if (date > now) date.setTime(now.getTime() - Math.floor(rand() * 3600000));

        user.journal.push({
          id: `${module.id}-${date.getTime()}-${user.login}`,
          moduleId: module.id,
          attempt: track.attempts[module.id],
          score,
          correct,
          total,
          passed: score >= PASS_SCORE,
          createdAt: date.toISOString()
        });

        const moduleState = user.state.modules[module.id];
        moduleState.theoryRead = true;
        moduleState.answers = makeAnswersForCorrect(module, correct);
        moduleState.submittedAnswers = { ...moduleState.answers };
        moduleState.score = score;

        if (score >= PASS_SCORE && track.moduleIndex < modules.length) {
          track.moduleIndex += 1;
        }
        if (track.moduleIndex >= modules.length) {
          // все модули пройдены: изредка пересдает случайный модуль для улучшения
          track.moduleIndex = Math.floor(rand() * modules.length);
        }
      }
    }
  }

  users.forEach((user) => {
    user.journal.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  });

  users.push({
    id: "u-admin",
    login: "admin",
    password: "rzd-admin-2026",
    role: "admin",
    person: { lastName: "Морозов", firstName: "Дмитрий", patronymic: "Александрович" },
    state: { ...loadFreshState(), person: { lastName: "Морозов", firstName: "Дмитрий", patronymic: "Александрович" } },
    journal: []
  });

  return users;
}

function normalizeState(savedState, person) {
  const state = savedState ? { ...loadFreshState(), ...savedState } : loadFreshState();
  state.person = { ...defaultState.person, ...(person || state.person || {}) };
  modules.forEach((module) => {
    state.modules[module.id] = { ...createModuleState(), ...(state.modules?.[module.id] || {}) };
  });
  return state;
}

function normalizeUser(user) {
  const person = { ...defaultState.person, ...(user.person || user.state?.person || {}) };
  return {
    ...user,
    role: user.role || "user",
    person,
    state: normalizeState(user.state, person),
    journal: Array.isArray(user.journal) ? user.journal : []
  };
}

function loadUserDatabase() {
  try {
    const saved = JSON.parse(localStorage.getItem(USER_DB_KEY));
    if (Array.isArray(saved) && saved.length) return saved.map(normalizeUser);
  } catch {
    // стартовая база будет создана ниже
  }
  const seeded = seedUsers();
  localStorage.setItem(USER_DB_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveUserDatabase() {
  localStorage.setItem(USER_DB_KEY, JSON.stringify(userDatabase));
}

function getActiveUser() {
  return userDatabase.find((user) => user.id === activeUserId) || null;
}

function isAuthenticated() {
  return Boolean(getActiveUser());
}

function isAdmin() {
  return getActiveUser()?.role === "admin";
}

function buildDemoAnswers(module, wrongStep = 0) {
  return module.test.reduce((answers, question, index) => {
    const shouldMiss = wrongStep && (index + 1) % wrongStep === 0;
    answers[index] = shouldMiss ? (question.answer + 1) % question.options.ru.length : question.answer;
    return answers;
  }, {});
}

function scoreAnswers(module, answers) {
  const correct = module.test.reduce((sum, question, index) => (
    sum + (Number(answers[index]) === question.answer ? 1 : 0)
  ), 0);
  return Math.round((correct / module.test.length) * 100);
}

function applyUrlParameters() {
  const params = new URLSearchParams(window.location.search);
  const requestedLang = params.get("lang");
  if (["ru", "en"].includes(requestedLang)) appState.lang = requestedLang;

  const requestedModule = params.get("module");
  if (modules.some((module) => module.id === requestedModule)) appState.activeModule = requestedModule;

  const requestedTab = params.get("tab");
  if (["theory", "test"].includes(requestedTab)) appState.activeTab = requestedTab;

  const requestedView = params.get("view");
  if (["overview", "instruction", "diagnostic", "modules", "report", "journal", "admin"].includes(requestedView)) currentView = requestedView;
}

function loadState() {
  const user = getActiveUser();
  if (user) return normalizeState(user.state, user.person);
  return loadFreshState();
}

function saveState() {
  const user = getActiveUser();
  if (user) {
    user.person = { ...appState.person };
    user.state = appState;
    saveUserDatabase();
    syncStateToServer();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function resetState() {
  const lang = appState.lang;
  const person = { ...appState.person };
  appState = loadFreshState();
  appState.lang = lang;
  appState.person = person;
  localStorage.removeItem(STORAGE_KEY);
  const user = getActiveUser();
  if (user) {
    user.state = appState;
    user.journal = [];
    saveUserDatabase();
  }
  currentView = "overview";
  renderAll();
}

function text(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object" && ("ru" in value || "en" in value)) {
    return value[appState.lang] || value.ru || value.en;
  }
  return value ?? "";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getModule(id = appState.activeModule) {
  return modules.find((module) => module.id === id) || modules[0];
}

function getModuleState(id) {
  if (!appState.modules[id]) appState.modules[id] = createModuleState();
  return appState.modules[id];
}

function moduleProgress(id) {
  const state = getModuleState(id);
  if (state.theoryRead && state.score >= PASS_SCORE) return 100;
  const theoryPart = state.theoryRead ? 30 : 0;
  const answeredPart = Math.round((Object.keys(state.answers || {}).length / getModule(id).test.length) * 20);
  const scorePart = state.score === null ? 0 : Math.round(state.score * 0.5);
  return Math.min(99, theoryPart + answeredPart + scorePart);
}

function moduleStatus(id) {
  const state = getModuleState(id);
  if (state.theoryRead && state.score >= PASS_SCORE) return tr("completed");
  if (state.score !== null && state.score < PASS_SCORE) return tr("retryNeeded");
  if (state.theoryRead) return tr("theoryDone");
  return tr("notStarted");
}

function overallProgress() {
  return Math.round(modules.reduce((sum, module) => sum + moduleProgress(module.id), 0) / modules.length);
}

function completedCount() {
  return modules.filter((module) => moduleProgress(module.id) === 100).length;
}

function averageScore() {
  const scores = modules.map((module) => getModuleState(module.id).score).filter((score) => score !== null);
  if (!scores.length) return 0;
  return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
}

function fullName() {
  const parts = [appState.person.lastName, appState.person.firstName, appState.person.patronymic].filter(Boolean);
  return parts.length ? parts.join(" ") : tr("fullNameMissing");
}

function personName(person) {
  const parts = [person?.lastName, person?.firstName, person?.patronymic].filter(Boolean);
  return parts.length ? parts.join(" ") : tr("fullNameMissing");
}

async function apiRequest(path, options = {}) {
  if (!API_ENABLED) return null;
  try {
    const response = await fetch(path, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const payload = await response.json();
    return { ok: response.ok, status: response.status, payload };
  } catch {
    return null;
  }
}

function mergeServerUser(serverUser) {
  const normalized = normalizeUser(serverUser);
  const index = userDatabase.findIndex((item) => item.id === normalized.id);
  if (index >= 0) {
    userDatabase[index] = { ...userDatabase[index], ...normalized };
  } else {
    userDatabase.push(normalized);
  }
  saveUserDatabase();
  return normalized;
}

async function bootstrapServerDatabase() {
  const response = await apiRequest("/api/users");
  if (!response?.ok || !Array.isArray(response.payload.users)) return;
  response.payload.users.forEach((serverUser) => {
    const existing = userDatabase.find((item) => item.id === serverUser.id);
    mergeServerUser({
      ...serverUser,
      password: existing?.password || "",
      state: existing?.state,
      journal: existing?.journal || []
    });
  });
  await refreshGlobalJournal();
}

async function refreshGlobalJournal() {
  const response = await apiRequest("/api/journal");
  if (!response?.ok || !Array.isArray(response.payload.entries)) return;
  globalJournal = response.payload.entries;
  globalJournalLoaded = true;
}

function syncStateToServer() {
  const user = getActiveUser();
  if (!user || !API_ENABLED) return;
  apiRequest("/api/state", {
    method: "POST",
    body: JSON.stringify({
      userId: user.id,
      person: user.person,
      state: user.state
    })
  });
}

function syncAttemptToServer(entry) {
  const user = getActiveUser();
  if (!user || !API_ENABLED) return;
  apiRequest("/api/attempts", {
    method: "POST",
    body: JSON.stringify({ userId: user.id, entry })
  });
}

function enrichJournalEntry(entry, user) {
  return {
    ...entry,
    userId: user.id,
    userLogin: user.login,
    userName: personName(user.person)
  };
}

function allJournalEntries() {
  if (API_ENABLED && globalJournalLoaded) {
    return globalJournal.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  const byId = new Map();
  globalJournal.forEach((entry) => byId.set(entry.id, entry));
  userDatabase.forEach((user) => {
    (user.journal || []).forEach((entry) => {
      byId.set(entry.id, enrichJournalEntry(entry, user));
    });
  });
  return [...byId.values()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function loginUser(login, password) {
  const serverResponse = await apiRequest("/api/login", {
    method: "POST",
    body: JSON.stringify({ login, password })
  });
  if (serverResponse?.ok && serverResponse.payload.user) {
    const user = mergeServerUser({ ...serverResponse.payload.user, password });
    activeUserId = user.id;
    localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
    appState = normalizeState(user.state, user.person);
    currentView = "overview";
    await refreshGlobalJournal();
    return true;
  }
  if (serverResponse && !serverResponse.ok) return false;

  const user = userDatabase.find((item) => item.login === login && item.password === password);
  if (!user) return false;
  activeUserId = user.id;
  localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
  appState = normalizeState(user.state, user.person);
  currentView = "overview";
  return true;
}

async function registerUser({ login, password, person }) {
  if (!login || !password || !person.lastName || !person.firstName) {
    return { ok: false, message: tr("registerNeedFields") };
  }

  const serverResponse = await apiRequest("/api/register", {
    method: "POST",
    body: JSON.stringify({ login, password, person })
  });
  if (serverResponse?.ok && serverResponse.payload.user) {
    const user = mergeServerUser({ ...serverResponse.payload.user, password });
    activeUserId = user.id;
    localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
    appState = normalizeState(null, user.person);
    user.state = appState;
    user.journal = [];
    saveUserDatabase();
    syncStateToServer();
    await refreshGlobalJournal();
    currentView = "overview";
    return { ok: true };
  }
  if (serverResponse && !serverResponse.ok) {
    return {
      ok: false,
      message: serverResponse.status === 409 ? tr("registerDuplicate") : (serverResponse.payload.message || tr("registerNeedFields"))
    };
  }

  if (userDatabase.some((item) => item.login === login)) {
    return { ok: false, message: tr("registerDuplicate") };
  }
  const user = normalizeUser({
    id: `u-${Date.now()}`,
    login,
    password,
    role: "user",
    person,
    state: null,
    journal: []
  });
  userDatabase.push(user);
  activeUserId = user.id;
  localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
  appState = normalizeState(null, user.person);
  user.state = appState;
  saveUserDatabase();
  currentView = "overview";
  return { ok: true };
}

function logoutUser() {
  activeUserId = null;
  localStorage.removeItem(ACTIVE_USER_KEY);
  appState = loadFreshState();
  currentView = "overview";
  renderAll();
}

function journalEntries() {
  const user = getActiveUser();
  return (user?.journal || []).slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function formatDateTime(iso) {
  const date = new Date(iso);
  return {
    date: date.toLocaleDateString(appState.lang === "ru" ? "ru-RU" : "en-US"),
    time: date.toLocaleTimeString(appState.lang === "ru" ? "ru-RU" : "en-US", { hour: "2-digit", minute: "2-digit" })
  };
}

function addJournalEntry(module, score, correct) {
  const user = getActiveUser();
  if (!user) return;
  const attempt = (user.journal || []).filter((entry) => entry.moduleId === module.id).length + 1;
  const entry = {
    id: `${module.id}-${Date.now()}`,
    moduleId: module.id,
    attempt,
    score,
    correct,
    total: module.test.length,
    passed: score >= PASS_SCORE,
    createdAt: new Date().toISOString()
  };
  user.journal = [
    ...(user.journal || []),
    entry
  ];
  globalJournal = [
    enrichJournalEntry(entry, user),
    ...globalJournal.filter((item) => item.id !== entry.id)
  ];
  saveUserDatabase();
  syncAttemptToServer(entry);
}

function nextModule() {
  return modules.find((module) => moduleProgress(module.id) < 100) || modules[modules.length - 1];
}

async function switchView(view) {
  if ((view === "journal" || view === "admin") && !isAdmin()) view = "overview";
  currentView = view;
  if (view === "journal") await refreshGlobalJournal();
  renderAll();
}

function switchModule(id) {
  appState.activeModule = id;
  appState.activeTab = "theory";
  saveState();
  currentView = "diagnostic";
  renderAll();
}

function switchTab(tab) {
  appState.activeTab = tab;
  saveState();
  renderLearning();
}

function setLanguage(lang) {
  appState.lang = lang;
  document.documentElement.lang = lang;
  saveState();
  renderAll();
}

function renderI18n() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = tr(node.dataset.i18n);
  });
  document.querySelector('[data-tab="theory"]').textContent = tr("theory");
  document.querySelector('[data-tab="test"]').textContent = tr("test");
  const placeholders = tr("placeholders");
  document.getElementById("lastNameInput").placeholder = placeholders[0];
  document.getElementById("firstNameInput").placeholder = placeholders[1];
  document.getElementById("patronymicInput").placeholder = placeholders[2];
  document.getElementById("registerLastName").placeholder = placeholders[0];
  document.getElementById("registerFirstName").placeholder = placeholders[1];
  document.getElementById("registerPatronymic").placeholder = placeholders[2];
  document.querySelectorAll(".route-labels span").forEach((span, index) => {
    span.textContent = tr("routeLabels")[index];
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === appState.lang);
  });
}

function renderAuthShell() {
  const authenticated = isAuthenticated();
  document.getElementById("loginScreen").classList.toggle("is-visible", !authenticated);
  document.querySelector(".app-shell").hidden = !authenticated;
}

function renderAll() {
  renderI18n();
  renderAuthShell();
  if (!isAuthenticated()) return;

  if ((currentView === "journal" || currentView === "admin") && !isAdmin()) currentView = "overview";
  document.querySelectorAll('.nav-item[data-view="journal"], .nav-item[data-view="admin"]').forEach((button) => {
    button.hidden = !isAdmin();
  });

  document.querySelectorAll(".view").forEach((view) => view.classList.remove("is-visible"));
  document.getElementById(`${currentView}View`).classList.add("is-visible");

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === currentView);
  });

  document.getElementById("viewTitle").textContent = tr(currentView);
  renderHeader();
  renderOverview();
  renderInstruction();
  renderLearning();
  renderModules();
  renderReport();
  renderJournal();
  renderAdmin();
}

function renderHeader() {
  document.getElementById("profileName").textContent = fullName();
  document.getElementById("levelBadge").textContent = `${overallProgress()}% ${tr("readiness")}`;
}

function renderOverview() {
  document.getElementById("lastNameInput").value = appState.person.lastName;
  document.getElementById("firstNameInput").value = appState.person.firstName;
  document.getElementById("patronymicInput").value = appState.person.patronymic;

  const progress = overallProgress();
  document.getElementById("overallProgress").textContent = `${progress}%`;
  document.getElementById("overallBar").style.width = `${progress}%`;
  document.getElementById("completedModules").textContent = `${completedCount()} ${tr("from")} ${modules.length}`;
  document.getElementById("completedHint").textContent = completedCount() ? tr("completedHintContinue") : tr("completedHintStart");
  document.getElementById("averageScore").textContent = `${averageScore()}%`;

  document.getElementById("nextActions").innerHTML = buildNextActions().map((action) => `
    <article class="action-item">
      <strong>${escapeHtml(action.title)}</strong>
      <span>${escapeHtml(action.text)}</span>
    </article>
  `).join("");

  document.getElementById("scenarioCard").innerHTML = `
    <p>${escapeHtml(text(scenarios[new Date().getDate() % scenarios.length]))}</p>
    <button class="text-button" type="button" data-jump="diagnostic">${escapeHtml(tr("goLearning"))}</button>
  `;

  document.getElementById("skillMap").innerHTML = modules.map((module) => `
    <div class="skill-row">
      <span>${escapeHtml(text(module.shortTitle))}</span>
      <strong>${moduleProgress(module.id)}%</strong>
      <div class="mini-meter"><i style="width:${moduleProgress(module.id)}%"></i></div>
    </div>
  `).join("");

  modules.forEach((module) => {
    const station = document.querySelector(`[data-station="${module.id}"]`);
    if (!station) return;
    const progressValue = moduleProgress(module.id);
    station.classList.toggle("is-complete", progressValue === 100);
    station.classList.toggle("is-open", progressValue > 0 && progressValue < 100);
  });

}

function buildNextActions() {
  const module = nextModule();
  const state = getModuleState(module.id);
  if (!state.theoryRead) {
    return [
      { title: `${tr("theory")}: ${text(module.shortTitle)}`, text: text(module.professionalValue) },
      { title: tr("test"), text: appState.lang === "ru" ? "После теории откройте тест и ответьте на расширенный набор вопросов." : "After theory, open the test and answer the expanded question set." },
      { title: tr("scenarioTitle"), text: text(module.rzdCase) }
    ];
  }
  if (state.score === null || state.score < PASS_SCORE) {
    return [
      { title: `${tr("test")}: ${text(module.shortTitle)}`, text: appState.lang === "ru" ? "Наберите не менее 70%, после ответа появится разбор ошибок." : "Score at least 70%; answer review appears after submission." },
      { title: tr("testAgain"), text: appState.lang === "ru" ? "Тест можно пройти заново в любой момент." : "You can retake the test at any time." },
      { title: tr("testBrief"), text: text(module.testBrief).join(", ") }
    ];
  }
  return [
    { title: tr("completed"), text: appState.lang === "ru" ? "Модуль зачтен, можно переходить к следующему." : "The module is passed; continue to the next one." },
    { title: tr("report"), text: appState.lang === "ru" ? "Итоги сохраняются в отчете." : "Results are saved in the report." },
    { title: tr("professionalValue"), text: text(module.professionalValue) }
  ];
}

function renderInstruction() {
  const content = appState.lang === "ru" ? {
    title: "Инструкция пользователя",
    lead: "Раздел помогает пройти полный цикл работы в системе: от запуска и регистрации до изучения модуля, тестирования, повторной попытки и просмотра журнала результатов.",
    routeTitle: "Основной порядок работы",
    steps: [
      {
        title: "Вход в систему",
        text: "Откройте сайт обучающей системы в браузере по корпоративной ссылке. Все данные о прохождении модулей и тестов сохраняются автоматически и доступны при следующем входе с этого устройства."
      },
      {
        title: "Регистрация или вход",
        text: "Новый сотрудник заполняет фамилию, имя, отчество, логин и пароль. После регистрации запись появляется в базе пользователей. Если пользователь уже есть в базе, он входит по логину и паролю, а система загружает его сохраненный прогресс."
      },
      {
        title: "Проверка данных обучающегося",
        text: "На главном экране пользователь может уточнить ФИО. При сохранении данных результат и отчет относятся к текущей учетной записи, поэтому при изменении ФИО обновляется отображение результата именно этого пользователя."
      },
      {
        title: "Выбор учебного модуля",
        text: "Во вкладках «Диагностика» и «Модули» отображаются темы обучения, процент прохождения и текущий статус. Пользователь выбирает модуль, открывает теоретический блок и изучает материал."
      },
      {
        title: "Прохождение теста",
        text: "После прочтения теории нужно нажать кнопку отметки изучения и перейти к тесту. Система проверяет все ответы, показывает результат, правильные и неправильные варианты, а также пояснения к вопросам."
      },
      {
        title: "Повтор и контроль результата",
        text: "Если результат ниже проходного значения или пользователь хочет улучшить показатель, он нажимает «Пройти тест заново». В журнале сохраняются дата, время, модуль, номер попытки и итоговый процент."
      }
    ],
    checklistTitle: "Что можно проверить после работы",
    checklist: [
      "в отчете отображается ФИО текущего пользователя и итог по модулям;",
      "результаты тестов сохраняются автоматически и видны в отчете;",
      "администратору доступен журнал тестирования всех сотрудников;",
      "переключение языка меняет интерфейс, но не сбрасывает прогресс."
    ],
    actions: [
      { label: "Перейти к обучению", target: "diagnostic" },
      { label: "Открыть журнал", target: "journal" },
      { label: "Посмотреть отчет", target: "report" }
    ]
  } : {
    title: "User instruction",
    lead: "This section explains the full workflow: starting the system, registering, studying a module, taking a test, retaking it, and checking the result journal.",
    routeTitle: "Main workflow",
    steps: [
      {
        title: "Open the system",
        text: "Open the training system website in your browser using the corporate link. All module and test progress is saved automatically and is available the next time you sign in from this device."
      },
      {
        title: "Register or sign in",
        text: "A new employee enters last name, first name, middle name, login, and password. The new account is added to the user database. Existing users sign in with login and password, and the system loads saved progress."
      },
      {
        title: "Check learner data",
        text: "On the overview screen, the user can update full name fields. The report and result belong to the current account, so changing the full name refreshes the current user's displayed result."
      },
      {
        title: "Choose a learning module",
        text: "The Learning and Modules tabs show topics, progress percentage, and current status. The user selects a module, opens the theory block, and studies the material."
      },
      {
        title: "Take the test",
        text: "After reading the theory, the user marks it as completed and opens the test. The system checks the answers, shows the score, correct and wrong answers, and explanations."
      },
      {
        title: "Retake and control results",
        text: "If the result is below the pass score or the user wants to improve it, they press Retake test. The journal saves date, time, module, attempt number, and final percentage."
      }
    ],
    checklistTitle: "What can be checked after use",
    checklist: [
      "the report shows the current user's full name and module results;",
      "test results are saved automatically and shown in the report;",
      "the administrator can access the testing journal for all employees;",
      "language switching changes the interface without resetting progress."
    ],
    actions: [
      { label: "Start learning", target: "diagnostic" },
      { label: "Open journal", target: "journal" },
      { label: "View report", target: "report" }
    ]
  };

  document.getElementById("instructionPanel").innerHTML = `
    <div class="instruction-hero">
      <div>
        <p class="eyebrow">${escapeHtml(tr("appKicker"))}</p>
        <h2>${escapeHtml(content.title)}</h2>
        <p>${escapeHtml(content.lead)}</p>
      </div>
      <div class="instruction-route">
        <span>1</span>
        <i></i>
        <span>2</span>
        <i></i>
        <span>3</span>
        <i></i>
        <span>4</span>
      </div>
    </div>
    <div class="panel-head instruction-title">
      <h2>${escapeHtml(content.routeTitle)}</h2>
    </div>
    <div class="instruction-steps">
      ${content.steps.map((step, index) => `
        <article class="instruction-step">
          <span class="instruction-number">${index + 1}</span>
          <div>
            <h3>${escapeHtml(step.title)}</h3>
            <p>${escapeHtml(step.text)}</p>
          </div>
        </article>
      `).join("")}
    </div>
    <div class="instruction-bottom">
      <section class="instruction-checklist">
        <h3>${escapeHtml(content.checklistTitle)}</h3>
        <ul>${content.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="instruction-actions">
        ${content.actions.filter((action) => action.target !== "journal" || isAdmin()).map((action) => `<button class="secondary-button" type="button" data-jump="${escapeHtml(action.target)}">${escapeHtml(action.label)}</button>`).join("")}
      </section>
    </div>
  `;
}

function renderLearning() {
  const activeModule = getModule();
  const state = getModuleState(activeModule.id);

  document.getElementById("modulePicker").innerHTML = modules.map((module) => `
    <button class="module-pick ${module.id === activeModule.id ? "is-active" : ""}" type="button" data-module="${module.id}">
      <span>${escapeHtml(text(module.shortTitle))}</span>
      <strong>${moduleProgress(module.id)}% · ${escapeHtml(moduleStatus(module.id))}</strong>
      <div class="mini-meter"><i style="width:${moduleProgress(module.id)}%"></i></div>
    </button>
  `).join("");

  document.getElementById("activeModuleKicker").textContent = moduleStatus(activeModule.id);
  document.getElementById("activeModuleTitle").textContent = text(activeModule.title);
  document.getElementById("activeModuleProgress").textContent = `${moduleProgress(activeModule.id)}%`;

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === appState.activeTab);
  });
  document.querySelectorAll(".module-section").forEach((section) => section.classList.remove("is-visible"));
  document.getElementById(`${appState.activeTab}Panel`).classList.add("is-visible");

  renderTheory(activeModule, state);
  renderTest(activeModule, state);
}

function renderTheory(module, state) {
  document.getElementById("theoryPanel").innerHTML = `
    <div class="module-intro">
      <p>${escapeHtml(text(module.subtitle))}</p>
      <p><strong>${escapeHtml(tr("professionalValue"))}:</strong> ${escapeHtml(text(module.professionalValue))}</p>
      <p><strong>${escapeHtml(tr("scenarioTitle"))}:</strong> ${escapeHtml(text(module.rzdCase))}</p>
    </div>
    ${module.theory.map((section) => `
      <section class="theory-block">
        <h3>${escapeHtml(text(section.title))}</h3>
        ${(text(section.paragraphs) || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        ${section.list ? `<ul>${text(section.list).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        ${section.table ? renderInfoTable(text(section.table)) : ""}
      </section>
    `).join("")}
    <div class="toolbar">
      <button class="primary-button" type="button" id="markTheoryButton">${escapeHtml(state.theoryRead ? tr("theoryRead") : tr("markTheory"))}</button>
      <button class="secondary-button" type="button" data-open-test>${escapeHtml(tr("goToTest"))}</button>
    </div>
  `;
}

function renderInfoTable(rows) {
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr>${rows[0].map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead>
        <tbody>${rows.slice(1).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderTest(module, state) {
  const locked = !state.theoryRead;
  const submitted = state.score !== null && state.submittedAnswers;
  const answersForReview = state.submittedAnswers || state.answers || {};
  const answered = Object.keys(state.answers || {}).length;
  const brief = text(module.testBrief);
  document.getElementById("testPanel").innerHTML = `
    <div class="test-summary ${submitted ? state.score >= PASS_SCORE ? "is-pass" : "is-fail" : ""}">
      <p>${locked ? escapeHtml(tr("testLocked")) : `${escapeHtml(tr("questions"))}: ${module.test.length}. ${escapeHtml(tr("answered"))}: ${answered}. ${escapeHtml(tr("passScore"))}: ${PASS_SCORE}%.`}</p>
      <p><strong>${escapeHtml(tr("testBrief"))}:</strong> ${escapeHtml(brief.join(", "))}</p>
      ${submitted ? `<strong>${escapeHtml(tr("result"))}: ${state.score}% · ${escapeHtml(state.score >= PASS_SCORE ? tr("passed") : tr("failed"))}</strong>` : ""}
    </div>
    <div class="test-list">
      ${module.test.map((question, index) => {
        const userAnswer = answersForReview[index];
        const hasAnswer = userAnswer !== undefined;
        const isCorrect = Number(userAnswer) === question.answer;
        const statusClass = submitted ? isCorrect ? "is-correct" : "is-wrong" : "";
        return `
          <article class="question ${locked ? "is-disabled" : ""} ${statusClass}">
            <h3>${index + 1}. ${escapeHtml(text(question.text))}</h3>
            <div class="option-list">
              ${text(question.options).map((option, optionIndex) => `
                <label class="option ${submitted && optionIndex === question.answer ? "is-answer" : ""} ${submitted && hasAnswer && Number(userAnswer) === optionIndex && !isCorrect ? "is-user-wrong" : ""}">
                  <input type="radio" name="test-${module.id}-${index}" value="${optionIndex}" ${Number(state.answers[index]) === optionIndex ? "checked" : ""} ${locked || submitted ? "disabled" : ""}>
                  <span>${escapeHtml(option)}</span>
                </label>
              `).join("")}
            </div>
            ${submitted ? `
              <div class="answer-review">
                <strong>${escapeHtml(isCorrect ? tr("correct") : tr("wrong"))}</strong>
                <p>${escapeHtml(tr("yourAnswer"))}: ${escapeHtml(hasAnswer ? text(question.options)[userAnswer] : "—")}</p>
                <p>${escapeHtml(tr("correctAnswer"))}: ${escapeHtml(text(question.options)[question.answer])}</p>
                <p>${escapeHtml(text(question.explanation))}</p>
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
    <div class="toolbar">
      <button class="primary-button" type="button" id="submitTestButton" ${locked || submitted ? "disabled" : ""}>${escapeHtml(tr("finishTest"))}</button>
      <button class="secondary-button" type="button" id="retryTestButton">${escapeHtml(tr("testAgain"))}</button>
      <p class="inline-note" id="testMessage" role="status"></p>
    </div>
  `;
}

function renderModules() {
  document.getElementById("moduleGrid").innerHTML = modules.map((module) => {
    const progress = moduleProgress(module.id);
    const state = getModuleState(module.id);
    return `
      <article class="module-card">
        <div class="module-meta">
          <span class="module-level">${escapeHtml(text(module.shortTitle))}</span>
          <strong>${escapeHtml(moduleStatus(module.id))}</strong>
        </div>
        <h2>${escapeHtml(text(module.title))}</h2>
        <p>${escapeHtml(text(module.subtitle))}</p>
        <p><strong>${escapeHtml(tr("professionalValue"))}:</strong> ${escapeHtml(text(module.professionalValue))}</p>
        <p><strong>${escapeHtml(tr("test"))}:</strong> ${state.score === null ? escapeHtml(tr("testNotPassed")) : `${state.score}%`}</p>
        <div class="meter"><span style="width:${progress}%"></span></div>
        <div class="module-actions">
          <button class="secondary-button" type="button" data-module="${module.id}">${escapeHtml(tr("openModule"))}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderReport() {
  document.getElementById("reportPanel").innerHTML = `
    <div class="panel-head">
      <h2>${escapeHtml(tr("reportTitle"))}</h2>
      <span class="status-pill">${overallProgress()}% ${escapeHtml(tr("readiness"))}</span>
    </div>
    <div class="report-grid">
      <article class="report-block"><h3>${escapeHtml(tr("profile"))}</h3><p>${escapeHtml(fullName())}</p></article>
      <article class="report-block"><h3>${escapeHtml(tr("completedLabel"))}</h3><p>${completedCount()} ${escapeHtml(tr("from"))} ${modules.length}</p></article>
      <article class="report-block"><h3>${escapeHtml(tr("averageResult"))}</h3><p>${averageScore()}%</p></article>
      <article class="report-block"><h3>${escapeHtml(tr("nextStep"))}</h3><p>${escapeHtml(text(nextModule().title))}</p></article>
    </div>
    <div class="report-table">
      ${renderInfoTable([
        [tr("navModules"), tr("theoryCol"), tr("testCol"), tr("progressCol")],
        ...modules.map((module) => {
          const state = getModuleState(module.id);
          return [
            text(module.shortTitle),
            state.theoryRead ? tr("theoryDone") : tr("notStarted"),
            state.score === null ? tr("testNotPassed") : `${state.score}%`,
            `${moduleProgress(module.id)}%`
          ];
        })
      ])}
    </div>
  `;
}

function renderJournal() {
  if (!isAdmin()) return;
  const entries = allJournalEntries();
  renderCalendar(entries);
  renderSurveyStats(entries);
  renderTestingJournal(entries);
}

function renderCalendar(entries) {
  const base = entries.length ? new Date(entries[0].createdAt) : new Date();
  const year = base.getFullYear();
  const month = base.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;
  const byDay = entries.reduce((map, entry) => {
    const date = new Date(entry.createdAt);
    if (date.getFullYear() !== year || date.getMonth() !== month) return map;
    const day = date.getDate();
    map[day] = map[day] || [];
    map[day].push(entry);
    return map;
  }, {});
  const weekdays = appState.lang === "ru" ? ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const cells = [
    ...weekdays.map((day) => `<div class="calendar-weekday">${escapeHtml(day)}</div>`),
    ...Array.from({ length: startOffset }, () => `<div class="calendar-day is-empty"></div>`),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const dayEntries = byDay[day] || [];
      const avg = dayEntries.length ? Math.round(dayEntries.reduce((sum, entry) => sum + entry.score, 0) / dayEntries.length) : 0;
      return `
        <div class="calendar-day ${dayEntries.length ? "is-active" : ""}">
          <strong>${day}</strong>
          <span>${dayEntries.length ? `${dayEntries.length} ${tr("attempts").toLowerCase()}` : "—"}</span>
          ${dayEntries.length ? `<span>${avg}%</span>` : ""}
        </div>
      `;
    })
  ].join("");

  document.getElementById("calendarPanel").innerHTML = `
    <div class="panel-head">
      <h2>${escapeHtml(tr("calendarTitle"))}</h2>
      <span class="status-pill">${base.toLocaleDateString(appState.lang === "ru" ? "ru-RU" : "en-US", { month: "long", year: "numeric" })}</span>
    </div>
    <div class="calendar-grid">${cells}</div>
  `;
}

function renderSurveyStats(entries) {
  const passed = entries.filter((entry) => entry.passed).length;
  const last = entries[0] ? formatDateTime(entries[0].createdAt) : null;
  const avg = entries.length ? Math.round(entries.reduce((sum, entry) => sum + entry.score, 0) / entries.length) : 0;
  document.getElementById("surveyStatsPanel").innerHTML = `
    <div class="panel-head">
      <h2>${escapeHtml(tr("surveyStatsTitle"))}</h2>
    </div>
    <div class="stats-grid">
      <article class="stat-card"><span>${escapeHtml(tr("attempts"))}</span><strong>${entries.length}</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("successfulAttempts"))}</span><strong>${passed}</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("averageResult"))}</span><strong>${avg}%</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("lastAttempt"))}</span><strong>${last ? `${last.date} ${last.time}` : "—"}</strong></article>
    </div>
    ${renderInfoTable([
      [tr("navModules"), tr("attempts"), tr("lastAttempt"), tr("averageResult")],
      ...modules.map((module) => {
        const moduleEntries = entries.filter((entry) => entry.moduleId === module.id);
        const moduleLast = moduleEntries[0] ? formatDateTime(moduleEntries[0].createdAt) : null;
        const moduleAvg = moduleEntries.length ? Math.round(moduleEntries.reduce((sum, entry) => sum + entry.score, 0) / moduleEntries.length) : 0;
        return [
          text(module.shortTitle),
          String(moduleEntries.length),
          moduleLast ? `${moduleLast.date} ${moduleLast.time}` : "—",
          moduleEntries.length ? `${moduleAvg}%` : "—"
        ];
      })
    ])}
  `;
}

function renderTestingJournal(entries) {
  const rows = entries.length ? entries.map((entry) => {
    const module = getModule(entry.moduleId);
    const stamp = formatDateTime(entry.createdAt);
    const userAttempts = entries.filter((item) => item.userId === entry.userId).length;
    return [
      entry.userName || tr("fullNameMissing"),
      entry.userLogin || "—",
      stamp.date,
      stamp.time,
      text(module.shortTitle),
      String(entry.attempt),
      String(userAttempts),
      `${entry.score}%`,
      entry.passed ? tr("completed") : tr("retryNeeded")
    ];
  }) : [[tr("noJournal"), "—", "—", "—", "—", "—", "—", "—", "—"]];

  document.getElementById("testingJournalPanel").innerHTML = `
    <div class="panel-head">
      <h2>${escapeHtml(tr("testingJournalTitle"))}</h2>
      <span class="status-pill">${entries.length} ${escapeHtml(tr("attempts").toLowerCase())}</span>
    </div>
    <p class="inline-note">${escapeHtml(tr("globalJournalHint"))}</p>
    ${renderInfoTable([[tr("userCol"), tr("loginCol"), tr("dateCol"), tr("timeCol"), tr("navModules"), tr("attemptCol"), tr("userAttemptsCol"), tr("scoreCol"), tr("statusCol")], ...rows])}
  `;
}

function submitActiveTest() {
  const module = getModule();
  const state = getModuleState(module.id);
  const answered = Object.keys(state.answers || {}).length;
  const message = document.getElementById("testMessage");
  if (answered < module.test.length) {
    message.textContent = tr("needAllAnswers");
    return;
  }
  const correct = module.test.reduce((sum, question, index) => sum + (Number(state.answers[index]) === question.answer ? 1 : 0), 0);
  state.score = Math.round((correct / module.test.length) * 100);
  state.submittedAnswers = { ...state.answers };
  addJournalEntry(module, state.score, correct);
  saveState();
  renderAll();
}

function retryActiveTest() {
  const state = getModuleState(appState.activeModule);
  state.answers = {};
  state.score = null;
  state.submittedAnswers = null;
  saveState();
  appState.activeTab = "test";
  renderAll();
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-view]");
  if (nav) switchView(nav.dataset.view);

  const jump = event.target.closest("[data-jump]");
  if (jump) switchView(jump.dataset.jump);

  const moduleButton = event.target.closest("[data-module]");
  if (moduleButton) switchModule(moduleButton.dataset.module);

  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) switchTab(tabButton.dataset.tab);

  const langButton = event.target.closest("[data-lang]");
  if (langButton) setLanguage(langButton.dataset.lang);

  if (event.target.closest("#markTheoryButton")) {
    getModuleState(appState.activeModule).theoryRead = true;
    saveState();
    renderAll();
  }

  if (event.target.closest("[data-open-test]")) {
    appState.activeTab = "test";
    saveState();
    renderLearning();
  }

  if (event.target.closest("#submitTestButton")) submitActiveTest();
  if (event.target.closest("#retryTestButton")) retryActiveTest();
});

document.addEventListener("change", (event) => {
  const radio = event.target.closest('input[type="radio"]');
  if (!radio || !radio.name.startsWith("test-")) return;
  const parts = radio.name.split("-");
  const questionIndex = parts[parts.length - 1];
  const state = getModuleState(appState.activeModule);
  if (state.score !== null) return;
  state.answers[questionIndex] = Number(radio.value);
  saveState();
  renderLearning();
});

document.getElementById("saveProfileButton").addEventListener("click", () => {
  appState.person.lastName = document.getElementById("lastNameInput").value.trim();
  appState.person.firstName = document.getElementById("firstNameInput").value.trim();
  appState.person.patronymic = document.getElementById("patronymicInput").value.trim();
  saveState();
  renderAll();
});

document.getElementById("resetButton").addEventListener("click", resetState);
document.getElementById("logoutButton").addEventListener("click", logoutUser);

document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const login = document.getElementById("loginInput").value.trim();
  const password = document.getElementById("passwordInput").value;
  const message = document.getElementById("loginMessage");
  if (!(await loginUser(login, password))) {
    message.textContent = tr("loginError");
    return;
  }
  message.textContent = "";
  document.getElementById("passwordInput").value = "";
  saveState();
  renderAll();
});

document.getElementById("registerForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const person = {
    lastName: document.getElementById("registerLastName").value.trim(),
    firstName: document.getElementById("registerFirstName").value.trim(),
    patronymic: document.getElementById("registerPatronymic").value.trim()
  };
  const login = document.getElementById("registerLogin").value.trim();
  const password = document.getElementById("registerPassword").value;
  const message = document.getElementById("registerMessage");
  const result = await registerUser({ login, password, person });
  if (!result.ok) {
    message.textContent = result.message;
    return;
  }
  message.textContent = tr("registerSuccess");
  document.getElementById("registerForm").reset();
  saveState();
  renderAll();
});


// ===== Админ-панель =====

let adminState = { moduleId: null, editing: null };

function userProgress(user) {
  const state = normalizeState(user.state, user.person);
  return Math.round(modules.reduce((sum, module) => {
    const moduleState = state.modules[module.id] || createModuleState();
    if (moduleState.theoryRead && moduleState.score >= PASS_SCORE) return sum + 100;
    const theoryPart = moduleState.theoryRead ? 30 : 0;
    const answeredPart = Math.round((Object.keys(moduleState.answers || {}).length / module.test.length) * 20);
    const scorePart = moduleState.score === null ? 0 : Math.round(moduleState.score * 0.5);
    return sum + Math.min(99, theoryPart + answeredPart + scorePart);
  }, 0) / modules.length);
}

function renderAdmin() {
  const statsPanel = document.getElementById("adminStatsPanel");
  if (!statsPanel) return;
  if (!isAdmin()) {
    statsPanel.innerHTML = "";
    document.getElementById("adminTestsPanel").innerHTML = "";
    document.getElementById("adminUsersPanel").innerHTML = "";
    return;
  }
  if (!adminState.moduleId || !modules.some((module) => module.id === adminState.moduleId)) {
    adminState.moduleId = modules[0].id;
  }
  renderAdminStats();
  renderAdminTests();
  renderAdminUsers();
}

function renderAdminStats() {
  const entries = allJournalEntries();
  const today = new Date().toDateString();
  const todayCount = entries.filter((entry) => new Date(entry.createdAt).toDateString() === today).length;
  const avg = entries.length ? Math.round(entries.reduce((sum, entry) => sum + entry.score, 0) / entries.length) : 0;
  document.getElementById("adminStatsPanel").innerHTML = `
    <div class="panel-head">
      <h2>${escapeHtml(tr("adminStatsTitle"))}</h2>
    </div>
    <div class="stats-grid">
      <article class="stat-card"><span>${escapeHtml(tr("adminStatsUsers"))}</span><strong>${userDatabase.length}</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("adminStatsAttempts"))}</span><strong>${entries.length}</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("adminStatsAvg"))}</span><strong>${avg}%</strong></article>
      <article class="stat-card"><span>${escapeHtml(tr("adminStatsToday"))}</span><strong>${todayCount}</strong></article>
    </div>
  `;
}

function renderAdminTests() {
  const module = getModule(adminState.moduleId);
  const editing = adminState.editing;
  const editingQuestion = editing && editing.index >= 0 ? module.test[editing.index] : null;

  const questionList = module.test.map((question, index) => `
    <article class="admin-question ${editing && editing.index === index ? "is-editing" : ""}">
      <div class="admin-question-body">
        <strong>${index + 1}. ${escapeHtml(text(question.text))}</strong>
        <span>${text(question.options).map((option, optionIndex) => optionIndex === question.answer ? `<b>✓ ${escapeHtml(option)}</b>` : escapeHtml(option)).join(" · ")}</span>
      </div>
      <div class="admin-question-actions">
        <button class="text-button" type="button" data-admin-edit="${index}">${escapeHtml(tr("adminEdit"))}</button>
        <button class="text-button is-danger" type="button" data-admin-delete="${index}">${escapeHtml(tr("adminDelete"))}</button>
      </div>
    </article>
  `).join("");

  const formValue = (field) => {
    if (!editingQuestion) return "";
    if (field === "text") return text(editingQuestion.text);
    if (field === "explanation") return text(editingQuestion.explanation);
    return "";
  };
  const optionValue = (optionIndex) => editingQuestion ? (text(editingQuestion.options)[optionIndex] || "") : "";
  const answerValue = editingQuestion ? editingQuestion.answer : 0;

  const form = editing ? `
    <form class="admin-form" id="adminQuestionForm">
      <h3>${escapeHtml(editing.index >= 0 ? tr("adminEditQuestionTitle") : tr("adminNewQuestionTitle"))}</h3>
      <label>
        <span>${escapeHtml(tr("adminQuestionText"))}</span>
        <textarea id="adminQText" rows="2">${escapeHtml(formValue("text"))}</textarea>
      </label>
      <div class="admin-options-grid">
        ${[0, 1, 2, 3].map((optionIndex) => `
          <label>
            <span>${escapeHtml(tr("adminOption"))} ${optionIndex + 1}</span>
            <input id="adminOpt${optionIndex}" type="text" value="${escapeHtml(optionValue(optionIndex))}">
          </label>
        `).join("")}
      </div>
      <div class="admin-form-row">
        <label>
          <span>${escapeHtml(tr("adminCorrect"))}</span>
          <select id="adminCorrectSelect">
            ${[0, 1, 2, 3].map((optionIndex) => `<option value="${optionIndex}" ${optionIndex === answerValue ? "selected" : ""}>${escapeHtml(tr("adminOption"))} ${optionIndex + 1}</option>`).join("")}
          </select>
        </label>
        <label class="admin-explanation">
          <span>${escapeHtml(tr("adminExplanation"))}</span>
          <input id="adminQExpl" type="text" value="${escapeHtml(formValue("explanation"))}">
        </label>
      </div>
      <div class="toolbar">
        <button class="primary-button" type="button" data-admin-save>${escapeHtml(tr("adminSave"))}</button>
        <button class="secondary-button" type="button" data-admin-cancel>${escapeHtml(tr("adminCancel"))}</button>
        <p class="inline-note" id="adminFormMessage" role="status"></p>
      </div>
    </form>
  ` : "";

  document.getElementById("adminTestsPanel").innerHTML = `
    <div class="panel-head">
      <div>
        <h2>${escapeHtml(tr("adminTestsTitle"))}</h2>
        <p class="inline-note">${escapeHtml(tr("adminTestsHint"))}</p>
      </div>
      <label class="admin-module-select">
        <span>${escapeHtml(tr("adminModuleLabel"))}</span>
        <select id="adminModuleSelect">
          ${modules.map((item) => `<option value="${item.id}" ${item.id === module.id ? "selected" : ""}>${escapeHtml(text(item.shortTitle))}</option>`).join("")}
        </select>
      </label>
    </div>
    <p class="inline-note">${module.test.length} ${escapeHtml(tr("adminQuestionsCount"))}</p>
    <div class="admin-question-list">${questionList}</div>
    ${editing ? form : `<div class="toolbar"><button class="primary-button" type="button" data-admin-add>${escapeHtml(tr("adminAddQuestion"))}</button></div>`}
  `;
}

function renderAdminUsers() {
  const entries = allJournalEntries();
  const rows = userDatabase.map((user) => {
    const attempts = entries.filter((entry) => entry.userId === user.id);
    const last = attempts.length
      ? formatDateTime(attempts.reduce((latest, entry) => new Date(entry.createdAt) > new Date(latest.createdAt) ? entry : latest).createdAt)
      : null;
    const isSelf = user.id === activeUserId;
    return `
      <tr>
        <td>${escapeHtml(user.login)}${isSelf ? ` (${escapeHtml(tr("currentUser"))})` : ""}</td>
        <td>${escapeHtml(personName(user.person))}</td>
        <td>${escapeHtml(user.role === "admin" ? tr("roleAdmin") : tr("roleUser"))}</td>
        <td>${userProgress(user)}%</td>
        <td>${attempts.length}</td>
        <td>${last ? `${last.date} ${last.time}` : tr("adminNoActivity")}</td>
        <td class="admin-user-actions">
          <button class="text-button" type="button" data-admin-user-reset="${escapeHtml(user.id)}">${escapeHtml(tr("adminResetUser"))}</button>
          <button class="text-button" type="button" data-admin-user-password="${escapeHtml(user.id)}">${escapeHtml(tr("adminChangePassword"))}</button>
          <button class="text-button is-danger" type="button" data-admin-user-delete="${escapeHtml(user.id)}">${escapeHtml(tr("adminDeleteUser"))}</button>
        </td>
      </tr>
    `;
  }).join("");

  document.getElementById("adminUsersPanel").innerHTML = `
    <div class="panel-head">
      <div>
        <h2>${escapeHtml(tr("userBaseTitle"))}</h2>
        <p class="inline-note">${escapeHtml(tr("adminUsersHint"))}</p>
      </div>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr>
          <th>${escapeHtml(tr("loginCol"))}</th>
          <th>${escapeHtml(tr("userCol"))}</th>
          <th>${escapeHtml(tr("adminRoleCol"))}</th>
          <th>${escapeHtml(tr("progressCol"))}</th>
          <th>${escapeHtml(tr("attempts"))}</th>
          <th>${escapeHtml(tr("adminLastActivity"))}</th>
          <th>${escapeHtml(tr("adminActionsCol"))}</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function saveAdminQuestion() {
  const module = getModule(adminState.moduleId);
  const questionText = document.getElementById("adminQText").value.trim();
  const options = [0, 1, 2, 3].map((optionIndex) => document.getElementById(`adminOpt${optionIndex}`).value.trim());
  const answer = Number(document.getElementById("adminCorrectSelect").value);
  const explanation = document.getElementById("adminQExpl").value.trim();
  const message = document.getElementById("adminFormMessage");

  if (!questionText || options.some((option) => !option)) {
    message.textContent = tr("adminNeedFields");
    return;
  }

  const question = {
    text: tx(questionText, questionText),
    options: tx(options, options.slice()),
    answer,
    explanation: tx(explanation, explanation)
  };

  if (adminState.editing.index >= 0) {
    module.test[adminState.editing.index] = question;
  } else {
    module.test.push(question);
  }
  saveTestOverrides();
  adminState.editing = null;
  renderAdmin();
}

document.addEventListener("click", (event) => {
  if (!isAdmin()) return;

  const editButton = event.target.closest("[data-admin-edit]");
  if (editButton) {
    adminState.editing = { index: Number(editButton.dataset.adminEdit) };
    renderAdminTests();
    return;
  }

  const deleteButton = event.target.closest("[data-admin-delete]");
  if (deleteButton) {
    if (!window.confirm(tr("adminDeleteConfirm"))) return;
    const module = getModule(adminState.moduleId);
    module.test.splice(Number(deleteButton.dataset.adminDelete), 1);
    saveTestOverrides();
    adminState.editing = null;
    renderAdmin();
    return;
  }

  if (event.target.closest("[data-admin-add]")) {
    adminState.editing = { index: -1 };
    renderAdminTests();
    return;
  }

  if (event.target.closest("[data-admin-save]")) {
    saveAdminQuestion();
    return;
  }

  if (event.target.closest("[data-admin-cancel]")) {
    adminState.editing = null;
    renderAdminTests();
    return;
  }

  const resetButton = event.target.closest("[data-admin-user-reset]");
  if (resetButton) {
    const user = userDatabase.find((item) => item.id === resetButton.dataset.adminUserReset);
    if (!user) return;
    user.state = { ...loadFreshState(), person: { ...user.person } };
    user.journal = [];
    if (user.id === activeUserId) appState = normalizeState(user.state, user.person);
    saveUserDatabase();
    renderAll();
    return;
  }

  const passwordButton = event.target.closest("[data-admin-user-password]");
  if (passwordButton) {
    const user = userDatabase.find((item) => item.id === passwordButton.dataset.adminUserPassword);
    if (!user) return;
    const next = window.prompt(`${tr("adminPasswordPrompt")} ${user.login}:`, "");
    if (!next) return;
    user.password = next;
    saveUserDatabase();
    return;
  }

  const deleteUserButton = event.target.closest("[data-admin-user-delete]");
  if (deleteUserButton) {
    const userId = deleteUserButton.dataset.adminUserDelete;
    if (userId === activeUserId) {
      window.alert(tr("adminCannotDeleteSelf"));
      return;
    }
    if (!window.confirm(tr("adminDeleteUserConfirm"))) return;
    userDatabase = userDatabase.filter((item) => item.id !== userId);
    saveUserDatabase();
    renderAll();
    return;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "adminModuleSelect") {
    adminState.moduleId = event.target.value;
    adminState.editing = null;
    renderAdminTests();
  }
});

async function initApp() {
  await bootstrapServerDatabase();
  applyUrlParameters();
  renderAll();
}

initApp();
