
const apps = [
  "Phone", "Messages", "Gallery", "Browser",
  "Music", "Files", "Calendar", "Camera",
  "Notes", "NEXORA AI", "Settings", "Handwriting",
  "Font Studio", "Calculator", "Clock", "Privacy Centre",
  "Control Centre", "Device Centre", "Game Mode", "Weather"
];

const $ = id => document.getElementById(id);

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit", minute: "2-digit", hour12: false
  });

  const date = now.toLocaleDateString([], {
    weekday: "long", month: "long", day: "numeric"
  });

  $("bigClock").textContent = time;
  $("statusTime").textContent = time;
  $("clockDate").textContent = date;
  $("fullDate").textContent = date;

  const hour = now.getHours();
  $("greeting").textContent =
    hour < 12 ? "Good morning." :
    hour < 18 ? "Good afternoon." : "Good evening.";
}

updateClock();
setInterval(updateClock, 1000);

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function closePanels() {
  document.querySelectorAll(".panel, .app-window, .search-overlay")
    .forEach(panel => panel.classList.remove("open"));
}

function openApp(name) {
  closePanels();
  $("windowTitle").textContent = name;

  const descriptions = {
    "Files": "Your file workspace is coming next. Create folders, edit code and manage your projects.",
    "Notes": "Your personal notes workspace is coming next. Organise ideas, lists and reminders.",
    "NEXORA AI": "AI assistant connection will be added in a later version using a secure backend.",
    "Browser": "Your NEXORA browser workspace. A full browser requires a dedicated browser engine.",
    "Gallery": "Your photo and media workspace will be built in a future update.",
    "Calendar": "Plan your days, organise events and manage your schedule.",
    "Camera": "Camera integration requires native Android app permissions.",
    "Handwriting": "Handwriting Studio will let you write, draw and save digital notes.",
    "Settings": "Customise your NEXORA experience.",
    "Font Studio": "Explore handwriting, modern, elegant and futuristic font styles.",
    "Privacy Centre": "Manage NEXORA privacy options and private workspace settings.",
    "Control Centre": "Quick controls for your NEXORA interface.",
    "Device Centre": "View your device dashboard. Real device readings require Android integration.",
    "Game Mode": "Your gaming dashboard and focus tools are coming soon."
  };

  const description = descriptions[name] ||
    `${name} will be developed as part of the NEXORA OS project.`;

  $("windowContent").innerHTML = `
    <div class="widget-label">NEXORA APPLICATION</div>
    <h3>${name}</h3>
    <p>${description}</p>
    <button class="action-button" id="appOkay">Got it</button>
  `;

  $("appWindow").classList.add("open");
  $("appOkay").addEventListener("click", () => {
    $("appWindow").classList.remove("open");
  });
}

document.querySelectorAll("[data-app]").forEach(button => {
  button.addEventListener("click", () => {
    openApp(button.dataset.app);
  });
});

$("startButton").addEventListener("click", () => {
  $("quickPanel").classList.remove("open");
  $("startPanel").classList.toggle("open");
});

$("quickButton").addEventListener("click", () => {
  $("startPanel").classList.remove("open");
  $("quickPanel").classList.toggle("open");
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    $(button.dataset.close).classList.remove("open");
  });
});

$("closeApp").addEventListener("click", () => {
  $("appWindow").classList.remove("open");
});

$("allAppsButton").addEventListener("click", () => {
  openApp("App Library");
  $("windowContent").innerHTML = `
    <div class="widget-label">YOUR APPLICATIONS</div>
    <h3>App Library</h3>
    <div class="start-grid">
      ${apps.map(name => `
        <button class="library-app" data-library-app="${name}">
          ✦<span>${name}</span>
        </button>
      `).join("")}
    </div>
  `;

  document.querySelectorAll("[data-library-app]").forEach(button => {
    button.addEventListener("click", () => openApp(button.dataset.libraryApp));
  });
});

function openSearch() {
  closePanels();
  $("searchOverlay").classList.add("open");
  $("appSearch").value = "";
  renderSearch("");
  $("appSearch").focus();
}

$("searchButton").addEventListener("click", openSearch);
$("panelSearch").addEventListener("click", openSearch);
$("closeSearch").addEventListener("click", () => {
  $("searchOverlay").classList.remove("open");
});

$("appSearch").addEventListener("input", event => {
  renderSearch(event.target.value);
});

function renderSearch(query) {
  const matches = apps.filter(name =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  $("searchResults").innerHTML = matches.length
    ? matches.map(name => `
        <button class="result-item" data-result="${name}">✦ &nbsp; ${name}</button>
      `).join("")
    : `<p class="muted">No matching apps found.</p>`;

  document.querySelectorAll("[data-result]").forEach(button => {
    button.addEventListener("click", () => openApp(button.dataset.result));
  });
}

document.querySelectorAll("[data-toggle]").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");

    const label = button.querySelector("span").textContent;

    if (label === "Dark mode") {
      document.body.classList.remove("light");
      showToast("Dark appearance selected");
    } else {
      showToast(label + " interface setting changed");
    }
  });
});

$("brightness").addEventListener("input", event => {
  const value = Number(event.target.value);
  document.querySelector(".home").style.filter =
    `brightness(${value / 100})`;
});

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }

  if (event.key === "Escape") closePanels();
});

// Restore the user's appearance preference.
const savedTheme = localStorage.getItem("nexora-theme");
if (savedTheme === "light") document.body.classList.add("light");

$("windowContent").addEventListener("click", event => {
  if (event.target.id === "themeToggle") {
    document.body.classList.toggle("light");
    const theme = document.body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("nexora-theme", theme);
    showToast(theme + " theme enabled");
  }
});

showToast("Welcome to NEXORA OS");
