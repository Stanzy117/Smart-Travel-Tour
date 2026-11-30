
/* SMART TRAVEL & TOUR GUIDE
   UPDATED HOME PAGE JAVASCRIPT */


/* ==============================
   MOBILE NAVIGATION
============================== */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

function closeMenu() {
    if (!navbar || !menuToggle) return;

    navbar.classList.remove("active");

    const menuIcon = menuToggle.querySelector("i");

    if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }

    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        const menuIcon = menuToggle.querySelector("i");

        if (menuIcon) {
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        }

    });

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

}


/* ==============================
   SEARCH FORM
============================== */

const destinationSearchForm =
    document.getElementById("destinationSearchForm");

const destinationSearch =
    document.getElementById("destinationSearch");

const travelDate =
    document.getElementById("travelDate");

const travelers =
    document.getElementById("travelers");

const searchModal =
    document.getElementById("searchModal");

const closeSearchModal =
    document.getElementById("closeSearchModal");

const searchResultMessage =
    document.getElementById("searchResultMessage");


// OPEN SEARCH MODAL

function openSearchModal() {

    if (!searchModal) return;

    searchModal.classList.add("show");
    searchModal.setAttribute("aria-hidden", "false");

}


// CLOSE SEARCH MODAL

function closeSearchModalWindow() {

    if (!searchModal) return;

    searchModal.classList.remove("show");
    searchModal.setAttribute("aria-hidden", "true");

}


// SEARCH FORM SUBMISSION

if (destinationSearchForm) {

    destinationSearchForm.addEventListener("submit", event => {

        event.preventDefault();

        const destination = destinationSearch
            ? destinationSearch.value.trim()
            : "";

        const date = travelDate
            ? travelDate.value
            : "";

        const travelerCount = travelers
            ? Number(travelers.value)
            : 0;


        // VALIDATE DESTINATION

        if (!destination) {

            if (destinationSearch) {
                destinationSearch.style.borderBottom =
                    "2px solid red";

                destinationSearch.focus();
            }

            alert("Please enter your preferred destination.");

            return;
        }


        // VALIDATE TRAVELERS

        if (
            !Number.isInteger(travelerCount) ||
            travelerCount < 1 ||
            travelerCount > 20
        ) {

            alert("Please enter between 1 and 20 travelers.");

            return;
        }


        // FORMAT TRAVEL DATE

        let formattedDate = "Not selected";

        if (date) {

            const selectedDate = new Date(date + "T00:00:00");

            formattedDate = selectedDate.toLocaleDateString(
                "en-GB",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );

        }


        // DISPLAY SEARCH RESULT

        if (searchResultMessage) {

            searchResultMessage.textContent =
                `Your search for ${destination} has been received. ` +
                `Travel date: ${formattedDate}. ` +
                `Travelers: ${travelerCount}.`;

        }

        openSearchModal();

    });

}


// CLEAR DESTINATION ERROR WHILE TYPING

if (destinationSearch) {

    destinationSearch.addEventListener("input", () => {

        destinationSearch.style.borderBottom = "";

    });

}


// CLOSE MODAL BUTTON

if (closeSearchModal) {

    closeSearchModal.addEventListener(
        "click",
        closeSearchModalWindow
    );

}


// CLOSE MODAL WHEN BACKGROUND IS CLICKED

if (searchModal) {

    searchModal.addEventListener("click", event => {

        if (event.target === searchModal) {
            closeSearchModalWindow();
        }

    });

}


/* ==============================
   PRICE CALCULATOR
============================== */

const calculatorForm =
    document.getElementById("calculatorForm");

const calcDestination =
    document.getElementById("calcDestination");

const calcPackage =
    document.getElementById("calcPackage");

const calcTravelers =
    document.getElementById("calcTravelers");

const totalCost =
    document.getElementById("totalCost");


// CURRENCY FORMATTER

const currencyFormatter = new Intl.NumberFormat(
    "en-NG",
    {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }
);


// CALCULATE TOTAL PRICE

if (calculatorForm) {

    calculatorForm.addEventListener("submit", event => {

        event.preventDefault();

        const destinationPrice = Number(
            calcDestination?.value
        );

        const packageMultiplier = Number(
            calcPackage?.value
        );

        const numberOfTravelers = Number(
            calcTravelers?.value
        );


        // VALIDATE CALCULATOR INPUTS

        if (
            !Number.isFinite(destinationPrice) ||
            destinationPrice <= 0 ||

            !Number.isFinite(packageMultiplier) ||
            packageMultiplier <= 0 ||

            !Number.isInteger(numberOfTravelers) ||
            numberOfTravelers < 1 ||
            numberOfTravelers > 20
        ) {

            alert(
                "Please select a destination, package and number of travelers."
            );

            return;
        }


        // CALCULATE TOTAL COST

        const total =
            destinationPrice *
            packageMultiplier *
            numberOfTravelers;


        // DISPLAY RESULT

        if (totalCost) {

            totalCost.textContent =
                currencyFormatter.format(total);

        }

    });

}


/* ==============================
   IMAGE SLIDER
============================== */

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const previousSlide =
    document.getElementById("prevSlide");

const nextSlide =
    document.getElementById("nextSlide");

const travelSlider =
    document.getElementById("travelSlider");


let currentSlide = 0;

let slideInterval;


// DISPLAY SELECTED SLIDE

function showSlide(index) {

    if (slides.length === 0) return;

    // RESET SLIDES

    slides.forEach(slide => {

        slide.classList.remove("active");

    });


    // RESET DOTS

    dots.forEach(dot => {

        dot.classList.remove("active");
        dot.removeAttribute("aria-current");

    });


    // UPDATE CURRENT SLIDE

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");


    // UPDATE ACTIVE DOT

    if (dots[currentSlide]) {

        dots[currentSlide].classList.add("active");

        dots[currentSlide].setAttribute(
            "aria-current",
            "true"
        );

    }

}


// NEXT SLIDE

function nextSlideFunction() {

    showSlide(currentSlide + 1);

}


// PREVIOUS SLIDE

function previousSlideFunction() {

    showSlide(currentSlide - 1);

}


// START AUTOMATIC SLIDER

function startSlider() {

    if (slides.length <= 1) return;

    stopSlider();

    slideInterval = setInterval(() => {

        nextSlideFunction();

    }, 5000);

}


// STOP AUTOMATIC SLIDER

function stopSlider() {

    clearInterval(slideInterval);

}


// NEXT BUTTON

if (nextSlide) {

    nextSlide.addEventListener("click", () => {

        nextSlideFunction();

        startSlider();

    });

}


// PREVIOUS BUTTON

if (previousSlide) {

    previousSlide.addEventListener("click", () => {

        previousSlideFunction();

        startSlider();

    });

}


// DOT BUTTONS

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        startSlider();

    });

});


// PAUSE SLIDER WHEN MOUSE ENTERS

if (travelSlider) {

    travelSlider.addEventListener("mouseenter", stopSlider);

    travelSlider.addEventListener("mouseleave", startSlider);

}


// INITIALIZE SLIDER

if (slides.length > 0) {

    showSlide(0);

    startSlider();

}


/* ==============================
   MINIMUM TRAVEL DATE
============================== */

if (travelDate) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    const minimumDate = `${year}-${month}-${day}`;

    travelDate.min = minimumDate;

}


/* ==============================
   FOOTER CURRENT YEAR
============================== */

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ==============================
   KEYBOARD ACCESSIBILITY
============================== */

document.addEventListener("keydown", event => {

    // CLOSE SEARCH MODAL WITH ESCAPE

    if (event.key === "Escape") {

        closeSearchModalWindow();

        closeMenu();

    }

});
