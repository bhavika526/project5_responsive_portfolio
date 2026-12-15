// STEP 3: navigation toggle for mobile

// Tells the CSS that JavaScript works (so the mobile menu can be hidden)
document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const navList = document.getElementById("nav-list");
const mobileScreen = window.matchMedia("(max-width: 600px)");

// Open or close the menu and keep aria-expanded in sync
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".toggle-text").textContent = open ? "Close" : "Menu";
  navList.classList.toggle("open", open);
}

// Click the button to open or close the menu
toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after choosing a link
navList.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Escape closes the menu and puts the focus back on the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

// Clicking anywhere outside the header closes the menu
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header")) setMenu(false);
});

// Reset the menu when the screen becomes wider than a phone
mobileScreen.addEventListener("change", (event) => {
  if (!event.matches) setMenu(false);
});