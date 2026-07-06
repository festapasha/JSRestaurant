export default function createFooter() {
  const footer = document.createElement("footer");

  const text = document.createElement("p");
  text.textContent = "© 2026 Heritage 1979";

  footer.appendChild(text);

  return footer;
}