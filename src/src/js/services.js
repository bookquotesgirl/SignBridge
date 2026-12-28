/* SignBridge prototype - services list and booking (SB-SRC-002, SB-DB-001), v1.2: past-date check added (SB-CR-003) */
const BOOKINGS_KEY = "signbridge_bookings";
let interpreters = [];
let selected = null;

function loadBookings() {
  try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || []; }
  catch (e) { return []; }
}
function saveBookings(list) { localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list)); }

function todayString() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mm + "-" + dd;
}

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function renderList() {
  const box = document.getElementById("interpreter-list");
  const wanted = document.getElementById("filter").value;
  const shown = wanted ? interpreters.filter(i => i.specialties.includes(wanted)) : interpreters;
  if (shown.length === 0) {
    box.innerHTML = '<p class="sub">No interpreters match this specialty.</p>';
    return;
  }
  box.innerHTML = shown.map(i => `
    <div class="card interp">
      <h3>${esc(i.name)}</h3>
      <div class="meta">${esc(i.city)} &middot; Rating ${i.rating}</div>
      <div>${i.specialties.map(s => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      <div class="meta" style="margin-top:8px">Languages: ${esc(i.languages.join(", "))}</div>
      <div class="meta">Available: ${esc(i.available)}</div>
      <button data-id="${i.id}">Request booking</button>
    </div>`).join("");
  box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => openBooking(Number(b.dataset.id))));
}

function openBooking(id) {
  selected = interpreters.find(i => i.id === id);
  document.getElementById("booking-title").textContent = "Request " + selected.name;
  document.getElementById("booking-card").classList.remove("hidden");
  document.getElementById("booking-msg").className = "msg";
  document.getElementById("booking-card").scrollIntoView({ behavior: "smooth" });
}

function submitBooking(event) {
  event.preventDefault();
  const user = getSession();
  const msg = document.getElementById("booking-msg");
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const purpose = document.getElementById("purpose").value;
  const note = document.getElementById("note").value.trim();
  if (!selected || !date || !time) {
    msg.textContent = "Please choose a date and time.";
    msg.className = "msg err";
    return;
  }
  if (date < todayString()) {
    msg.textContent = "The date cannot be in the past. Please choose today or a later date.";
    msg.className = "msg err";
    return;
  }
  const list = loadBookings();
  list.push({
    id: Date.now(), user: user.username, interpreter: selected.name,
    date, time, purpose, note, status: "Requested"
  });
  saveBookings(list);
  msg.textContent = "Booking requested with " + selected.name + " on " + date + " at " + time + ".";
  msg.className = "msg ok";
  event.target.reset();
  renderBookings();
}

function renderBookings() {
  const user = getSession();
  const mine = loadBookings().filter(b => b.user === user.username);
  const body = document.getElementById("bookings-body");
  const empty = document.getElementById("no-bookings");
  empty.classList.toggle("hidden", mine.length > 0);
  body.innerHTML = mine.map(b => `<tr><td>${esc(b.interpreter)}</td><td>${esc(b.date)}</td><td>${esc(b.time)}</td><td>${esc(b.purpose)}</td><td>${esc(b.status)}</td></tr>`).join("");
}

document.addEventListener("DOMContentLoaded", async () => {
  const user = requireLogin();
  if (!user) return;
  document.getElementById("who").textContent = user.name + " (" + user.role + ")";
  document.getElementById("filter").addEventListener("change", renderList);
  document.getElementById("logout-btn").addEventListener("click", logout);
  document.getElementById("booking-form").addEventListener("submit", submitBooking);
  try {
    const res = await fetch("data/interpreters.json");
    interpreters = (await res.json()).interpreters;
    renderList();
  } catch (e) {
    document.getElementById("interpreter-list").textContent = "Cannot load interpreter data. Run the app through a local web server (see README).";
  }
  renderBookings();
});
