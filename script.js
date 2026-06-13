const desktop = document.querySelector("#desktop");
const windows = [...document.querySelectorAll(".app-window")];
const launchers = [...document.querySelectorAll("[data-open]")];
const dockButtons = [...document.querySelectorAll(".dock [data-open]")];
const clock = document.querySelector("#clock");
const visitorCounter = document.querySelector("#visitor-counter");
const bootScreen = document.querySelector("#boot-screen");
const bootLines = document.querySelector("#boot-lines");
const typingLine = document.querySelector("#typing-line");
const startButton = document.querySelector("#start-button");
const launcherButton = document.querySelector("#launcher-button");
const startMenu = document.querySelector("#start-menu");
const notificationButton = document.querySelector("#notification-button");
const notificationCenter = document.querySelector("#notification-center");
const shutdownButton = document.querySelector("#shutdown-button");
const searchInput = document.querySelector("#global-search");
const searchResults = document.querySelector("#search-results");
const contextMenu = document.querySelector("#context-menu");
const arrangeIconsButton = document.querySelector("#arrange-icons");
const cursorDot = document.querySelector("#cursor-dot");
const terminalOutput = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const profilePhotoInput = document.querySelector("#profile-photo-input");
const profilePhotoPreview = document.querySelector("#profile-photo-preview");
const photoPlaceholder = document.querySelector("#photo-placeholder");
const wallpaperInput = document.querySelector("#wallpaper-input");
const themeToggle = document.querySelector("#theme-toggle");
const animationToggle = document.querySelector("#animation-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const cropModal = document.querySelector("#crop-modal");
const cropCanvas = document.querySelector("#crop-canvas");
const cropZoom = document.querySelector("#crop-zoom");
const cropX = document.querySelector("#crop-x");
const cropY = document.querySelector("#crop-y");
const cropCancel = document.querySelector("#crop-cancel");
const cropApply = document.querySelector("#crop-apply");
const cropContext = cropCanvas.getContext("2d");
const cropImage = new Image();

let zIndex = 30;
let currentTheme = localStorage.getItem("raktimosTheme") || "dark";
let currentAccent = localStorage.getItem("raktimosAccent") || "cyan";
let soundEnabled = localStorage.getItem("raktimosSound") === "true";
let animationEnabled = localStorage.getItem("raktimosAnimations") !== "false";

const apps = {
  about: "About Me Profile Raktim",
  education: "Education IIT Madras Data Science",
  spiritual: "Spiritual Learning Acharya Prashant Vedanta Gita",
  vegan: "Vegan Lifestyle Compassion Ethical Living",
  kungfu: "Kung Fu Brown Belt Martial Arts",
  fitness: "Fitness Gym Strength Health",
  art: "Art Drawing Gallery Sketchbook",
  cooking: "Cooking Recipes Nutrition",
  youtube: "Wisdom for OCD Anxiety YouTube Channel",
  projects: "Projects Programming Data Science AI",
  certificates: "Certificates Achievements Uploads",
  contact: "Contact Instagram LinkedIn GitHub YouTube Email Resume",
  terminal: "Terminal Commands Console",
  settings: "Settings Theme Wallpaper Animation Sound",
};

const bootMessages = [
  "Initializing System...",
  "Loading Data Science Workspace...",
  "Loading Wisdom Library...",
  "Loading Vegan Lifestyle Module...",
  "Loading Martial Arts Archive...",
  "Loading Fitness Dashboard...",
  "Loading YouTube Studio...",
  "System Ready.",
  "Welcome Raktim.",
];

const typingMessages = [
  "Building a life around clarity, discipline and learning.",
  "Data Science workspace online.",
  "Wisdom Library connected.",
  "Fitness, Kung Fu and creative modules active.",
];

const terminalCommands = {
  help: "Commands: help, about, education, spiritual, vegan, kungfu, fitness, cooking, youtube, projects, contact, whoami, clear",
  about: "Raktim Ranjan Kashyap explores Data Science, Programming, Advait Vedanta, Fitness, Martial Arts, Creative Arts, Cooking, and Meaningful Living.",
  education: "IIT Madras BS Data Science Student. Foundation Level: Python Programming, Statistics 2, Mathematics 2.",
  spiritual: "Student of Acharya Prashant. Studying Bhagavad Gita, Sant Sarita, Tao Te Ching, Ribhu Gita, Vedanta, Self Knowledge, and Practical Spirituality.",
  vegan: "Vegan lifestyle based on awareness, compassion, ethical living, environmental responsibility, and health awareness.",
  kungfu: "Brown Belt in Kung Fu. Focus: Discipline, Focus, Self Control, Conditioning, Consistency.",
  fitness: "Gym Enthusiast. Strength, Health, Consistency, Discipline, and Personal Growth.",
  cooking: "Cooking Journey: Recipes, Nutrition, and Future Recipe Collection.",
  youtube: "Wisdom for OCD & Anxiety helps people understand and move beyond OCD, Anxiety and related psychological struggles through awareness, understanding and self-observation.",
  projects: "RaktimOS v2.0 plus future Programming, Data Science, AI, and Game Development projects.",
  contact: "Contact Center: Instagram, X, LinkedIn, GitHub, YouTube, Email, Resume, Profile Photo placeholders.",
  whoami: "Raktim Ranjan Kashyap\nIIT Madras BS Data Science Student\nStudent of Acharya Prashant\nVegan\nKung Fu Brown Belt\nCreator of Wisdom for OCD & Anxiety",
};

function bootSequence() {
  bootMessages.forEach((message, index) => {
    window.setTimeout(() => {
      const line = document.createElement("p");
      line.textContent = message;
      bootLines.appendChild(line);
    }, index * 360);
  });

  window.setTimeout(() => {
    bootScreen.classList.add("done");
    openWindow("about");
  }, 4200);
}

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function updateVisitorCounter() {
  const count = Number(localStorage.getItem("raktimosVisitors") || "0") + 1;
  localStorage.setItem("raktimosVisitors", String(count));
  visitorCounter.textContent = `Visitor ${String(count).padStart(3, "0")}`;
}

function playClick() {
  if (!soundEnabled) return;
  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.frequency.value = 520;
  gain.gain.setValueAtTime(0.025, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.08);
}

function focusWindow(windowElement) {
  zIndex += 1;
  windowElement.style.zIndex = zIndex;
  dockButtons.forEach((button) => button.classList.toggle("active", button.dataset.open === windowElement.id));
}

function openWindow(id) {
  const windowElement = document.getElementById(id);
  if (!windowElement) return;

  windows.forEach((panel) => {
    if (panel.id !== id) {
      panel.hidden = true;
      panel.classList.remove("minimized");
    }
  });

  windowElement.hidden = false;
  windowElement.classList.remove("minimized");
  restoreWindowState(windowElement);
  focusWindow(windowElement);
  closeFloatingPanels();
  playClick();

  if (id === "terminal") {
    requestAnimationFrame(() => terminalInput.focus());
  }
}

function closeWindow(windowElement) {
  windowElement.hidden = true;
  dockButtons.forEach((button) => button.classList.remove("active"));
}

function minimizeWindow(windowElement) {
  windowElement.classList.add("minimized");
}

function maximizeWindow(windowElement) {
  windowElement.classList.toggle("maximized");
  focusWindow(windowElement);
}

function saveWindowState(windowElement) {
  if (window.innerWidth <= 900 || windowElement.classList.contains("maximized")) return;
  const state = {
    left: windowElement.offsetLeft,
    top: windowElement.offsetTop,
    width: windowElement.offsetWidth,
    height: windowElement.offsetHeight,
  };
  localStorage.setItem(`raktimosWindow:${windowElement.id}`, JSON.stringify(state));
}

function restoreWindowState(windowElement) {
  if (window.innerWidth <= 900) return;
  const saved = localStorage.getItem(`raktimosWindow:${windowElement.id}`);
  if (!saved) return;
  const state = JSON.parse(saved);
  windowElement.style.left = `${Math.max(0, state.left)}px`;
  windowElement.style.top = `${Math.max(0, state.top)}px`;
  windowElement.style.width = `${Math.max(320, state.width)}px`;
  windowElement.style.height = `${Math.max(280, state.height)}px`;
}

function setupWindowControls(windowElement) {
  const bar = windowElement.querySelector(".window-bar");
  const handle = windowElement.querySelector(".resize-handle");

  bar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || window.innerWidth <= 900) return;
    windowElement.classList.remove("maximized");
    focusWindow(windowElement);
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = windowElement.offsetLeft;
    const startTop = windowElement.offsetTop;

    function move(pointerEvent) {
      windowElement.style.left = `${Math.max(0, startLeft + pointerEvent.clientX - startX)}px`;
      windowElement.style.top = `${Math.max(0, startTop + pointerEvent.clientY - startY)}px`;
    }

    function stop() {
      saveWindowState(windowElement);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  });

  handle?.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 900) return;
    event.preventDefault();
    focusWindow(windowElement);
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = windowElement.offsetWidth;
    const startHeight = windowElement.offsetHeight;

    function resize(pointerEvent) {
      windowElement.style.width = `${Math.max(320, startWidth + pointerEvent.clientX - startX)}px`;
      windowElement.style.height = `${Math.max(280, startHeight + pointerEvent.clientY - startY)}px`;
    }

    function stop() {
      saveWindowState(windowElement);
      window.removeEventListener("pointermove", resize);
      window.removeEventListener("pointerup", stop);
    }

    window.addEventListener("pointermove", resize);
    window.addEventListener("pointerup", stop);
  });

  windowElement.addEventListener("pointerdown", () => focusWindow(windowElement));

  windowElement.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "close") closeWindow(windowElement);
      if (action === "minimize") minimizeWindow(windowElement);
      if (action === "maximize") maximizeWindow(windowElement);
    });
  });
}

function setupDesktopIcon(icon, index) {
  const saved = localStorage.getItem(`raktimosIcon:${icon.dataset.open}`);
  if (saved && window.innerWidth > 900) {
    const position = JSON.parse(saved);
    icon.style.left = `${position.left}px`;
    icon.style.top = `${position.top}px`;
  }

  icon.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 900) return;
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = icon.offsetLeft;
    const startTop = icon.offsetTop;
    let moved = false;
    icon.setPointerCapture(event.pointerId);

    function move(pointerEvent) {
      const dx = pointerEvent.clientX - startX;
      const dy = pointerEvent.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      icon.classList.add("dragging");
      icon.style.left = `${Math.max(0, startLeft + dx)}px`;
      icon.style.top = `${Math.max(0, startTop + dy)}px`;
    }

    function stop() {
      icon.classList.remove("dragging");
      localStorage.setItem(`raktimosIcon:${icon.dataset.open}`, JSON.stringify({ left: icon.offsetLeft, top: icon.offsetTop }));
      icon.removeEventListener("pointermove", move);
      icon.removeEventListener("pointerup", stop);
      if (!moved) openWindow(icon.dataset.open);
    }

    icon.addEventListener("pointermove", move);
    icon.addEventListener("pointerup", stop);
  });

  icon.addEventListener("keydown", (event) => {
    if (event.key === "Enter") openWindow(icon.dataset.open);
  });
}

function arrangeIcons() {
  document.querySelectorAll(".desktop-icon").forEach((icon, index) => {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const left = 28 + col * 122;
    const top = 86 + row * 110;
    icon.style.left = `${left}px`;
    icon.style.top = `${top}px`;
    localStorage.setItem(`raktimosIcon:${icon.dataset.open}`, JSON.stringify({ left, top }));
  });
  contextMenu.hidden = true;
}

function closeFloatingPanels() {
  startMenu.hidden = true;
  notificationCenter.hidden = true;
  searchResults.hidden = true;
  contextMenu.hidden = true;
}

function applyAppearance() {
  document.body.classList.toggle("light-theme", currentTheme === "light");
  document.body.classList.toggle("theme-royal", currentAccent === "royal");
  document.body.classList.toggle("theme-green", currentAccent === "green");
  document.body.classList.toggle("no-animations", !animationEnabled);
  themeToggle.textContent = currentTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  animationToggle.checked = animationEnabled;
  soundToggle.checked = soundEnabled;
}

function typeLoop(messageIndex = 0, letterIndex = 0) {
  const message = typingMessages[messageIndex];
  typingLine.textContent = message.slice(0, letterIndex);
  if (letterIndex <= message.length) {
    window.setTimeout(() => typeLoop(messageIndex, letterIndex + 1), 38);
  } else {
    window.setTimeout(() => typeLoop((messageIndex + 1) % typingMessages.length, 0), 1500);
  }
}

function appendTerminalLine(text, isPrompt = false) {
  const lines = text.split("\n");
  lines.forEach((lineText, index) => {
    const line = document.createElement("p");
    if (isPrompt && index === 0) {
      const prompt = document.createElement("span");
      prompt.textContent = "raktim@os";
      line.append(prompt, `:~$ ${lineText}`);
    } else {
      line.textContent = lineText;
    }
    terminalOutput.appendChild(line);
  });
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function handleTerminalCommand() {
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  if (command === "clear") {
    terminalOutput.replaceChildren();
    terminalInput.value = "";
    return;
  }
  appendTerminalLine(command, true);
  appendTerminalLine(terminalCommands[command] ?? `Command not found: ${command}. Type help.`);
  terminalInput.value = "";
}

function runSearch(query) {
  const cleanQuery = query.trim().toLowerCase();
  searchResults.replaceChildren();
  if (!cleanQuery) {
    searchResults.hidden = true;
    return;
  }

  Object.entries(apps)
    .filter(([id, text]) => `${id} ${text}`.toLowerCase().includes(cleanQuery))
    .forEach(([id, text]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.addEventListener("click", () => openWindow(id));
      searchResults.appendChild(button);
    });

  if (!searchResults.children.length) {
    const empty = document.createElement("p");
    empty.textContent = "No apps found.";
    searchResults.appendChild(empty);
  }
  searchResults.hidden = false;
}

function drawCropPreview() {
  if (!cropImage.src) return;
  const size = cropCanvas.width;
  const zoom = Number(cropZoom.value);
  const offsetX = Number(cropX.value);
  const offsetY = Number(cropY.value);
  const baseScale = Math.max(size / cropImage.width, size / cropImage.height);
  const width = cropImage.width * baseScale * zoom;
  const height = cropImage.height * baseScale * zoom;
  const x = (size - width) / 2 + offsetX;
  const y = (size - height) / 2 + offsetY;

  cropContext.clearRect(0, 0, size, size);
  cropContext.save();
  cropContext.beginPath();
  cropContext.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
  cropContext.clip();
  cropContext.fillStyle = "#071320";
  cropContext.fillRect(0, 0, size, size);
  cropContext.drawImage(cropImage, x, y, width, height);
  cropContext.restore();
}

function openCropper(file) {
  cropZoom.value = "1";
  cropX.value = "0";
  cropY.value = "0";
  cropImage.onload = () => {
    cropModal.hidden = false;
    drawCropPreview();
  };
  cropImage.src = URL.createObjectURL(file);
}

launchers.forEach((button) => {
  if (button.classList.contains("desktop-icon")) return;
  button.addEventListener("click", () => openWindow(button.dataset.open));
});

windows.forEach(setupWindowControls);
document.querySelectorAll(".desktop-icon").forEach(setupDesktopIcon);

startButton.addEventListener("click", () => {
  startMenu.hidden = !startMenu.hidden;
  notificationCenter.hidden = true;
  searchResults.hidden = true;
});

launcherButton.addEventListener("click", () => {
  startMenu.hidden = !startMenu.hidden;
});

notificationButton.addEventListener("click", () => {
  notificationCenter.hidden = !notificationCenter.hidden;
  startMenu.hidden = true;
});

shutdownButton.addEventListener("click", () => {
  bootScreen.classList.remove("done");
  bootLines.replaceChildren();
  window.setTimeout(bootSequence, 300);
});

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  localStorage.setItem("raktimosTheme", currentTheme);
  applyAppearance();
});

document.querySelectorAll("[data-theme]").forEach((button) => {
  button.addEventListener("click", () => {
    currentAccent = button.dataset.theme;
    localStorage.setItem("raktimosAccent", currentAccent);
    applyAppearance();
  });
});

animationToggle.addEventListener("change", () => {
  animationEnabled = animationToggle.checked;
  localStorage.setItem("raktimosAnimations", String(animationEnabled));
  applyAppearance();
});

soundToggle.addEventListener("change", () => {
  soundEnabled = soundToggle.checked;
  localStorage.setItem("raktimosSound", String(soundEnabled));
});

searchInput.addEventListener("input", () => runSearch(searchInput.value));

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleTerminalCommand();
});

terminalInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  handleTerminalCommand();
});

profilePhotoInput.addEventListener("change", () => {
  const file = profilePhotoInput.files?.[0];
  if (file) openCropper(file);
});

[cropZoom, cropX, cropY].forEach((control) => control.addEventListener("input", drawCropPreview));

cropCancel.addEventListener("click", () => {
  cropModal.hidden = true;
  profilePhotoInput.value = "";
});

cropApply.addEventListener("click", () => {
  const croppedPhoto = cropCanvas.toDataURL("image/png");
  profilePhotoPreview.src = croppedPhoto;
  profilePhotoPreview.hidden = false;
  photoPlaceholder.hidden = true;
  localStorage.setItem("raktimosProfilePhoto", croppedPhoto);
  cropModal.hidden = true;
  profilePhotoInput.value = "";
});

wallpaperInput.addEventListener("change", () => {
  const file = wallpaperInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const image = `url("${reader.result}")`;
    document.documentElement.style.setProperty("--wallpaper-image", image);
    localStorage.setItem("raktimosWallpaper", image);
  };
  reader.readAsDataURL(file);
});

desktop.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  contextMenu.style.left = `${Math.min(event.clientX, window.innerWidth - 200)}px`;
  contextMenu.style.top = `${Math.min(event.clientY, window.innerHeight - 150)}px`;
  contextMenu.hidden = false;
});

arrangeIconsButton.addEventListener("click", arrangeIcons);

document.addEventListener("pointermove", (event) => {
  cursorDot.style.left = `${event.clientX}px`;
  cursorDot.style.top = `${event.clientY}px`;
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.altKey && event.key.toLowerCase() === "t") {
    event.preventDefault();
    openWindow("terminal");
  }
  if (event.key === "Escape") {
    closeFloatingPanels();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".start-menu, .notification-center, .search-results, .context-menu, #start-button, #launcher-button, #notification-button, .search-box")) {
    closeFloatingPanels();
  }
});

const savedProfilePhoto = localStorage.getItem("raktimosProfilePhoto");
if (savedProfilePhoto) {
  profilePhotoPreview.src = savedProfilePhoto;
  profilePhotoPreview.hidden = false;
  photoPlaceholder.hidden = true;
}

const savedWallpaper = localStorage.getItem("raktimosWallpaper");
if (savedWallpaper) {
  document.documentElement.style.setProperty("--wallpaper-image", savedWallpaper);
}

updateClock();
updateVisitorCounter();
applyAppearance();
bootSequence();
typeLoop();
setInterval(updateClock, 1000);
