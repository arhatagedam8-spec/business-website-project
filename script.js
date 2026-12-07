/* =========================================================
   BURGER 34 – script.js
   1. Menu data + building the menu cards
   2. Mobile navigation
   3. Active nav link while scrolling
   4. Scroll reveal
   5. Reserve / enquiry form (validation + WhatsApp)
   6. Hero burger: opens up as you scroll
   7. Footer year
   ========================================================= */

const PHONE_NUMBER = "917558510923"; // Burger 34, country code + number


/* ---------- 1. Menu ---------- */

// Each category is an object. "items" is an array of dishes.
// Cards with a "photo" for every item use the photo layout;
// "list" cards use the simple text layout.
const menuData = [
  {
    category: "BURGERS",
    type: "photo",
    items: [
      { name: "Classic Aloo Tikki Burger", desc: "Crispy potato tikki in a soft toasted bun with fresh veggies and sauces.", photo: "images/burger-aloo-tikki.webp" },
      { name: "Crispy Veg Mayonnaise Burger", desc: "Golden veg patty with creamy mayonnaise and crunchy cabbage.", photo: "images/burger-veg-mayo.webp" },
      { name: "Spicy Schezwan Burger", desc: "Veg patty tossed with fiery Schezwan sauce for a spicy kick.", photo: "images/burger-schezwan.webp" },
      { name: "Big Veggie Grilled Burger", desc: "A bigger grilled burger loaded with veggies and sauces.", photo: "images/burger-big-veggie.webp" },
      { name: "Big Spicy Paneer Grilled Burger", desc: "Grilled burger with a spicy paneer filling and cheese.", photo: "images/burger-paneer.webp" },
      { name: "Big Cheesy Delight Grilled Burger", desc: "Grill-marked bun packed with a cheesy filling.", photo: "images/burger-cheesy-delight.webp", tag: "New range" }
    ]
  },
  {
    category: "MOMOS",
    type: "photo",
    items: [
      { name: "Veg Momos", desc: "Crispy fried momos with a mixed vegetable filling, served with chutneys.", photo: "images/momos-veg.webp" },
      { name: "Paneer Fried Momos", desc: "Fried momos stuffed with paneer, served hot with dips.", photo: "images/momos-paneer.webp" },
      { name: "Manchurian Momos", desc: "Momos with an Indo-Chinese Manchurian twist.", photo: "images/momos-manchurian.webp" }
    ]
  },
  {
    category: "FRENCH FRIES",
    type: "photo",
    items: [
      { name: "French Fries", desc: "Crispy golden fries served with ketchup and mayo.", photo: "images/fries-classic.webp" },
      { name: "Peri Peri French Fries", desc: "Fries tossed in peri peri masala and topped with mayonnaise.", photo: "images/fries-peri-peri.webp" }
    ]
  },
  {
    category: "PIZZAS, SANDWICHES & SNACKS",
    type: "list",
    items: [
      { name: "Margherita Pizza", kind: "Pizza" },
      { name: "Veg Schezwan Sandwich", kind: "Sandwich" },
      { name: "Mix Veggies Pizza", kind: "Pizza" },
      { name: "Paneer Cheese Grilled Sandwich", kind: "Sandwich" },
      { name: "Tandoori Paneer Pizza", kind: "Pizza" },
      { name: "Cheese Corn Nuggets", kind: "Snack" },
      { name: "Potato Cheese Shots", kind: "Snack" }
    ]
  }
];

// Builds the HTML for one dish with a photo
function createPhotoItem(item) {
  let tagHtml = "";
  if (item.tag) {
    tagHtml = `<p class="item-tag">${item.tag}!</p>`;
  }

  return `
    <article class="menu-item">
      <img src="${item.photo}" alt="${item.name} at Burger 34" loading="lazy">
      <div>
        ${tagHtml}
        <h4 class="item-name">${item.name}</h4>
        <p class="item-desc">${item.desc}</p>
      </div>
    </article>`;
}

// Builds the HTML for one row of the text-only card
function createListItem(item) {
  return `
    <p class="list-row">
      <span class="name">${item.name}</span>
      <span class="dots"></span>
      <span class="type">${item.kind}</span>
    </p>`;
}

function buildMenu() {
  const menuCards = document.getElementById("menuCards");

  for (let i = 0; i < menuData.length; i++) {
    const section = menuData[i];
    let itemsHtml = "";

    for (let j = 0; j < section.items.length; j++) {
      if (section.type === "photo") {
        itemsHtml += createPhotoItem(section.items[j]);
      } else {
        itemsHtml += createListItem(section.items[j]);
      }
    }

    const card = document.createElement("div");

    if (section.type === "photo") {
      card.className = "menu-card reveal";
      card.innerHTML = `<h3 class="category-label">${section.category}</h3>${itemsHtml}`;
    } else {
      card.className = "menu-card list-card reveal";
      card.innerHTML = `<h3 class="category-label">${section.category}</h3><div class="list-columns">${itemsHtml}</div>`;
    }

    menuCards.appendChild(card);
  }
}

buildMenu();


/* ---------- 2. Mobile navigation ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after a link is chosen
allNavLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
  });
});


/* ---------- 3. Active nav link ---------- */
const sections = document.querySelectorAll("section[id], footer[id]");

function highlightNavLink() {
  let currentId = "home";

  sections.forEach(function (section) {
    const top = section.getBoundingClientRect().top;
    if (top <= 150) {
      currentId = section.id;
    }
  });

  // At the very bottom of the page the footer (Contact) is the active one
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    currentId = "contact";
  }

  allNavLinks.forEach(function (link) {
    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}


/* ---------- 4. Scroll reveal ---------- */
function revealOnScroll() {
  const hiddenElements = document.querySelectorAll(".reveal:not(.visible)");

  hiddenElements.forEach(function (element) {
    if (element.getBoundingClientRect().top < window.innerHeight - 80) {
      element.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", function () {
  highlightNavLink();
  revealOnScroll();
});

highlightNavLink();
revealOnScroll();


/* ---------- 5. Reserve / enquiry form ---------- */
const form = document.getElementById("reserveForm");
const formStatus = document.getElementById("formStatus");

// Shows or clears an error message under one input
function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorText = document.getElementById(inputId + "Error");

  errorText.textContent = message;

  if (message === "") {
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
  }
}

// Returns today's date as "YYYY-MM-DD" (the format used by date inputs)
function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

document.getElementById("date").min = getToday();

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const people = Number(document.getElementById("people").value);
  const phone = document.getElementById("phone").value.replace(/\s/g, "");
  let isValid = true;

  if (name.length < 2) {
    setError("name", "Please enter your name.");
    isValid = false;
  } else {
    setError("name", "");
  }

  if (date === "") {
    setError("date", "Please choose a date.");
    isValid = false;
  } else if (date < getToday()) {
    setError("date", "Please choose today or a future date.");
    isValid = false;
  } else {
    setError("date", "");
  }

  // Burger 34 is open from 12:00 to 22:00
  if (time === "") {
    setError("time", "Please choose a time.");
    isValid = false;
  } else if (time < "12:00" || time > "21:30") {
    setError("time", "We are open 12:00 PM to 10:00 PM. Please pick a time up to 9:30 PM.");
    isValid = false;
  } else {
    setError("time", "");
  }

  if (!Number.isInteger(people) || people < 1 || people > 30) {
    setError("people", "Please enter between 1 and 30 people.");
    isValid = false;
  } else {
    setError("people", "");
  }

  // Indian mobile number: 10 digits starting with 6-9 (optional +91)
  const phonePattern = /^(\+91)?[6-9]\d{9}$/;
  if (!phonePattern.test(phone)) {
    setError("phone", "Please enter a valid 10-digit mobile number.");
    isValid = false;
  } else {
    setError("phone", "");
  }

  return isValid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    formStatus.textContent = "Please fix the highlighted fields.";
    return;
  }

  const message =
    "Hello Burger 34! I would like to make a request.\n" +
    "Name: " + document.getElementById("name").value.trim() + "\n" +
    "Date: " + document.getElementById("date").value + "\n" +
    "Time: " + document.getElementById("time").value + "\n" +
    "People: " + document.getElementById("people").value + "\n" +
    "Phone: " + document.getElementById("phone").value.trim() + "\n" +
    "Message: " + (document.getElementById("message").value.trim() || "-");

  const whatsappUrl = "https://wa.me/" + PHONE_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank");

  // Honest status: nothing is booked until the restaurant replies
  formStatus.textContent = "WhatsApp has opened with your request. Press send there. Your request is confirmed only once Burger 34 replies.";
});


/* ---------- 6. Hero burger: opens up as you scroll ---------- */
const hero = document.getElementById("home");
const heroBurger = document.getElementById("heroBurger");
const heroBottom = document.getElementById("heroBottom");
const scrollHint = document.getElementById("scrollHint");
const burgerShadow = document.getElementById("burgerShadow");
const heroTitle = document.querySelector(".hero-title");
const layers = document.querySelectorAll(".hero-burger .layer");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth start and finish instead of a straight line
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function updateBurger() {
  // How far we have scrolled through the hero: 0 at the top, 1 at the end
  const scrollRange = hero.offsetHeight - window.innerHeight;
  let progress = window.scrollY / scrollRange;

  if (progress < 0) progress = 0;
  if (progress > 1) progress = 1;

  // Use the first 75% of the scroll to open the burger, then hold it open
  const open = easeInOut(Math.min(progress / 0.75, 1));

  for (let i = 0; i < layers.length; i++) {
    const move = Number(layers[i].dataset.move); // % of the layer height
    const turn = Number(layers[i].dataset.turn); // small tilt in degrees
    layers[i].style.transform = "translateY(" + (move * open) + "%) rotate(" + (turn * open) + "deg)";
  }

  // Shadow drops with the bottom bun and fades
  burgerShadow.style.transform = "translateY(" + (open * 160) + "%)";
  burgerShadow.style.opacity = 1 - open * 0.6;

  // Buttons and hint fade away while the burger opens
  heroBottom.style.opacity = 1 - open * 1.6;
  heroBottom.style.pointerEvents = open > 0.5 ? "none" : "auto";
  scrollHint.style.opacity = 0.85 - open * 3;

  // Title shrinks back slightly for depth
  heroTitle.style.transform = "scale(" + (1 - open * 0.08) + ")";

  // Float gently only while nothing has opened yet
  if (open === 0) {
    heroBurger.classList.add("idle");
  } else {
    heroBurger.classList.remove("idle");
  }
}

if (reduceMotion) {
  heroBurger.classList.remove("idle");
  scrollHint.style.display = "none";
} else {
  window.addEventListener("scroll", updateBurger);
  window.addEventListener("resize", updateBurger);
  updateBurger();
}


/* ---------- 7. Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
