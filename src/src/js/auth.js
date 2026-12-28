/* SignBridge prototype - authentication (SB-SRC-001), v1.1: logout added (SB-CR-001) */
const SESSION_KEY = "signbridge_user";

async function loadUsers() {
  const res = await fetch("data/users.json");
  if (!res.ok) throw new Error("Could not load users.json");
  return (await res.json()).users;
}

function getSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); }
  catch (e) { return null; }
}

function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
}

function requireLogin() {
  const user = getSession();
  if (!user) { window.location.href = "index.html"; }
  return user;
}

async function handleLogin(event) {
  event.preventDefault();
  const msg = document.getElementById("msg");
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  msg.className = "msg";
  try {
    const users = await loadUsers();
    const match = users.find(u => u.username === username && u.password === password);
    if (!match) {
      msg.textContent = "Incorrect username or password.";
      msg.className = "msg err";
      return;
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: match.username, name: match.name, role: match.role }));
    window.location.href = "services.html";
  } catch (e) {
    msg.textContent = "Cannot load user data. Run the app through a local web server (see README).";
    msg.className = "msg err";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  if (form) {
    if (getSession()) { window.location.href = "services.html"; return; }
    form.addEventListener("submit", handleLogin);
  }
});
