"use strict";
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav-links");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
  const key = "serbisyoReview.studyDays.v1";
  const form = document.querySelector("#goal-form");
  const select = document.querySelector("#goal-days");
  const status = document.querySelector("#goal-status");
  function showSaved(value) {
    select.value = value;
    status.textContent = `Saved: ${value} ${value === "1" ? "day" : "days"} per week on this device.`;
  }
  try {
    const saved = localStorage.getItem(key);
    if (/^[1-7]$/.test(saved || "")) showSaved(saved);
  } catch (_) { status.textContent = "Browser storage is unavailable. You can still explore the homepage."; }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = select.value;
    if (!/^[1-7]$/.test(value)) return;
    try { localStorage.setItem(key, value); showSaved(value); }
    catch (_) { status.textContent = "Could not save. Check your browser privacy settings."; }
  });
  document.querySelector("#clear-goal").addEventListener("click", () => {
    try { localStorage.removeItem(key); } catch (_) {}
    select.value = "3";
    status.textContent = "No goal saved yet.";
  });
})();
