(function () {
  var STORAGE_KEY = "phxphoenix-theme";
  var doc = document.documentElement;
  var resolved = "light";

  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      resolved = saved;
    }
  } catch {
    resolved = "light";
  }

  doc.setAttribute("data-theme", resolved);
  doc.style.colorScheme = resolved;
})();
