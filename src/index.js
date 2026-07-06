import "./styles.css";

import createNavbar from "./components/navbar.js";
import createFooter from "./components/footer.js";

import loadHome from "./pages/home.js";

const content = document.querySelector("#content");

// create layout ONCE
document.body.prepend(createNavbar());
document.body.appendChild(createFooter());

// navigation controller
function navigate(page) {
  if (page === "home") loadHome();
  if (page === "menu") import("./pages/menu.js").then(m => m.default());
  if (page === "contact") import("./pages/contact.js").then(m => m.default());
}

// expose globally so navbar can use it
window.navigate = navigate;

// initial page
loadHome();