const $ = (selector) => document.querySelector(selector);
const historyKey = "csi_search_history_v1";
let searches = JSON.parse(localStorage.getItem(historyKey) || "[]");

const historyList = $("#historyList");
const welcome = $("#welcome");
const resultsView = $("#resultsView");
const searchInput = $("#searchInput");
const resultsSearchInput = $("#resultsSearchInput");
const toast = $("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderHistory() {
  historyList.innerHTML = "";
  if (!searches.length) {
    historyList.innerHTML = '<div class="history-empty">Your recent searches will appear here.</div>';
    return;
  }
  searches.forEach((query) => {
    const button = document.createElement("button");
    button.className = "history-item";
    button.innerHTML = '<span class="history-symbol">⌕</span><span class="history-text"></span>';
    button.querySelector(".history-text").textContent = query;
    button.title = query;
    button.addEventListener("click", () => runSearch(query));
    historyList.appendChild(button);
  });
}

function runSearch(rawQuery) {
  const query = rawQuery.trim();
  if (!query) {
    showToast("Enter a product or shopping requirement first.");
    return;
  }
  searches = [query, ...searches.filter(item => item.toLowerCase() !== query.toLowerCase())].slice(0, 40);
  localStorage.setItem(historyKey, JSON.stringify(searches));
  renderHistory();
  $("#resultsTitle").textContent = query;
  resultsSearchInput.value = query;
  welcome.classList.add("hidden");
  resultsView.classList.remove("hidden");
  $("#sidebar").classList.remove("open");

  // BACKEND INTEGRATION:
  // Replace this preview state with a POST request to your FastAPI /search endpoint.
  // Example: fetch("https://YOUR-API/search", { method:"POST", headers:{...}, body:JSON.stringify({query}) })
  showToast("Search saved. Connect the FastAPI backend to fetch live products.");
}

$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  runSearch(searchInput.value);
});
$("#resultsSearchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  runSearch(resultsSearchInput.value);
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => runSearch(button.dataset.query));
});
$("#newSearch").addEventListener("click", () => {
  welcome.classList.remove("hidden");
  resultsView.classList.add("hidden");
  searchInput.value = "";
  searchInput.focus();
  $("#sidebar").classList.remove("open");
});
$("#refineSearch").addEventListener("click", () => {
  resultsSearchInput.focus();
  resultsSearchInput.select();
});
$("#clearHistory").addEventListener("click", () => {
  searches = [];
  localStorage.removeItem(historyKey);
  renderHistory();
  showToast("Search history cleared.");
});
$("#profileButton").addEventListener("click", () => $("#profilePopover").classList.toggle("open"));
document.addEventListener("click", (event) => {
  if (!$("#profileMenu").contains(event.target)) $("#profilePopover").classList.remove("open");
});
document.querySelectorAll(".profile-popover button").forEach(button => {
  button.addEventListener("click", () => {
    const actions = {
      account: "Account settings will be connected to authentication.",
      preferences: "Preferences panel will be added with account settings.",
      signout: "Sign-out will work once authentication is configured."
    };
    showToast(actions[button.dataset.action]);
    $("#profilePopover").classList.remove("open");
  });
});
$("#motionToggle").addEventListener("click", () => {
  document.body.classList.toggle("motion-off");
  const off = document.body.classList.contains("motion-off");
  $("#motionToggle").textContent = off ? "◉" : "◌";
  showToast(off ? "Background motion paused." : "Subtle background motion enabled.");
});
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  showToast(document.body.classList.contains("light-mode") ? "Light appearance enabled." : "Cyberpunk dark appearance enabled.");
});
$("#openSidebar").addEventListener("click", () => $("#sidebar").classList.add("open"));
$("#closeSidebar").addEventListener("click", () => $("#sidebar").classList.remove("open"));

renderHistory();
