// Get today's date string like "2025-06-10"
function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

// Format a date string for display
function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function switchTab(tab) {
  var loginForm = document.getElementById("loginForm");
  var registerForm = document.getElementById("registerForm");
  var loginTab = document.getElementById("loginTab");
  var registerTab = document.getElementById("registerTab");

  if (!loginForm) return; 

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    loginTab.classList.remove("active");
    registerTab.classList.add("active");
  }
}
function togglePassword(inputId, toggleEl) {
  var input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    toggleEl.textContent = "🙈";
  } else {
    input.type = "password";
    toggleEl.textContent = "👁";
  }
}
function handleLogin() {
  var username = document.getElementById("loginUsername").value.trim();
  var password = document.getElementById("loginPassword").value.trim();
  var errorEl = document.getElementById("loginError");

  if (!username || !password) {
    showAuthError("loginError", "Please fill in all fields.");
    return;
  }
  var users = JSON.parse(localStorage.getItem("ss_users") || "[]");
  var found = users.find(function(u) { return u.username === username && u.password === password; });

  if (!found) {
    showAuthError("loginError", "Invalid username or password.");
    return;
  }
  localStorage.setItem("ss_loggedIn", JSON.stringify({ username: found.username, name: found.name }));
  window.location.href = "index.html";
}
function handleRegister() {
  var name     = document.getElementById("regName").value.trim();
  var username = document.getElementById("regUsername").value.trim();
  var password = document.getElementById("regPassword").value.trim();
  var confirm  = document.getElementById("regConfirm").value.trim();

  if (!name || !username || !password || !confirm) {
    showAuthError("registerError", "Please fill in all fields.");
    return;
  }

  if (password !== confirm) {
    showAuthError("registerError", "Passwords do not match.");
    return;
  }

  if (password.length < 4) {
    showAuthError("registerError", "Password must be at least 4 characters.");
    return;
  }

  var users = JSON.parse(localStorage.getItem("ss_users") || "[]");
  var exists = users.find(function(u) { return u.username === username; });
  if (exists) {
    showAuthError("registerError", "Username already taken. Choose another.");
    return;
  }
  users.push({ name: name, username: username, password: password });
  localStorage.setItem("ss_users", JSON.stringify(users));

  hideAuthError("registerError");
  document.getElementById("registerSuccess").classList.remove("hidden");
  document.getElementById("regName").value = "";
  document.getElementById("regUsername").value = "";
  document.getElementById("regPassword").value = "";
  document.getElementById("regConfirm").value = "";
  setTimeout(function() {
    document.getElementById("registerSuccess").classList.add("hidden");
    switchTab("login");
  }, 1500);
}

function showAuthError(id, msg) {
  var el = document.getElementById(id);
  el.textContent = msg;
  el.classList.remove("hidden");
}

function hideAuthError(id) {
  var el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

// Logout from dashboard
function handleLogout() {
  localStorage.removeItem("ss_loggedIn");
  window.location.href = "login.html";
}
//  PAGE LOAD CHECK (Dashboard)
function checkAuth() {
  var isLoginPage = document.body.classList.contains("auth-page");
  if (isLoginPage) return; // Don't check on login page

  var loggedIn = localStorage.getItem("ss_loggedIn");
  if (!loggedIn) {
    window.location.href = "login.html";
    return;
  }

  var user = JSON.parse(loggedIn);
  updateGreeting(user.name);
}

// ============================================================
//  WELCOME SECTION – Greeting, Clock, Quote
// ============================================================

var quotes = [
  '"The secret of getting ahead is getting started." – Mark Twain',
  '"An investment in knowledge pays the best interest." – Benjamin Franklin',
  '"Education is the most powerful weapon you can use to change the world." – Mandela',
  '"Success is the sum of small efforts, repeated day in and day out." – R. Collier',
  '"Don\'t watch the clock; do what it does. Keep going." – Sam Levenson',
  '"The beautiful thing about learning is that nobody can take it away from you." – B.B. King',
  '"Push yourself, because no one else is going to do it for you."',
  '"Great things never come from comfort zones."',
];

var quoteIndex = 0;

function updateGreeting(name) {
  var greetEl = document.getElementById("greetingMsg");
  if (!greetEl) return;

  var hour = new Date().getHours();
  var greeting = "Good Morning";
  if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
  else if (hour >= 17) greeting = "Good Evening";

  var displayName = name || "Student";
  greetEl.textContent = greeting + ", " + displayName + " 👋";
}

function startClock() {
  var dateEl = document.getElementById("currentDatetime");
  if (!dateEl) return;

  function tick() {
    var now = new Date();
    var options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    var dateStr = now.toLocaleDateString("en-IN", options);
    var timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    dateEl.textContent = dateStr + "  |  " + timeStr;
  }

  tick();
  setInterval(tick, 1000);
}

function rotateQuotes() {
  var quoteEl = document.getElementById("quoteText");
  if (!quoteEl) return;

  quoteEl.textContent = quotes[0];

  setInterval(function() {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteEl.style.opacity = "0";
    setTimeout(function() {
      quoteEl.textContent = quotes[quoteIndex];
      quoteEl.style.opacity = "1";
    }, 300);
  }, 8000);
}

// ============================================================
//  DARK MODE
// ============================================================

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  var isDark = document.body.classList.contains("dark");
  localStorage.setItem("ss_theme", isDark ? "dark" : "light");

  var toggleBtn = document.getElementById("darkToggle");
  if (toggleBtn) toggleBtn.textContent = isDark ? "☀️" : "🌙";
}

function loadTheme() {
  var saved = localStorage.getItem("ss_theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    var toggleBtn = document.getElementById("darkToggle");
    if (toggleBtn) toggleBtn.textContent = "☀️";
  }
}

// ============================================================
//  MOBILE MENU
// ============================================================

function toggleMenu() {
  var nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("open");
}

function closeMenu() {
  var nav = document.getElementById("navLinks");
  if (nav) nav.classList.remove("open");
}

// ============================================================
//  NOTES
// ============================================================

function getNotes() {
  return JSON.parse(localStorage.getItem("ss_notes") || "[]");
}

function saveNotes(notes) {
  localStorage.setItem("ss_notes", JSON.stringify(notes));
}

function addNote() {
  var titleInput   = document.getElementById("noteTitle");
  var contentInput = document.getElementById("noteContent");

  var title   = titleInput.value.trim();
  var content = contentInput.value.trim();

  if (!title && !content) {
    alert("Please enter a title or some content for your note.");
    return;
  }

  var notes = getNotes();
  notes.unshift({
    id:      makeId(),
    title:   title || "Untitled",
    content: content,
    date:    getTodayStr()
  });

  saveNotes(notes);
  titleInput.value   = "";
  contentInput.value = "";

  renderNotes();
  updateDashboardStats();
}

function deleteNote(id) {
  var notes = getNotes().filter(function(n) { return n.id !== id; });
  saveNotes(notes);
  renderNotes();
  updateDashboardStats();
}

function renderNotes() {
  var grid  = document.getElementById("notesGrid");
  var empty = document.getElementById("notesEmpty");
  if (!grid) return;

  var notes = getNotes();
  grid.innerHTML = "";

  if (notes.length === 0) {
    if (empty) empty.classList.remove("hidden");
    return;
  }
  if (empty) empty.classList.add("hidden");

  notes.forEach(function(note) {
    var card = document.createElement("div");
    card.className = "note-card";
    card.innerHTML =
      '<button class="note-delete" onclick="deleteNote(\'' + note.id + '\')">🗑</button>' +
      '<h4>' + escHtml(note.title) + '</h4>' +
      '<p>' + escHtml(note.content) + '</p>' +
      '<p class="note-date">' + formatDate(note.date) + '</p>';
    grid.appendChild(card);
  });
}

// ============================================================
//  ATTENDANCE
// ============================================================

function calculateAttendance() {
  var totalInput    = document.getElementById("totalClasses");
  var attendedInput = document.getElementById("attendedClasses");

  var total    = parseInt(totalInput.value);
  var attended = parseInt(attendedInput.value);

  if (isNaN(total) || isNaN(attended) || total <= 0) {
    alert("Please enter valid numbers. Total classes must be greater than 0.");
    return;
  }

  if (attended > total) {
    alert("Attended classes cannot exceed total classes.");
    return;
  }

  var percent = ((attended / total) * 100).toFixed(1);

  document.getElementById("attendancePercent").textContent = percent + "%";
  document.getElementById("attendanceBar").style.width = Math.min(percent, 100) + "%";

  var msg    = document.getElementById("attendanceMsg");
  var barEl  = document.getElementById("attendanceBar");

  if (percent >= 75) {
    msg.textContent = "✅ Great job! Your attendance is above 75%.";
    msg.className   = "attendance-message good";
    barEl.style.background = "linear-gradient(90deg, #22c55e, #4ade80)";
  } else {
    // Calculate how many more classes needed to reach 75%
    // 75% means: (attended + x) / (total + x) >= 0.75
    // Solving: attended + x >= 0.75 * total + 0.75x
    //          0.25x >= 0.75*total - attended
    //          x >= (0.75*total - attended) / 0.25
    var needed = Math.ceil((0.75 * total - attended) / 0.25);
    msg.textContent = "⚠️ Below 75%! You need to attend " + needed + " more consecutive classes to reach 75%.";
    msg.className   = "attendance-message bad";
    barEl.style.background = "linear-gradient(90deg, #ef4444, #f97316)";
  }

  // Save to localStorage for dashboard stat
  localStorage.setItem("ss_attendance", percent);
  updateDashboardStats();
}

// ============================================================
//  POMODORO TIMER
// ============================================================

var timerInterval = null;
var totalSeconds  = 25 * 60;
var remainSeconds = totalSeconds;
var timerRunning  = false;

var CIRCUMFERENCE = 2 * Math.PI * 88; // r=88 in SVG

function setMode(minutes, btnEl) {
  // Update active button
  var modeBtns = document.querySelectorAll(".mode-btn");
  modeBtns.forEach(function(b) { b.classList.remove("active"); });
  if (btnEl) btnEl.classList.add("active");

  clearInterval(timerInterval);
  timerRunning  = false;
  totalSeconds  = minutes * 60;
  remainSeconds = totalSeconds;
  updateTimerDisplay();
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;

  timerInterval = setInterval(function() {
    remainSeconds--;
    updateTimerDisplay();

    if (remainSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      playTimerSound();
      alert("⏰ Time's up! Great work!");

      // Increment session count
      var count = parseInt(localStorage.getItem("ss_pomo_count") || "0") + 1;
      localStorage.setItem("ss_pomo_count", count);
      document.getElementById("pomodoroCount").textContent = count;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning  = false;
  remainSeconds = totalSeconds;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  var mins  = Math.floor(remainSeconds / 60);
  var secs  = remainSeconds % 60;
  var text  = pad(mins) + ":" + pad(secs);

  var timerEl = document.getElementById("timerDisplay");
  if (timerEl) timerEl.textContent = text;

  // Update SVG circle progress
  var circle = document.getElementById("timerCircle");
  if (circle) {
    var progress = remainSeconds / totalSeconds;
    var dashOffset = CIRCUMFERENCE * (1 - progress);
    circle.style.strokeDasharray  = CIRCUMFERENCE;
    circle.style.strokeDashoffset = dashOffset;
  }
}

function pad(num) {
  return String(num).padStart(2, "0");
}

// Simple beep sound using the Web Audio API
function playTimerSound() {
  try {
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.value = 880;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 1);
  } catch (e) {
    // Browser might not support AudioContext – no big deal
    console.log("Audio not available:", e);
  }
}

function loadPomodoroCount() {
  var el = document.getElementById("pomodoroCount");
  if (el) {
    el.textContent = localStorage.getItem("ss_pomo_count") || "0";
  }
}

// ============================================================
//  PLANNER / TO-DO
// ============================================================

function getTasks() {
  return JSON.parse(localStorage.getItem("ss_tasks") || "[]");
}

function saveTasks(tasks) {
  localStorage.setItem("ss_tasks", JSON.stringify(tasks));
}

function addTask() {
  var input   = document.getElementById("taskInput");
  var dateIn  = document.getElementById("taskDueDate");

  var text    = input.value.trim();
  var dueDate = dateIn.value;

  if (!text) {
    alert("Please type a task first!");
    return;
  }

  var tasks = getTasks();
  tasks.push({
    id:      makeId(),
    text:    text,
    due:     dueDate,
    done:    false,
    created: getTodayStr()
  });

  saveTasks(tasks);
  input.value  = "";
  dateIn.value = "";

  renderTasks();
  updateDashboardStats();
}

function toggleTask(id) {
  var tasks = getTasks();
  tasks = tasks.map(function(t) {
    if (t.id === id) t.done = !t.done;
    return t;
  });
  saveTasks(tasks);
  renderTasks();
  updateDashboardStats();
}

function deleteTask(id) {
  var tasks = getTasks().filter(function(t) { return t.id !== id; });
  saveTasks(tasks);
  renderTasks();
  updateDashboardStats();
}

function renderTasks() {
  var list  = document.getElementById("taskList");
  var empty = document.getElementById("tasksEmpty");
  if (!list) return;

  var tasks = getTasks();
  list.innerHTML = "";

  if (tasks.length === 0) {
    if (empty) empty.classList.remove("hidden");
    return;
  }
  if (empty) empty.classList.add("hidden");

  tasks.forEach(function(task) {
    var li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");

    li.innerHTML =
      '<input type="checkbox" ' + (task.done ? "checked" : "") + ' onchange="toggleTask(\'' + task.id + '\')" />' +
      '<span class="task-text">' + escHtml(task.text) + '</span>' +
      (task.due ? '<span class="task-due">' + formatDate(task.due) + '</span>' : '') +
      '<button class="task-delete" onclick="deleteTask(\'' + task.id + '\')">🗑</button>';

    list.appendChild(li);
  });
}

// ============================================================
//  HABIT TRACKER
// ============================================================

// Define default habits
var defaultHabits = [
  { id: "study",    name: "Study",         emoji: "📚" },
  { id: "water",    name: "Water Intake",  emoji: "💧" },
  { id: "exercise", name: "Exercise",      emoji: "🏃" },
  { id: "reading",  name: "Reading",       emoji: "📖" },
  { id: "sleep",    name: "Early Sleep",   emoji: "😴" },
];

function getHabitData() {
  return JSON.parse(localStorage.getItem("ss_habits") || "{}");
}

function saveHabitData(data) {
  localStorage.setItem("ss_habits", JSON.stringify(data));
}

function toggleHabit(habitId, btnEl) {
  var habitData = getHabitData();
  var today     = getTodayStr();

  if (!habitData[habitId]) habitData[habitId] = {};

  // Toggle today's completion
  if (habitData[habitId][today]) {
    delete habitData[habitId][today];
    btnEl.classList.remove("checked");
    btnEl.textContent = "Mark Done";
  } else {
    habitData[habitId][today] = true;
    btnEl.classList.add("checked");
    btnEl.textContent = "✓ Done";
  }

  saveHabitData(habitData);
  updateHabitStreak(habitId);
  updateDashboardStats();
}

function getStreak(habitId) {
  var habitData = getHabitData();
  var days = habitData[habitId] || {};
  var streak = 0;
  var checkDate = new Date();

  // Count consecutive days going backward
  while (true) {
    var dateStr = checkDate.toISOString().split("T")[0];
    if (days[dateStr]) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function updateHabitStreak(habitId) {
  var streakEl = document.getElementById("streak_" + habitId);
  if (streakEl) {
    var s = getStreak(habitId);
    streakEl.innerHTML = "🔥 <span>" + s + "</span> day streak";
  }
}

function renderHabits() {
  var grid = document.getElementById("habitsGrid");
  if (!grid) return;

  var habitData = getHabitData();
  var today = getTodayStr();

  grid.innerHTML = "";

  defaultHabits.forEach(function(habit) {
    var isDoneToday = habitData[habit.id] && habitData[habit.id][today];
    var streak = getStreak(habit.id);
    var totalDays = Object.keys(habitData[habit.id] || {}).length;
    var progressPct = Math.min((totalDays / 30) * 100, 100);

    var card = document.createElement("div");
    card.className = "habit-card";
    card.innerHTML =
      '<div class="habit-header">' +
        '<span class="habit-emoji">' + habit.emoji + '</span>' +
        '<span class="habit-name">' + habit.name + '</span>' +
      '</div>' +
      '<p class="habit-streak" id="streak_' + habit.id + '">🔥 <span>' + streak + '</span> day streak</p>' +
      '<button class="habit-check-btn ' + (isDoneToday ? "checked" : "") + '" ' +
        'onclick="toggleHabit(\'' + habit.id + '\', this)" ' +
        'id="hbtn_' + habit.id + '">' +
        (isDoneToday ? "✓ Done" : "Mark Done") +
      '</button>' +
      '<div class="habit-progress-bar"><div class="habit-progress-fill" style="width:' + progressPct + '%"></div></div>';

    grid.appendChild(card);
  });
}

// ============================================================
//  GPA CALCULATOR
// ============================================================

// Grade to grade point mapping
var gradePoints = {
  "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "F": 0,
  "S": 10, "S+": 10,
  "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4
};

function addGpaRow() {
  var container = document.getElementById("gpaSubjects");
  if (!container) return;

  var row = document.createElement("div");
  row.className = "gpa-row";
  row.innerHTML =
    '<input type="text" class="subject-name" placeholder="Subject name" />' +
    '<input type="text" class="subject-grade" placeholder="Grade (e.g. A+)" />' +
    '<input type="number" class="subject-credits" placeholder="Credits" min="1" max="6" />' +
    '<button class="gpa-row-delete" onclick="this.parentElement.remove()">✕</button>';

  container.appendChild(row);
}

function calculateGPA() {
  var rows = document.querySelectorAll(".gpa-row");
  if (rows.length === 0) {
    alert("Please add at least one subject.");
    return;
  }

  var totalCredits = 0;
  var totalPoints  = 0;
  var valid        = true;

  rows.forEach(function(row) {
    var gradeInput   = row.querySelector(".subject-grade");
    var creditsInput = row.querySelector(".subject-credits");

    var gradeStr   = gradeInput.value.trim().toUpperCase();
    var credits    = parseFloat(creditsInput.value);

    if (!gradeStr || isNaN(credits) || credits <= 0) {
      valid = false;
      return;
    }

    // Try to find the grade point
    var gp = gradePoints[gradeStr];
    if (gp === undefined) {
      // Try parsing as a number directly
      var numeric = parseFloat(gradeStr);
      if (!isNaN(numeric) && numeric >= 0 && numeric <= 10) {
        gp = numeric;
      } else {
        valid = false;
        gradeInput.style.borderColor = "red";
        return;
      }
    }

    gradeInput.style.borderColor = "";
    totalCredits += credits;
    totalPoints  += gp * credits;
  });

  if (!valid) {
    alert("Please check your grade inputs. Use grades like O, A+, A, B+, B, C, F or numeric values 0-10.");
    return;
  }

  if (totalCredits === 0) {
    alert("Total credits cannot be zero.");
    return;
  }

  var gpa = (totalPoints / totalCredits).toFixed(2);

  var resultEl = document.getElementById("gpaResult");
  var scoreEl  = document.getElementById("gpaScore");
  var remarkEl = document.getElementById("gpaRemark");

  scoreEl.textContent = gpa;

  // Give a remark based on GPA
  var remark = "";
  if (gpa >= 9) remark = "🏆 Outstanding! Excellent performance.";
  else if (gpa >= 8) remark = "🌟 Great work! First Class.";
  else if (gpa >= 7) remark = "👍 Good performance. Keep pushing!";
  else if (gpa >= 6) remark = "📘 Average. There's room to grow.";
  else if (gpa >= 5) remark = "⚠️ Borderline. You need to study harder.";
  else remark = "❌ Poor performance. Please seek academic help.";

  remarkEl.textContent = remark;
  resultEl.classList.remove("hidden");
}

// ============================================================
//  EXAM COUNTDOWN
// ============================================================

function getExams() {
  return JSON.parse(localStorage.getItem("ss_exams") || "[]");
}

function saveExams(exams) {
  localStorage.setItem("ss_exams", JSON.stringify(exams));
}

function addExam() {
  var nameInput = document.getElementById("examName");
  var dateInput = document.getElementById("examDate");

  var name = nameInput.value.trim();
  var date = dateInput.value;

  if (!name || !date) {
    alert("Please enter both exam name and date.");
    return;
  }

  var exams = getExams();
  exams.push({ id: makeId(), name: name, date: date });
  exams.sort(function(a, b) { return new Date(a.date) - new Date(b.date); });

  saveExams(exams);
  nameInput.value = "";
  dateInput.value = "";
  renderExams();
}

function deleteExam(id) {
  var exams = getExams().filter(function(e) { return e.id !== id; });
  saveExams(exams);
  renderExams();
}

function renderExams() {
  var list  = document.getElementById("examList");
  var empty = document.getElementById("examsEmpty");
  if (!list) return;

  var exams = getExams();
  list.innerHTML = "";

  if (exams.length === 0) {
    if (empty) empty.classList.remove("hidden");
    return;
  }
  if (empty) empty.classList.add("hidden");

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  exams.forEach(function(exam) {
    var examDate = new Date(exam.date + "T00:00:00");
    var diffMs   = examDate - today;
    var diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    var badgeText  = "";
    var badgeClass = "";

    if (diffDays < 0) {
      badgeText  = "Passed";
      badgeClass = "badge-okay";
    } else if (diffDays === 0) {
      badgeText  = "TODAY!";
      badgeClass = "badge-urgent";
    } else if (diffDays <= 3) {
      badgeText  = diffDays + "d left";
      badgeClass = "badge-urgent";
    } else if (diffDays <= 7) {
      badgeText  = diffDays + "d left";
      badgeClass = "badge-soon";
    } else {
      badgeText  = diffDays + "d left";
      badgeClass = "badge-okay";
    }

    var item = document.createElement("div");
    item.className = "exam-item";
    item.innerHTML =
      '<div class="exam-info">' +
        '<div class="exam-title">' + escHtml(exam.name) + '</div>' +
        '<div class="exam-date-text">' + formatDate(exam.date) + '</div>' +
      '</div>' +
      '<span class="exam-countdown-badge ' + badgeClass + '">' + badgeText + '</span>' +
      '<button class="exam-delete" onclick="deleteExam(\'' + exam.id + '\')">🗑</button>';

    list.appendChild(item);
  });
}

// ============================================================
//  FLASHCARDS
// ============================================================

function getFlashcards() {
  return JSON.parse(localStorage.getItem("ss_flashcards") || "{}");
}

function saveFlashcards(data) {
  localStorage.setItem("ss_flashcards", JSON.stringify(data));
}

var currentDeck    = "";
var currentCardIdx = 0;
var cardFlipped    = false;

function addFlashcard() {
  var deckInput = document.getElementById("fcDeck");
  var qInput    = document.getElementById("fcQuestion");
  var aInput    = document.getElementById("fcAnswer");

  var deck     = deckInput.value.trim();
  var question = qInput.value.trim();
  var answer   = aInput.value.trim();

  if (!deck || !question || !answer) {
    alert("Please fill in all flashcard fields.");
    return;
  }

  var data = getFlashcards();
  if (!data[deck]) data[deck] = [];

  data[deck].push({ id: makeId(), q: question, a: answer });
  saveFlashcards(data);

  deckInput.value = "";
  qInput.value    = "";
  aInput.value    = "";

  renderDecks();
  openDeck(deck);
}

function renderDecks() {
  var selector = document.getElementById("deckSelector");
  var empty    = document.getElementById("flashcardsEmpty");
  if (!selector) return;

  var data  = getFlashcards();
  var decks = Object.keys(data);

  selector.innerHTML = "";

  if (decks.length === 0) {
    if (empty) empty.classList.remove("hidden");
    document.getElementById("flashcardViewer").classList.add("hidden");
    return;
  }

  if (empty) empty.classList.add("hidden");

  decks.forEach(function(deckName) {
    var btn = document.createElement("button");
    btn.className = "deck-tab" + (deckName === currentDeck ? " active" : "");
    btn.textContent = deckName + " (" + data[deckName].length + ")";
    btn.onclick = function() { openDeck(deckName); };
    selector.appendChild(btn);
  });
}

function openDeck(deckName) {
  currentDeck    = deckName;
  currentCardIdx = 0;
  cardFlipped    = false;

  // Update tab active state
  var tabs = document.querySelectorAll(".deck-tab");
  tabs.forEach(function(t) {
    t.classList.toggle("active", t.textContent.startsWith(deckName));
  });

  var data  = getFlashcards();
  var cards = data[deckName] || [];

  var viewer = document.getElementById("flashcardViewer");
  if (cards.length === 0) {
    viewer.classList.add("hidden");
    return;
  }

  viewer.classList.remove("hidden");
  showCard(cards, 0);
}

function showCard(cards, idx) {
  var frontEl    = document.getElementById("fcFront");
  var backEl     = document.getElementById("fcBack");
  var progressEl = document.getElementById("fcProgress");

  if (!frontEl || !cards[idx]) return;

  cardFlipped = false;
  frontEl.textContent = cards[idx].q;
  backEl.textContent  = cards[idx].a;
  backEl.classList.add("hidden");
  frontEl.classList.remove("hidden");

  progressEl.textContent = (idx + 1) + " / " + cards.length;
}

function flipCard() {
  var frontEl = document.getElementById("fcFront");
  var backEl  = document.getElementById("fcBack");
  if (!frontEl) return;

  cardFlipped = !cardFlipped;
  if (cardFlipped) {
    frontEl.classList.add("hidden");
    backEl.classList.remove("hidden");
  } else {
    frontEl.classList.remove("hidden");
    backEl.classList.add("hidden");
  }
}

function nextCard() {
  var data  = getFlashcards();
  var cards = data[currentDeck] || [];
  if (cards.length === 0) return;

  currentCardIdx = (currentCardIdx + 1) % cards.length;
  showCard(cards, currentCardIdx);
}

function prevCard() {
  var data  = getFlashcards();
  var cards = data[currentDeck] || [];
  if (cards.length === 0) return;

  currentCardIdx = (currentCardIdx - 1 + cards.length) % cards.length;
  showCard(cards, currentCardIdx);
}

// ============================================================
//  STUDY LOGGER
// ============================================================

function getLogs() {
  return JSON.parse(localStorage.getItem("ss_studylogs") || "[]");
}

function saveLogs(logs) {
  localStorage.setItem("ss_studylogs", JSON.stringify(logs));
}

function addStudyLog() {
  var subjectInput = document.getElementById("logSubject");
  var hoursInput   = document.getElementById("logHours");
  var notesInput   = document.getElementById("logNotes");
  var dateInput    = document.getElementById("logDate");

  var subject = subjectInput.value.trim();
  var hours   = parseFloat(hoursInput.value);
  var notes   = notesInput.value.trim();
  var date    = dateInput.value || getTodayStr();

  if (!subject) {
    alert("Please enter a subject name.");
    return;
  }

  if (isNaN(hours) || hours <= 0) {
    alert("Please enter a valid number of hours.");
    return;
  }

  var logs = getLogs();
  logs.unshift({ id: makeId(), subject: subject, hours: hours, notes: notes, date: date });
  saveLogs(logs);

  subjectInput.value = "";
  hoursInput.value   = "";
  notesInput.value   = "";
  dateInput.value    = "";

  renderStudyLog();
}

function deleteStudyLog(id) {
  var logs = getLogs().filter(function(l) { return l.id !== id; });
  saveLogs(logs);
  renderStudyLog();
}

function renderStudyLog() {
  var listEl = document.getElementById("studylogList");
  var empty  = document.getElementById("studylogEmpty");
  if (!listEl) return;

  var logs = getLogs();
  listEl.innerHTML = "";

  if (logs.length === 0) {
    if (empty) empty.classList.remove("hidden");
    updateStudyStats([]);
    return;
  }
  if (empty) empty.classList.add("hidden");

  logs.forEach(function(log) {
    var entry = document.createElement("div");
    entry.className = "log-entry";
    entry.innerHTML =
      '<span class="log-subject">' + escHtml(log.subject) + '</span>' +
      '<span class="log-duration">' + log.hours + 'h</span>' +
      (log.notes ? '<span class="log-note-text">' + escHtml(log.notes) + '</span>' : '') +
      '<span class="log-date-text">' + formatDate(log.date) + '</span>' +
      '<button class="log-delete" onclick="deleteStudyLog(\'' + log.id + '\')">🗑</button>';
    listEl.appendChild(entry);
  });

  updateStudyStats(logs);
}

function updateStudyStats(logs) {
  var today    = getTodayStr();
  var weekAgo  = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  var todayHours = 0;
  var weekHours  = 0;
  var totalHours = 0;

  logs.forEach(function(log) {
    totalHours += log.hours;

    if (log.date === today) {
      todayHours += log.hours;
    }

    var logDate = new Date(log.date + "T00:00:00");
    if (logDate >= weekAgo) {
      weekHours += log.hours;
    }
  });

  var fmt = function(h) { return parseFloat(h.toFixed(1)) + "h"; };

  var todayEl = document.getElementById("logToday");
  var weekEl  = document.getElementById("logWeek");
  var totalEl = document.getElementById("logTotal");

  if (todayEl) todayEl.textContent = fmt(todayHours);
  if (weekEl)  weekEl.textContent  = fmt(weekHours);
  if (totalEl) totalEl.textContent = fmt(totalHours);
}

// ============================================================
//  DASHBOARD STATS (Overview Cards)
// ============================================================

function updateDashboardStats() {
  // Notes count
  var notesCount = document.getElementById("statNotes");
  if (notesCount) notesCount.textContent = getNotes().length;

  // Pending tasks count
  var tasks        = getTasks();
  var pendingCount = tasks.filter(function(t) { return !t.done; }).length;
  var tasksStat    = document.getElementById("statTasks");
  if (tasksStat) tasksStat.textContent = pendingCount;

  // Attendance
  var attendanceStat = document.getElementById("statAttendance");
  if (attendanceStat) {
    var saved = localStorage.getItem("ss_attendance");
    attendanceStat.textContent = saved ? saved + "%" : "--%";
  }

  // Habit streak (max streak across all habits)
  var maxStreak = 0;
  defaultHabits.forEach(function(h) {
    var s = getStreak(h.id);
    if (s > maxStreak) maxStreak = s;
  });
  var streakStat = document.getElementById("statStreak");
  if (streakStat) streakStat.textContent = maxStreak + " days";
}

// ============================================================
//  ESCAPE HTML (Prevent XSS)
// ============================================================

function escHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ============================================================
//  INITIAL PAGE SETUP (on DOM ready)
// ============================================================

document.addEventListener("DOMContentLoaded", function() {

  // Load theme first (both pages)
  loadTheme();

  // Detect which page we're on
  var isAuthPage = document.body.classList.contains("auth-page");

  if (isAuthPage) {
    // Auth page – nothing more to do
    return;
  }

  // Dashboard page – check auth
  checkAuth();

  // Start live clock and quote rotator
  startClock();
  rotateQuotes();

  // Load all sections
  renderNotes();
  renderTasks();
  renderHabits();
  renderDecks();
  renderStudyLog();
  renderExams();
  loadPomodoroCount();
  updateDashboardStats();

  // Initialize pomodoro timer display
  updateTimerDisplay();

  // Add initial GPA row so the user sees something
  addGpaRow();
  addGpaRow();

  // Set today's date as default in date inputs
  var today = getTodayStr();
  var logDateInput = document.getElementById("logDate");
  if (logDateInput) logDateInput.value = today;
  var examDateInput = document.getElementById("examDate");
  // Don't default exam date – user should pick it
});