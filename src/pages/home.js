import self from "../assets/self.jpg";
import parents from "../assets/parents.jpg";
import grandparents from "../assets/grandparents.jpg";
import founders from "../assets/great-grandparents.jpg";

export default function loadHome() {
  const content = document.querySelector("#content");

  // clear page
  content.innerHTML = "";

  // HERO
  const hero = document.createElement("section");
  hero.classList.add("hero");

  // SECTION WRAPPER
  const section = document.createElement("section");
  section.classList.add("section");

  const title = document.createElement("h2");
  title.classList.add("section-title");
  title.textContent = "Our Family Legacy";

  section.appendChild(title);

  // OWNER DATA (we structure it like real apps do)
 const owners = [
  {
    name: "Me — Current Owner",
    text: "I modernized Heritage 1979 while keeping its soul intact...",
    img: self
  },
  {
    name: "My Parents",
    text: "They expanded the restaurant’s reputation...",
    img: parents
  },
  {
    name: "Grandparents",
    text: "They strengthened the restaurant’s identity in Rome...",
    img: grandparents
  },
  {
    name: "Great Grandparents (Founders - 1979)",
    text: "In 1979 in Rome, they opened a small family restaurant...",
    img: founders
  }
];

  owners.forEach(owner => {
    const div = document.createElement("div");
    div.classList.add("owner");

    const img = document.createElement("img");
    img.src = owner.img;

    const h3 = document.createElement("h3");
    h3.textContent = owner.name;

    const p = document.createElement("p");
    p.textContent = owner.text;

    div.appendChild(img);
    div.appendChild(h3);
    div.appendChild(p);

    section.appendChild(div);
  });

  // FOOTER placeholder handled elsewhere

  content.appendChild(hero);
  content.appendChild(section);
}