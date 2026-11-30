
// SMART TRAVEL & TOUR GUIDE
// DESTINATION GALLERY JAVASCRIPT

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    function closeMenu() {

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuToggle) {

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }
    }

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            navbar.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                if (navbar.classList.contains("active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });

        // Close navigation after clicking a link

        navbar.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

    }


    // =====================================
    // 2. DESTINATION ELEMENTS
    // =====================================

    const searchInput = document.getElementById("destinationSearch");
    const clearSearch = document.getElementById("clearSearch");

    const filterButtons = document.querySelectorAll(".filter-btn");
    const destinationCards = document.querySelectorAll(".destination-card");

    const resultCount = document.getElementById("resultCount");
    const searchStatus = document.getElementById("searchStatus");

    const noResults = document.getElementById("noResults");
    const resetFilters = document.getElementById("resetFilters");

    let currentFilter = "all";


    // =====================================
    // 3. FILTER DESTINATIONS
    // =====================================

    function filterDestinations() {

        const searchValue = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        destinationCards.forEach(card => {

            const category = card.dataset.category || "";
            const destinationName = card.dataset.name || "";

            const matchesCategory =
                currentFilter === "all" ||
                category === currentFilter;

            const matchesSearch =
                destinationName.toLowerCase().includes(searchValue);

            if (matchesCategory && matchesSearch) {

                card.classList.remove("hide");
                visibleCount++;

            } else {

                card.classList.add("hide");

            }

        });

        // Update the number of visible destinations

        if (resultCount) {
            resultCount.textContent = visibleCount;
        }

        updateSearchStatus(visibleCount, searchValue);

        // Display message when there are no results

        if (noResults) {

            if (visibleCount === 0) {
                noResults.classList.add("show");
            } else {
                noResults.classList.remove("show");
            }

        }

        // Show or hide the clear search button

        if (clearSearch) {

            if (searchValue.length > 0) {
                clearSearch.classList.add("show");
            } else {
                clearSearch.classList.remove("show");
            }

        }

    }


    // =====================================
    // 4. UPDATE SEARCH STATUS
    // =====================================

    function updateSearchStatus(visibleCount, searchValue) {

        if (!searchStatus) {
            return;
        }

        if (visibleCount === 0) {

            searchStatus.textContent =
                "No destinations match your search";

            return;
        }

        if (searchValue) {

            searchStatus.textContent =
                `Results for "${searchInput.value.trim()}"`;

            return;
        }

        if (currentFilter !== "all") {

            const formattedFilter = currentFilter
                .replace("-", " ")
                .replace(/\b\w/g, letter => letter.toUpperCase());

            searchStatus.textContent =
                `${formattedFilter} destinations`;

            return;
        }

        searchStatus.textContent =
            "Explore our recommended travel locations";

    }


    // =====================================
    // 5. FILTER BUTTON EVENTS
    // =====================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(filterButton => {
                filterButton.classList.remove("active");
            });

            button.classList.add("active");

            currentFilter = button.dataset.filter || "all";

            filterDestinations();

        });

    });


    // =====================================
    // 6. LIVE DESTINATION SEARCH
    // =====================================

    if (searchInput) {

        searchInput.addEventListener("input", filterDestinations);

    }


    // =====================================
    // 7. CLEAR SEARCH
    // =====================================

    if (clearSearch && searchInput) {

        clearSearch.addEventListener("click", () => {

            searchInput.value = "";

            filterDestinations();

            searchInput.focus();

        });

    }


    // =====================================
    // 8. RESET FILTERS
    // =====================================

    if (resetFilters) {

        resetFilters.addEventListener("click", () => {

            if (searchInput) {
                searchInput.value = "";
            }

            currentFilter = "all";

            filterButtons.forEach(button => {
                button.classList.remove("active");
            });

            const allButton = document.querySelector(
                '[data-filter="all"]'
            );

            if (allButton) {
                allButton.classList.add("active");
            }

            filterDestinations();

        });

    }


    // =====================================
    // 9. FAVORITE BUTTONS
    // =====================================

    const favoriteButtons = document.querySelectorAll(".favorite-btn");

    let savedFavorites = [];

    // Load saved favorites from the browser

    try {

        savedFavorites = JSON.parse(
            localStorage.getItem("travelFavorites") || "[]"
        );

        if (!Array.isArray(savedFavorites)) {
            savedFavorites = [];
        }

    } catch (error) {

        savedFavorites = [];

    }


    favoriteButtons.forEach(button => {

        const card = button.closest(".destination-card");
        const destinationName = card
            ? card.querySelector("h3").textContent.trim()
            : "";

        const icon = button.querySelector("i");

        // Restore previously saved favorites

        if (savedFavorites.includes(destinationName)) {

            button.classList.add("active");

            if (icon) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
            }

        }

        button.addEventListener("click", () => {

            if (!destinationName) {
                return;
            }

            button.classList.toggle("active");

            const isFavorite = button.classList.contains("active");

            if (icon) {

                if (isFavorite) {
                    icon.classList.remove("fa-regular");
                    icon.classList.add("fa-solid");
                } else {
                    icon.classList.remove("fa-solid");
                    icon.classList.add("fa-regular");
                }

            }

            if (isFavorite) {

                if (!savedFavorites.includes(destinationName)) {
                    savedFavorites.push(destinationName);
                }

            } else {

                savedFavorites = savedFavorites.filter(
                    name => name !== destinationName
                );

            }

            // Save favorites in browser storage

            try {
                localStorage.setItem(
                    "travelFavorites",
                    JSON.stringify(savedFavorites)
                );
            } catch (error) {
                console.log("Favorites could not be saved.");
            }

        });

    });


    // =====================================
    // 10. DESTINATION INFORMATION
    // =====================================

    const destinationInformation = {

        "Lagos":
            "Lagos offers a vibrant combination of beaches, entertainment, culture, shopping and exciting nightlife. It is perfect for travelers looking for an energetic city experience.",

        "Cape Town":
            "Cape Town is famous for its breathtaking mountain views, beautiful coastlines, vineyards and exciting outdoor adventures.",

        "Zanzibar":
            "Zanzibar is a tropical island destination known for white sandy beaches, crystal-clear water, rich history and relaxing holiday experiences.",

        "Accra":
            "Accra combines rich Ghanaian culture, historical attractions, beautiful beaches, delicious cuisine and a lively modern atmosphere.",

        "Paris":
            "Paris is one of the world's most iconic destinations, offering famous landmarks, art, fashion, fine dining and unforgettable romantic experiences.",

        "London":
            "London is a dynamic city filled with royal history, museums, famous landmarks, theatres, shopping and diverse cultural experiences.",

        "Rome":
            "Rome offers an unforgettable journey through ancient history, iconic architecture, world-famous landmarks and authentic Italian cuisine.",

        "Dubai":
            "Dubai offers a spectacular mix of luxury shopping, futuristic architecture, desert adventures, beautiful resorts and world-class entertainment.",

        "Abu Dhabi":
            "Abu Dhabi is known for impressive architecture, cultural attractions, luxury experiences, beautiful coastlines and exciting adventure activities.",

        "Tokyo":
            "Tokyo combines cutting-edge technology with ancient traditions, offering incredible food, shopping, culture and unforgettable city experiences.",

        "Bali":
            "Bali is a tropical paradise offering beautiful beaches, peaceful temples, green landscapes, wellness experiences and exciting island adventures."

    };


    // =====================================
    // 11. DESTINATION DETAILS MODAL
    // =====================================

    const detailsButtons = document.querySelectorAll(".details-btn");

    const destinationModal = document.getElementById("destinationModal");

    const modalDestinationName =
        document.getElementById("modalDestinationName");

    const modalDestinationInfo =
        document.getElementById("modalDestinationInfo");

    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");

    const modalBookButton = destinationModal
        ? destinationModal.querySelector(".modal-book-btn")
        : null;


    detailsButtons.forEach(button => {

        button.addEventListener("click", () => {

            const destination = button.dataset.destination;

            if (!destinationModal) {
                return;
            }

            if (modalDestinationName) {
                modalDestinationName.textContent = destination;
            }

            if (modalDestinationInfo) {
                modalDestinationInfo.textContent =
                    destinationInformation[destination] ||
                    "Explore this amazing destination and create unforgettable travel memories.";
            }

            // Pass destination to booking page

            if (modalBookButton) {

                modalBookButton.href =
                    `booking_form.html?destination=${encodeURIComponent(destination)}`;

            }

            destinationModal.classList.add("show");

            document.body.style.overflow = "hidden";

        });

    });


    // =====================================
    // 12. CLOSE DESTINATION MODAL
    // =====================================

    function closeDestinationModal() {

        if (destinationModal) {
            destinationModal.classList.remove("show");
        }

        document.body.style.overflow = "";

    }


    if (closeModal) {

        closeModal.addEventListener("click", closeDestinationModal);

    }

    if (cancelModal) {

        cancelModal.addEventListener("click", closeDestinationModal);

    }


    if (destinationModal) {

        destinationModal.addEventListener("click", event => {

            if (event.target === destinationModal) {
                closeDestinationModal();
            }

        });

    }


    // =====================================
    // 13. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeDestinationModal();

            closeMenu();

        }

    });


    // =====================================
    // 14. CURRENT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 15. INITIALIZE DESTINATIONS
    // =====================================

    filterDestinations();

});
