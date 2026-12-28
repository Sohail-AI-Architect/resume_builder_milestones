const fields = ["name", "email", "phone", "education", "experience", "skills"];
const input = (key) => document.getElementById(key);
const display = document.getElementById("resume-display");
const link = document.getElementById("shareable-link");
const form = document.getElementById("resume-form");
function append(tag, text, editable = false) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (editable)
        element.contentEditable = "plaintext-only";
    display.append(element);
}
form.addEventListener("submit", event => {
    event.preventDefault();
    const username = input("username").value;
    const data = Object.fromEntries(fields.map(key => [key, input(key).value]));
    localStorage.setItem(username, JSON.stringify(data));
    display.replaceChildren();
    append("h2", "Editable Resume");
    for (const key of fields) {
        append("h3", key.charAt(0).toUpperCase() + key.slice(1));
        append("p", data[key], true);
    }
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("username", username);
    link.href = url.href;
    link.textContent = url.href;
    document.getElementById("shareable-link-container").style.display = "block";
});
document.getElementById("download-pdf").addEventListener("click", () => window.print());
window.addEventListener("DOMContentLoaded", () => {
    const username = new URL(window.location.href).searchParams.get("username");
    if (!username)
        return;
    const saved = localStorage.getItem(username);
    if (!saved)
        return;
    try {
        const data = JSON.parse(saved);
        if (!data || !fields.every(key => typeof data[key] === "string"))
            return;
        input("username").value = username;
        for (const key of fields)
            input(key).value = data[key];
    }
    catch {
        return;
    }
});
