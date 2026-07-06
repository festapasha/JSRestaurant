export default function loadContact() {
  const content = document.querySelector("#content");

  content.innerHTML = "";

  // SECTION
  const section = document.createElement("section");
  section.classList.add("section");

  // TITLE
  const title = document.createElement("h2");
  title.classList.add("section-title");
  title.textContent = "Reservations";

  // TEXT
  const text = document.createElement("p");
  text.classList.add("contact-text");
  text.textContent =
    "Thank you for choosing Heritage 1979. We look forward to welcoming you.";

  // FORM
  const form = document.createElement("form");
  form.id = "reservationForm";
  form.classList.add("reservation-form");

  // helper to create inputs
  function createInput(type, placeholder, required = true, id = null) {
    const input = document.createElement("input");
    input.type = type;
    input.placeholder = placeholder;
    if (required) input.required = true;
    if (id) input.id = id;
    return input;
  }

  const firstName = createInput("text", "First Name");
  const lastName = createInput("text", "Last Name");
  const phone = createInput("tel", "Phone Number");
  const email = createInput("email", "Email");
  const people = createInput("number", "Number of People");

  const datePicker = createInput("date", "", true, "datePicker");

  const timeSlots = document.createElement("select");
  timeSlots.id = "timeSlots";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Reserve Table";

  // append inputs
  form.appendChild(firstName);
  form.appendChild(lastName);
  form.appendChild(phone);
  form.appendChild(email);
  form.appendChild(people);
  form.appendChild(datePicker);
  form.appendChild(timeSlots);
  form.appendChild(button);

  // add everything to page
  section.appendChild(title);
  section.appendChild(text);
  section.appendChild(form);

  content.appendChild(section);

  // -------------------------
  // JS LOGIC (your original script.js)
  // -------------------------

  datePicker.addEventListener("change", () => {
    timeSlots.innerHTML = "";

    for (let i = 9; i <= 16; i++) {
      const opt = document.createElement("option");
      opt.value = `${i}:00`;
      opt.textContent = `${i}:00`;
      timeSlots.appendChild(opt);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Your reservation has been received!");

    form.reset();
    timeSlots.innerHTML = "";
  });
}