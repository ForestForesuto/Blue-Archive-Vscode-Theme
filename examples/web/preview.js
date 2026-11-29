const button = document.querySelector("button");

button?.addEventListener("click", () => {
    const active = button.dataset.theme === "dark";
    button.dataset.theme = active ? "light" : "dark";
    button.textContent = active ? "Theme preview enabled" : "Preview theme";
});
