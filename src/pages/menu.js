import margherita from "../assets/margherita-pizza.jpg";
import house from "../assets/house.webp";
import blonde from "../assets/blonde.jpg";
import chef from "../assets/chefsp.jpg";

import pesto from "../assets/pesto.jpg";
import cacio from "../assets/cacio.jpg";
import tomato from "../assets/tomatoe.jpg";
import lasagna from "../assets/lasagna.jpg";

import negroni from "../assets/negroni.jpg";
import aperol from "../assets/aperol.jpg";
import mojito from "../assets/mojito.jpg";

export default function loadMenu() {
  const content = document.querySelector("#content");

  // clear page
  content.innerHTML = "";

  const section = document.createElement("section");
  section.classList.add("section");

  // MENU DATA (this replaces all your HTML repetition)
  const menu = [
    {
      category: "Pizza",
      items: [
        {
          name: "Margherita",
          desc: "Tomato sauce, mozzarella, basil, olive oil.",
          img: margherita
        },
        {
          name: "House Pizza",
          desc: "Chef’s special recipe with seasonal ingredients and signature sauce.",
          img: house
        },
        {
          name: "Blonde Pizza",
          desc: "Cream base, mozzarella, parmesan, mushrooms.",
          img: blonde
        },
        {
          name: "Chef’s Pizza",
          desc: "Tomato sauce, mozzarella, arugula, baked egg on top.",
          img: chef
        }
      ]
    },

    {
      category: "Pasta",
      items: [
        {
          name: "Pesto Pasta",
          desc: "Basil pesto, garlic, parmesan, olive oil.",
          img: pesto
        },
        {
          name: "Cacio e Pepe",
          desc: "Pecorino Romano, black pepper, pasta water emulsion.",
          img: cacio
        },
        {
          name: "Tomato Pasta",
          desc: "Slow cooked tomato sauce with basil and olive oil.",
          img: tomato
        },
        {
          name: "Lasagna",
          desc: "Layers of pasta, beef ragu, béchamel, melted cheese.",
          img: lasagna
        }
      ]
    },

    {
      category: "Drinks",
      items: [
        {
          name: "Negroni",
          desc: "Gin, Campari, sweet vermouth, orange peel.",
          img: negroni
        },
        {
          name: "Aperol Spritz",
          desc: "Aperol, prosecco, soda water, orange slice.",
          img: aperol
        },
        {
          name: "Mojito Italiano",
          desc: "Mint, lime, rum, soda water.",
          img: mojito
        }
      ]
    }
  ];

  // BUILD PAGE
  menu.forEach(sectionData => {
    const title = document.createElement("h2");
    title.classList.add("section-title");
    title.textContent = sectionData.category;

    section.appendChild(title);

    sectionData.items.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("menu-item");

      const img = document.createElement("img");
      img.src = item.img;

      const h3 = document.createElement("h3");
      h3.textContent = item.name;

      const p = document.createElement("p");
      p.textContent = item.desc;

      card.appendChild(img);
      card.appendChild(h3);
      card.appendChild(p);

      section.appendChild(card);
    });
  });

  content.appendChild(section);
}