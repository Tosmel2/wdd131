
const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
{
    templeName: "Alabang Philippines",
    location: "Filinvest City, Alabang",
    dedicated: "2020, June, 4",
    area: 35998,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/alabang-philippines-temple/alabang-philippines-temple-65306-main.jpg"
},
{
    templeName: "Accra Ghana",
    location: "Accra City, Ghana",
    dedicated: "2021, November, 16",
    area: 17500,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg"
},
{
    templeName: "Johannesburg South Africa",
    location: "Johannesburg, South Africa",
    dedicated: "1985, August, 24",
    area: 19184,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/johannesburg-south-africa-temple/johannesburg-south-africa-temple-22475-main.jpg"
},
{
    templeName: "Madrid Spain",
    location: "Madrid, Spain",
    dedicated: "1999, March, 19",
    area: 45800,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/_temp/056-Madrid-Spain-Temple.jpg"
},
{
    templeName: "Winnipeg Manitoba",
    location: "Winnipeg, Manitoba, Canada",
    dedicated: "2021, October, 21",
    area: 16100,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/winnipeg-manitoba-temple/winnipeg-manitoba-temple-22437-main.jpg"
},
  // Add more temple objects here...
];


const templeContainer = document.querySelector("#temple-container");
const pageTitle = document.querySelector("#page-title");


// --------------Fnc to Display Temple Cards----------------

function displayTemples(templeList) {

    // Clear existing temple cards
    templeContainer.innerHTML = "";

    // Loop through the temples array
    templeList.forEach((temple) => {

        // Create a temple card
        const card = document.createElement("figure");

        // Create temple name
        const name = document.createElement("h2");
        name.textContent = temple.templeName;

        // Create temple location
        const location = document.createElement("p");
        location.innerHTML = `<span>Location:</span> ${temple.location}`;

        // Create dedication date
        const dedicated = document.createElement("p");
        dedicated.innerHTML = `<span>Dedicated:</span> ${temple.dedicated}`;

        // Create temple area
        const area = document.createElement("p");
        area.innerHTML = `<span>Size:</span> ${temple.area.toLocaleString()} sq ft`;

        // Create temple image
        const image = document.createElement("img");
        image.setAttribute("src", temple.imageUrl);
        image.setAttribute("alt", temple.templeName);
        image.setAttribute("loading", "lazy");

        // Add elements to the card
        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(dedicated);
        card.appendChild(area);
        card.appendChild(image);

        // Add card to the temple container
        templeContainer.appendChild(card);

    });

}


// --------------------- Filter Temple Functionality ---------------------

function filterTemples(filter) {

    let filteredTemples = [];

    switch (filter) {

        case "old":
            filteredTemples = temples.filter((temple) => {
                const year = Number(temple.dedicated.split(",")[0]);
                return year < 1900;
            });
            pageTitle.textContent = "Old Temples";
            break;


        case "new":
            filteredTemples = temples.filter((temple) => {
                const year = Number(temple.dedicated.split(",")[0]);
                return year > 2000;
            });
            pageTitle.textContent = "New Temples";
            break;


        case "large":
            filteredTemples = temples.filter((temple) => {
                return temple.area > 90000;
            });
            pageTitle.textContent = "Large Temples";
            break;


        case "small":
            filteredTemples = temples.filter((temple) => {
                return temple.area < 10000;
            });
            pageTitle.textContent = "Small Temples";
            break;


        default:
            filteredTemples = temples;
            pageTitle.textContent = "Home";
            break;

    }

    // Display filtered temples
    displayTemples(filteredTemples);

}


// ---------------------- Navigation Event Listeners -----------------------------

const navigationLinks = document.querySelectorAll("#navigation a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        // Get selected filter
        const filter = link.dataset.filter;

        // Filter temples
        filterTemples(filter);

        // Close mobile navigation
        const navigation = document.querySelector("#navigation");
        const menuButton = document.querySelector("#menu-button");

        navigation.classList.remove("open");

        if (menuButton) {
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }

    });

});


// ----------------- Hamburger Menu ----------------------
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("open");
        const isOpen = navigation.classList.contains("open");
        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;

// Display all temples when the page loads
displayTemples(temples);
