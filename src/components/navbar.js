export default function createNavbar() {
  const header = document.createElement("header");

  const logo = document.createElement("h1");
  logo.classList.add("logo");
  logo.textContent = "Heritage 1979";

  const nav = document.createElement("nav");

  function link(name, page) {
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = name;

    a.addEventListener("click", (e) => {
      e.preventDefault();
      window.navigate(page);
    });

    return a;
  }

  nav.append(
    link("Home", "home"),
    link("Menu", "menu"),
    link("Contact", "contact")
  );

  header.append(logo, nav);

  return header;
}