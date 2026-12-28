const defaultLessons = [
  { time: "08:00", title: "Morning circle", area: "Language activities", detail: "Class meeting · 30 minutes", complete: true },
  { time: "08:30", title: "Exploring numbers", area: "Mathematical activities", detail: "Counting and sorting · 45 minutes", complete: true },
  { time: "09:30", title: "Nature walk", area: "Environmental activities", detail: "Plants around us · 40 minutes", complete: false },
  { time: "10:30", title: "Creative expression", area: "Creative activities", detail: "Drawing and colours · 35 minutes", complete: false },
];

const savedLessons = JSON.parse(localStorage.getItem("kindyLessons") || "null");
const lessons = Array.isArray(savedLessons) ? savedLessons : defaultLessons;

const icons = {
  "Language activities": '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>',
  "Mathematical activities": '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><path d="m14 6 4 4M6 14l4 4"/></svg>',
  "Environmental activities": '<svg viewBox="0 0 24 24"><path d="M12 21V10M12 14c-4 0-7-3-7-7 4 0 7 3 7 7ZM12 10c0-4 3-7 7-7 0 4-3 7-7 7Z"/></svg>',
  "Creative activities": '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3-.8-1 .1-3 2-3h2A9 9 0 0 0 12 3Z"/><circle cx="8" cy="9" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/></svg>',
  "Movement and nutrition": '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="m10 8-3 4 4 2 1 7M14 8l3 4-4 2-1 7M7 12l-3 3M17 12l3 3"/></svg>',
};

function renderWeek() {
  const dates = [
    ["Mon", "28"], ["Tue", "29"], ["Wed", "30"], ["Thu", "31"],
    ["Fri", "1"], ["Sat", "2"], ["Sun", "3"],
  ];
  document.getElementById("weekDays").innerHTML = dates.map(([day, date], index) =>
    `<button class="day-button ${index === 0 ? "active" : ""}" data-index="${index}"><span>${day}</span><strong>${date}</strong></button>`
  ).join("");

  document.querySelectorAll(".day-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".day-button").forEach(day => day.classList.remove("active"));
      button.classList.add("active");
    });
  });
}

function renderTimeline() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = lessons.map(lesson => `
    <article class="lesson-row">
      <time class="lesson-time">${lesson.time}</time>
      <span class="lesson-dot"></span>
      <div class="lesson-card" data-area="${lesson.area}">
        <div class="lesson-symbol">${icons[lesson.area]}</div>
        <div class="lesson-info"><strong>${lesson.title}</strong><span>${lesson.area} · ${lesson.detail}</span></div>
        <span class="lesson-status ${lesson.complete ? "complete" : ""}" title="${lesson.complete ? "Complete" : "Not complete"}"></span>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

renderWeek();
renderTimeline();

const modal = document.getElementById("modalBackdrop");
const openModal = () => { modal.hidden = false; modal.querySelector("input").focus(); };
const closeModal = () => { modal.hidden = true; document.getElementById("lessonForm").reset(); };

document.getElementById("newPlanButton").addEventListener("click", openModal);
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });

document.getElementById("lessonForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = form.get("title").trim();
  const area = form.get("area");
  const time = form.get("time");
  lessons.push({
    time,
    title,
    area,
    detail: "New lesson plan",
    complete: false,
  });
  lessons.sort((a, b) => a.time.localeCompare(b.time));
  localStorage.setItem("kindyLessons", JSON.stringify(lessons));
  renderTimeline();
  document.getElementById("plannedCount").textContent = lessons.length;
  closeModal();
  showToast("Lesson plan created");
});

document.querySelectorAll(".nav-item[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const view = button.dataset.view;
    if (view !== "overview") showToast(`${button.textContent.trim()} selected`);
    document.getElementById("sidebar").classList.remove("open");
  });
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});
