//SMART TRAVEL & TOUR GUIDE
//BOOKING PAGE JAVASCRIPT

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS 

    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");

    const bookingForm = document.getElementById("bookingForm");

    const destination = document.getElementById("destination");
    const packageSelect = document.getElementById("package");
    const travelers = document.getElementById("travelers");

    const travelDate = document.getElementById("travelDate");
    const returnDate = document.getElementById("returnDate");

    const accommodation = document.getElementById("accommodation");

    const decreaseTravelers =
        document.getElementById("decreaseTravelers");

    const increaseTravelers =
        document.getElementById("increaseTravelers");

    const extraCheckboxes =
        document.querySelectorAll('input[name="extras"]');


    // SUMMARY ELEMENTS 

    const summaryDestination =
        document.getElementById("summaryDestination");

    const summaryPackage =
        document.getElementById("summaryPackage");

    const summaryTravelers =
        document.getElementById("summaryTravelers");

    const summaryTravelDate =
        document.getElementById("summaryTravelDate");

    const summaryAccommodation =
        document.getElementById("summaryAccommodation");

    const summaryExtras =
        document.getElementById("summaryExtras");

    const packageCost =
        document.getElementById("packageCost");

    const accommodationCost =
        document.getElementById("accommodationCost");

    const extrasCost =
        document.getElementById("extrasCost");

    const totalCost =
        document.getElementById("totalCost");


    // MODAL ELEMENTS 

    const confirmationModal =
        document.getElementById("confirmationModal");

    const modalOverlay =
        document.getElementById("modalOverlay");

    const modalClose =
        document.getElementById("modalClose");

    const modalDone =
        document.getElementById("modalDone");

    const bookingReference =
        document.getElementById("bookingReference");

    const confirmDestination =
        document.getElementById("confirmDestination");

    const confirmPackage =
        document.getElementById("confirmPackage");

    const confirmTravelers =
        document.getElementById("confirmTravelers");

    const confirmTotal =
        document.getElementById("confirmTotal");


    // NAVIGATION 

    if (navToggle && mainNav) {

        navToggle.addEventListener("click", () => {

            const isOpen =
                mainNav.classList.toggle("is-open");

            navToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });


        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("is-open");

                navToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // DATE SETUP 

    const today = new Date();

    const todayString =
        today.toISOString().split("T")[0];

    travelDate.min = todayString;
    returnDate.min = todayString;


    travelDate.addEventListener("change", () => {

        if (travelDate.value) {

            returnDate.min = travelDate.value;

            if (
                returnDate.value &&
                returnDate.value < travelDate.value
            ) {
                returnDate.value = "";
            }

        }

        updateSummary();

    });


    returnDate.addEventListener("change", updateSummary);


    // DESTINATION FROM URL 

    const urlParams =
        new URLSearchParams(window.location.search);

    const selectedDestination =
        urlParams.get("destination");


    if (selectedDestination) {

        const destinationOptions =
            Array.from(destination.options);

        const matchingOption =
            destinationOptions.find(option =>
                option.value.toLowerCase() ===
                selectedDestination.toLowerCase()
            );


        if (matchingOption) {
            destination.value = matchingOption.value;
        }

    }


    // TRAVELER CONTROLS 

    decreaseTravelers.addEventListener("click", () => {

        let currentValue =
            parseInt(travelers.value, 10) || 1;

        currentValue = Math.max(
            1,
            currentValue - 1
        );

        travelers.value = currentValue;

        updateSummary();

    });


    increaseTravelers.addEventListener("click", () => {

        let currentValue =
            parseInt(travelers.value, 10) || 1;

        currentValue = Math.min(
            20,
            currentValue + 1
        );

        travelers.value = currentValue;

        updateSummary();

    });


    travelers.addEventListener("input", () => {

        let value =
            parseInt(travelers.value, 10) || 1;

        if (value < 1) {
            value = 1;
        }

        if (value > 20) {
            value = 20;
        }

        travelers.value = value;

        updateSummary();

    });


    //PRICE CALCULATION 

    packageSelect.addEventListener(
        "change",
        updateSummary
    );


    accommodation.addEventListener(
        "change",
        updateSummary
    );


    destination.addEventListener(
        "change",
        updateSummary
    );


    extraCheckboxes.forEach(checkbox => {

        checkbox.addEventListener(
            "change",
            updateSummary
        );

    });


    //FORMAT CURRENCY 

    function formatCurrency(amount) {

        return new Intl.NumberFormat(
            "en-US",
            {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0
            }
        ).format(amount);

    }


    // FORMAT DATE

    function formatDate(dateString) {

        if (!dateString) {
            return "—";
        }

        const date =
            new Date(`${dateString}T00:00:00`);

        return date.toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );

    }


    // GET PACKAGE INFO 

    function getPackageInfo() {

        const selectedOption =
            packageSelect.options[
                packageSelect.selectedIndex
            ];

        if (
            !selectedOption ||
            !selectedOption.value
        ) {
            return {
                name: "—",
                price: 0
            };
        }


        return {
            name: selectedOption.textContent
                .split("—")[0]
                .trim(),

            price:
                Number(
                    selectedOption.dataset.price
                ) || 0
        };

    }


   // GET ACCOMMODATION 
    function getAccommodationInfo() {

        const selectedOption =
            accommodation.options[
                accommodation.selectedIndex
            ];

        if (!selectedOption) {

            return {
                name: "None",
                price: 0
            };

        }


        return {
            name:
                selectedOption.textContent
                    .split("—")[0]
                    .trim(),

            price:
                Number(
                    selectedOption.dataset.price
                ) || 0
        };

    }


    //  GET EXTRAS

    function getExtrasInfo() {

        const selectedExtras = [];

        let total = 0;


        extraCheckboxes.forEach(checkbox => {

            if (checkbox.checked) {

                const price =
                    Number(
                        checkbox.dataset.price
                    ) || 0;

                const label =
                    checkbox
                        .closest(".extra-option")
                        .querySelector("strong")
                        .textContent;

                selectedExtras.push({
                    name: label,
                    price: price
                });

                total += price;

            }

        });


        return {
            items: selectedExtras,
            total: total
        };

    }


    // CALCULATE TOTAL 

    function calculateTotal() {

        const packageInfo =
            getPackageInfo();

        const accommodationInfo =
            getAccommodationInfo();

        const extrasInfo =
            getExtrasInfo();

        const numberOfTravelers =
            Number(travelers.value) || 1;


        //Tour package is charged per traveler.

        const packageTotal =
            packageInfo.price *
            numberOfTravelers;


        //Accommodation is charged per night.
        //If both dates are selected, calculate the number
        //of nights. Otherwise use one night as an estimate.
         
        let nights = 0;


        if (
            travelDate.value &&
            returnDate.value
        ) {

            const start =
                new Date(
                    `${travelDate.value}T00:00:00`
                );

            const end =
                new Date(
                    `${returnDate.value}T00:00:00`
                );


            const difference =
                end - start;


            nights =
                Math.max(
                    0,
                    Math.ceil(
                        difference /
                        (1000 * 60 * 60 * 24)
                    )
                );

        }


        if (
            accommodationInfo.price > 0 &&
            nights === 0
        ) {
            nights = 1;
        }


        const accommodationTotal =
            accommodationInfo.price *
            nights;


        const total =
            packageTotal +
            accommodationTotal +
            extrasInfo.total;


        return {
            packageTotal,
            accommodationTotal,
            extrasTotal: extrasInfo.total,
            total,
            nights
        };

    }


    // UPDATE SUMMARY 

    function updateSummary() {

        const packageInfo =
            getPackageInfo();

        const accommodationInfo =
            getAccommodationInfo();

        const extrasInfo =
            getExtrasInfo();

        const totals =
            calculateTotal();


        // Destination 

        summaryDestination.textContent =
            destination.value ||
            "Not selected";


        // Package

        summaryPackage.textContent =
            packageInfo.name;


        // Travelers 

        summaryTravelers.textContent =
            travelers.value || "1";


        // Travel Date

        summaryTravelDate.textContent =
            formatDate(
                travelDate.value
            );


        // Accommodation

        if (
            accommodationInfo.price > 0 &&
            totals.nights > 0
        ) {

            summaryAccommodation.textContent =
                `${accommodationInfo.name} (${totals.nights} night${totals.nights > 1 ? "s" : ""})`;

        } else {

            summaryAccommodation.textContent =
                accommodationInfo.name;

        }


        // Extras

        if (extrasInfo.items.length === 0) {

            summaryExtras.innerHTML =
                `<p class="empty-extra">
                    No extras selected
                </p>`;

        } else {

            summaryExtras.innerHTML =
                extrasInfo.items.map(item => {

                    return `
                        <div class="summary-extra-item">
                            <span>${item.name}</span>
                            <strong>${formatCurrency(item.price)}</strong>
                        </div>
                    `;

                }).join("");

        }


        // Prices 

        packageCost.textContent =
            formatCurrency(
                totals.packageTotal
            );


        accommodationCost.textContent =
            formatCurrency(
                totals.accommodationTotal
            );


        extrasCost.textContent =
            formatCurrency(
                totals.extrasTotal
            );


        totalCost.textContent =
            formatCurrency(
                totals.total
            );

    }


    // VALIDATION 

    function showError(
        field,
        errorElement,
        message
    ) {

        const formGroup =
            field.closest(".form-group");


        if (formGroup) {
            formGroup.classList.add("has-error");
        }


        errorElement.textContent =
            message;

    }


    function clearError(
        field,
        errorElement
    ) {

        const formGroup =
            field.closest(".form-group");


        if (formGroup) {
            formGroup.classList.remove("has-error");
        }


        errorElement.textContent = "";

    }


    function validateForm() {

        let isValid = true;


        // Destination

        if (!destination.value) {

            showError(
                destination,
                document.getElementById(
                    "destinationError"
                ),
                "Please select a destination."
            );

            isValid = false;

        } else {

            clearError(
                destination,
                document.getElementById(
                    "destinationError"
                )
            );

        }


        // Package 

        if (!packageSelect.value) {

            showError(
                packageSelect,
                document.getElementById(
                    "packageError"
                ),
                "Please select a tour package."
            );

            isValid = false;

        } else {

            clearError(
                packageSelect,
                document.getElementById(
                    "packageError"
                )
            );

        }


        // Travelers

        const travelerCount =
            Number(travelers.value);


        if (
            !travelerCount ||
            travelerCount < 1 ||
            travelerCount > 20
        ) {

            showError(
                travelers,
                document.getElementById(
                    "travelersError"
                ),
                "Choose between 1 and 20 travelers."
            );

            isValid = false;

        } else {

            clearError(
                travelers,
                document.getElementById(
                    "travelersError"
                )
            );

        }


        // Travel Date

        if (!travelDate.value) {

            showError(
                travelDate,
                document.getElementById(
                    "travelDateError"
                ),
                "Please select your travel date."
            );

            isValid = false;

        } else {

            clearError(
                travelDate,
                document.getElementById(
                    "travelDateError"
                )
            );

        }


        // Return Date

        if (
            returnDate.value &&
            travelDate.value &&
            returnDate.value < travelDate.value
        ) {

            showError(
                returnDate,
                document.getElementById(
                    "returnDateError"
                ),
                "Return date must be after the travel date."
            );

            isValid = false;

        } else {

            clearError(
                returnDate,
                document.getElementById(
                    "returnDateError"
                )
            );

        }


        // Full Name 

        const fullName =
            document.getElementById("fullName");

        const fullNameError =
            document.getElementById(
                "fullNameError"
            );


        if (
            !fullName.value.trim() ||
            fullName.value.trim().length < 3
        ) {

            showError(
                fullName,
                fullNameError,
                "Please enter your full name."
            );

            isValid = false;

        } else {

            clearError(
                fullName,
                fullNameError
            );

        }


        // Email

        const email =
            document.getElementById("email");

        const emailError =
            document.getElementById(
                "emailError"
            );


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(
                email.value.trim()
            )
        ) {

            showError(
                email,
                emailError,
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            clearError(
                email,
                emailError
            );

        }


        // Phone 

        const phone =
            document.getElementById("phone");

        const phoneError =
            document.getElementById(
                "phoneError"
            );


        const phoneDigits =
            phone.value.replace(/\D/g, "");


        if (
            phoneDigits.length < 7 ||
            phoneDigits.length > 15
        ) {

            showError(
                phone,
                phoneError,
                "Please enter a valid phone number."
            );

            isValid = false;

        } else {

            clearError(
                phone,
                phoneError
            );

        }


        // Terms 

        const terms =
            document.getElementById("terms");

        const termsError =
            document.getElementById(
                "termsError"
            );

        const termsGroup =
            document.querySelector(".terms-group");


        if (!terms.checked) {

            termsGroup.classList.add(
                "has-error"
            );

            termsError.textContent =
                "Please accept the booking terms.";

            isValid = false;

        } else {

            termsGroup.classList.remove(
                "has-error"
            );

            termsError.textContent = "";

        }


        return isValid;

    }


    // FORM SUBMISSION

    bookingForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            if (!validateForm()) {

                const firstError =
                    bookingForm.querySelector(
                        ".has-error input, " +
                        ".has-error select, " +
                        ".has-error textarea"
                    );


                if (firstError) {
                    firstError.focus();
                }

                return;

            }


            const totals =
                calculateTotal();


            const packageInfo =
                getPackageInfo();


            // Generate a simple booking reference. 
            const reference =
                "ST-" +
                Date.now()
                    .toString()
                    .slice(-6);


            bookingReference.textContent =
                reference;


            confirmDestination.textContent =
                destination.value;


            confirmPackage.textContent =
                packageInfo.name;


            confirmTravelers.textContent =
                `${travelers.value} traveler${Number(travelers.value) > 1 ? "s" : ""}`;


            confirmTotal.textContent =
                formatCurrency(
                    totals.total
                );


            openConfirmationModal();

        }
    );


    //  MODAL 

    function openConfirmationModal() {

        confirmationModal.hidden = false;

        confirmationModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "modal-open"
        );


        setTimeout(() => {
            modalDone.focus();
        }, 50);

    }


    function closeConfirmationModal() {

        confirmationModal.hidden = true;

        confirmationModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }


    modalClose.addEventListener(
        "click",
        closeConfirmationModal
    );


    modalDone.addEventListener(
        "click",
        () => {

            closeConfirmationModal();

            // Reset the form after successful submission. 
            bookingForm.reset();

            travelers.value = 1;

            returnDate.min = todayString;

            updateSummary();

        }
    );


    modalOverlay.addEventListener(
        "click",
        closeConfirmationModal
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !confirmationModal.hidden
            ) {
                closeConfirmationModal();
            }

        }
    );


    // LIVE VALIDATION 

    const fieldsToWatch = [
        destination,
        packageSelect,
        travelers,
        travelDate,
        returnDate,
        document.getElementById("fullName"),
        document.getElementById("email"),
        document.getElementById("phone")
    ];


    fieldsToWatch.forEach(field => {

        field.addEventListener(
            "input",
            () => {

                const group =
                    field.closest(".form-group");

                if (group) {
                    group.classList.remove(
                        "has-error"
                    );
                }

            }
        );


        field.addEventListener(
            "change",
            () => {

                const group =
                    field.closest(".form-group");

                if (group) {
                    group.classList.remove(
                        "has-error"
                    );
                }

            }
        );

    });


    // YEAR 

    const currentYear =
        document.getElementById("currentYear");


    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    //  INITIAL SUMMARY 

    updateSummary();

});