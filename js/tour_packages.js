// SMART TRAVEL & TOUR GUIDE
// TOUR PACKAGES JAVASCRIPT


document.addEventListener("DOMContentLoaded", () => {


// MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const navbar =
    document.getElementById("navbar");


if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon =
            menuToggle.querySelector("i");

        if (navbar.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });


    navbar.querySelectorAll("a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("active");

                const icon =
                    menuToggle.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

}


// PACKAGE SEARCH & FILTER

const searchInput =
    document.getElementById("packageSearch");

const clearSearch =
    document.getElementById("clearSearch");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const packageCards =
    document.querySelectorAll(".package-card");

const packageCount =
    document.getElementById("packageCount");

const packageStatus =
    document.getElementById("packageStatus");

const noResults =
    document.getElementById("noResults");

const resetFilters =
    document.getElementById("resetFilters");


let currentFilter = "all";


function filterPackages() {

    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();

    let visibleCount = 0;


    packageCards.forEach(card => {

        const category =
            card.dataset.category;

        const name =
            card.dataset.name;


        const categoryMatch =
            currentFilter === "all" ||
            category.includes(currentFilter);


        const searchMatch =
            name.includes(searchValue);


        if (
            categoryMatch &&
            searchMatch
        ) {

            card.classList.remove("hide");

            visibleCount++;

        } else {

            card.classList.add("hide");

        }

    });


    packageCount.textContent =
        visibleCount;


    if (visibleCount === 0) {

        noResults.classList.add("show");

        packageStatus.textContent =
            "No packages match your search";

    } else {

        noResults.classList.remove("show");

        if (searchValue) {

            packageStatus.textContent =
                `Results for "${searchInput.value.trim()}"`;

        } else if (currentFilter !== "all") {

            packageStatus.textContent =
                `${currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)} packages`;

        } else {

            packageStatus.textContent =
                "Find your perfect holiday";

        }

    }


    if (searchValue) {

        clearSearch.classList.add("show");

    } else {

        clearSearch.classList.remove("show");

    }

}


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        filterPackages();

    });

});


if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterPackages
    );

}


if (clearSearch) {

    clearSearch.addEventListener(
        "click",
        () => {

            searchInput.value = "";

            searchInput.focus();

            filterPackages();

        }
    );

}


if (resetFilters) {

    resetFilters.addEventListener(
        "click",
        () => {

            searchInput.value = "";

            currentFilter = "all";


            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            const allButton =
                document.querySelector(
                    '[data-filter="all"]'
                );

            if (allButton) {

                allButton.classList.add("active");

            }


            filterPackages();

        }
    );

}


// FAVORITE BUTTONS

const favoriteButtons =
    document.querySelectorAll(".favorite-btn");


favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon =
            button.querySelector("i");


        if (button.classList.contains("active")) {

            icon.classList.remove(
                "fa-regular"
            );

            icon.classList.add(
                "fa-solid"
            );

        } else {

            icon.classList.remove(
                "fa-solid"
            );

            icon.classList.add(
                "fa-regular"
            );

        }

    });

});


// PACKAGE DATA

const packageData = {

    "Zanzibar Beach Paradise": {

        description:
            "Enjoy five unforgettable days in Zanzibar with beautiful beaches, island excursions, cultural experiences and relaxing resort accommodation.",

        duration:
            "5 Days",

        location:
            "Zanzibar, Tanzania",

        price:
            "₦300,000"

    },


    "Cape Town Adventure": {

        description:
            "Explore Cape Town's incredible landscapes, Table Mountain, scenic coastlines, vineyards and exciting outdoor attractions.",

        duration:
            "6 Days",

        location:
            "Cape Town, South Africa",

        price:
            "₦450,000"

    },


    "Dubai Luxury Escape": {

        description:
            "Experience Dubai with luxury accommodation, desert adventures, world-class shopping and unforgettable city attractions.",

        duration:
            "5 Days",

        location:
            "Dubai, UAE",

        price:
            "₦550,000"

    },


    "Paris Romantic Getaway": {

        description:
            "Enjoy an unforgettable Paris experience filled with iconic landmarks, art, culture, fine dining and romantic moments.",

        duration:
            "7 Days",

        location:
            "Paris, France",

        price:
            "₦750,000"

    },


    "Tokyo Discovery Adventure": {

        description:
            "Discover Tokyo's fascinating combination of modern technology, ancient traditions, amazing food, shopping and cultural attractions.",

        duration:
            "8 Days",

        location:
            "Tokyo, Japan",

        price:
            "₦950,000"

    },


    "Bali Tropical Escape": {

        description:
            "Relax in Bali with tropical beaches, ancient temples, beautiful landscapes, cultural experiences and peaceful island adventures.",

        duration:
            "6 Days",

        location:
            "Bali, Indonesia",

        price:
            "₦700,000"

    }

};


// PACKAGE DETAILS MODAL

const detailsButtons =
    document.querySelectorAll(".details-btn");

const packageModal =
    document.getElementById("packageModal");

const modalPackageName =
    document.getElementById("modalPackageName");

const modalPackageDescription =
    document.getElementById(
        "modalPackageDescription"
    );

const modalDuration =
    document.getElementById("modalDuration");

const modalLocation =
    document.getElementById("modalLocation");

const modalPrice =
    document.getElementById("modalPrice");

const modalBookBtn =
    document.getElementById("modalBookBtn");


detailsButtons.forEach(button => {

    button.addEventListener("click", () => {

        const packageName =
            button.dataset.package;

        const data =
            packageData[packageName];


        if (!data) {
            return;
        }


        modalPackageName.textContent =
            packageName;

        modalPackageDescription.textContent =
            data.description;

        modalDuration.textContent =
            data.duration;

        modalLocation.textContent =
            data.location;

        modalPrice.textContent =
            data.price;


        if (modalBookBtn) {

            modalBookBtn.href =
                `booking_form.html?package=${encodeURIComponent(packageName)}`;

        }


        packageModal.classList.add("show");

        document.body.style.overflow =
            "hidden";

    });

});


// CLOSE MODAL

const closeModal =
    document.getElementById("closeModal");

const cancelModal =
    document.getElementById("cancelModal");


function closePackageModal() {

    packageModal.classList.remove("show");

    document.body.style.overflow = "";

}


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closePackageModal
    );

}


if (cancelModal) {

    cancelModal.addEventListener(
        "click",
        closePackageModal
    );

}


if (packageModal) {

    packageModal.addEventListener(
        "click",
        event => {

            if (
                event.target === packageModal
            ) {

                closePackageModal();

            }

        }
    );

}


// PRICE CALCULATOR

const calculatorPackage =
    document.getElementById(
        "calculatorPackage"
    );

const travelers =
    document.getElementById("travelers");

const nights =
    document.getElementById("nights");

const basePrice =
    document.getElementById("basePrice");

const travelerDisplay =
    document.getElementById(
        "travelerDisplay"
    );

const nightDisplay =
    document.getElementById("nightDisplay");

const totalPrice =
    document.getElementById("totalPrice");


//  Extra-night rate is calculated
//  as 10% of the selected package
//  price per traveler.

function calculateTotal() {

    const packagePrice =
        Number(calculatorPackage.value);

    let travelerCount =
        Number(travelers.value);

    let extraNights =
        Number(nights.value);


    if (travelerCount < 1) {

        travelerCount = 1;

        travelers.value = 1;

    }


    if (travelerCount > 20) {

        travelerCount = 20;

        travelers.value = 20;

    }


    if (extraNights < 0) {

        extraNights = 0;

        nights.value = 0;

    }


    if (extraNights > 20) {

        extraNights = 20;

        nights.value = 20;

    }


    const extraNightCost =
        packagePrice * 0.10;


    const total =
        (
            packagePrice +
            (extraNightCost * extraNights)
        ) * travelerCount;


    basePrice.textContent =
        formatCurrency(packagePrice);

    travelerDisplay.textContent =
        travelerCount;

    nightDisplay.textContent =
        extraNights;

    totalPrice.textContent =
        formatCurrency(total);

}


function formatCurrency(amount) {

    return new Intl.NumberFormat(
        "en-NG",
        {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0
        }
    ).format(amount);

}


if (calculatorPackage) {

    calculatorPackage.addEventListener(
        "change",
        calculateTotal
    );

}


if (travelers) {

    travelers.addEventListener(
        "input",
        calculateTotal
    );

}


if (nights) {

    nights.addEventListener(
        "input",
        calculateTotal
    );

}


// TRAVELER +/- CONTROLS

const increaseTravelers =
    document.getElementById(
        "increaseTravelers"
    );

const decreaseTravelers =
    document.getElementById(
        "decreaseTravelers"
    );


if (increaseTravelers) {

    increaseTravelers.addEventListener(
        "click",
        () => {

            let value =
                Number(travelers.value);

            if (value < 20) {

                travelers.value =
                    value + 1;

                calculateTotal();

            }

        }
    );

}


if (decreaseTravelers) {

    decreaseTravelers.addEventListener(
        "click",
        () => {

            let value =
                Number(travelers.value);

            if (value > 1) {

                travelers.value =
                    value - 1;

                calculateTotal();

            }

        }
    );

}


// NIGHTS +/- CONTROLS

const increaseNights =
    document.getElementById(
        "increaseNights"
    );

const decreaseNights =
    document.getElementById(
        "decreaseNights"
    );


if (increaseNights) {

    increaseNights.addEventListener(
        "click",
        () => {

            let value =
                Number(nights.value);

            if (value < 20) {

                nights.value =
                    value + 1;

                calculateTotal();

            }

        }
    );

}


if (decreaseNights) {

    decreaseNights.addEventListener(
        "click",
        () => {

            let value =
                Number(nights.value);

            if (value > 0) {

                nights.value =
                    value - 1;

                calculateTotal();

            }

        }
    );

}


// CALCULATOR BOOKING LINK

const calculatorBookBtn =
    document.getElementById(
        "calculatorBookBtn"
    );


if (calculatorBookBtn) {

    calculatorBookBtn.addEventListener(
        "click",
        () => {

            const selectedOption =
                calculatorPackage.options[
                    calculatorPackage.selectedIndex
                ];

            const packageName =
                selectedOption.textContent
                    .split("—")[0]
                    .trim();


            calculatorBookBtn.href =
                `booking_form.html?package=${encodeURIComponent(packageName)}`;

        }
    );

}


// ESCAPE KEY

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            if (
                packageModal &&
                packageModal.classList.contains(
                    "show"
                )
            ) {

                closePackageModal();

            }


            if (navbar) {

                navbar.classList.remove(
                    "active"
                );

                const icon =
                    menuToggle.querySelector("i");

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }

    }
);


// CURRENT YEAR

const currentYear =
    document.getElementById(
        "currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// INITIALIZE

filterPackages();

calculateTotal();

});
