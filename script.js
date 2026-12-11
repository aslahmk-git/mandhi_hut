// ================= MOBILE NAVIGATION =================

const menuBtn = document.getElementById("menu-btn");

const navbar = document.getElementById("navbar");


// Open and close menu

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    // Change hamburger icon

    if (navbar.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fas fa-times"></i>';

    }

    else {

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    }

});


// Close menu when clicking navigation links

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});



// ================= RESERVATION FORM =================

const reservationForm = document.getElementById("reservation-form");

const formMessage = document.getElementById("form-message");

const dateInput = document.getElementById("date");


// Prevent selecting past dates

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

const currentDate = `${year}-${month}-${day}`;

dateInput.min = currentDate;


// Form submission

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Browser validates required fields and input types
    // before this event handler runs.


    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const date = document.getElementById("date").value;


    if (name === "" || phone === "" || date === "") {

        formMessage.style.color = "red";

        formMessage.innerText = "Please complete all required fields.";

        return;

    }


    // Check phone number

    if (!/^[0-9]{10}$/.test(phone)) {

        formMessage.style.color = "red";

        formMessage.innerText = "Please enter a valid 10-digit phone number.";

        return;

    }


    // Check selected date

    if (date < currentDate) {

        formMessage.style.color = "red";

        formMessage.innerText = "Please select a future date.";

        return;

    }


    // Demo success message

    formMessage.style.color = "green";

    formMessage.innerText =

        "Thank you, " + name +

        "! Your reservation request has been filled successfully. " +

        "Please call 9605100017 to confirm your table.";


    // Clear form

    reservationForm.reset();

    dateInput.min = currentDate;

});


// LIVE RESTAURANT STATUS

function updateRestaurantStatus() {

    const statusBox = document.getElementById("restaurantStatus");
    const statusText = statusBox.querySelector(".status-text");

    const now = new Date();

    const currentMinutes =
        now.getHours() * 60 + now.getMinutes();

    const openingTime = 12 * 60;  // 12:00 PM
    const closingTime = 23 * 60;  // 11:00 PM

    if (currentMinutes >= openingTime &&
        currentMinutes < closingTime) {

        statusBox.classList.add("open");
        statusBox.classList.remove("closed");

        statusText.textContent = " OPEN NOW · Closes at 11:00 PM";

    } else {

        statusBox.classList.add("closed");
        statusBox.classList.remove("open");

        statusText.textContent = " CLOSED NOW · Opens at 12:00 PM";
    }
}

updateRestaurantStatus();

setInterval(updateRestaurantStatus, 60000);