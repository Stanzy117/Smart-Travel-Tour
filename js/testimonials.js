//SMART TRAVEL & TOUR GUIDE
//TESTIMONIALS PAGE JAVASCRIPT
  

document.addEventListener("DOMContentLoaded", () => {

    // NAVIGATION 

    const navToggle =
        document.getElementById("navToggle");

    const mainNav =
        document.getElementById("mainNav");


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

                mainNav.classList.remove(
                    "is-open"
                );

                navToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // REVIEW FILTER 

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const reviewCards =
        document.querySelectorAll(".review-card");

    const noReviews =
        document.getElementById("noReviews");


    let activeRating = "all";


    function filterReviews() {

        let visibleReviews = 0;


        reviewCards.forEach(card => {

            // Additional reviews remain hidden until
            // the Load More button is used.
             
            if (
                card.classList.contains(
                    "additional-review"
                ) &&
                !card.classList.contains("visible")
            ) {

                card.hidden = true;

                return;

            }


            const cardRating =
                card.dataset.rating;


            const matches =
                activeRating === "all" ||
                cardRating === activeRating;


            card.hidden = !matches;


            if (matches) {
                visibleReviews++;
            }

        });


        noReviews.hidden =
            visibleReviews !== 0;

    }


    filterButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });


                button.classList.add(
                    "active"
                );


                activeRating =
                    button.dataset.rating;


                filterReviews();

            }
        );

    });


    //  LOAD MORE

    const loadMoreBtn =
        document.getElementById("loadMoreBtn");

    const additionalReviews =
        document.querySelectorAll(
            ".additional-review"
        );


    let reviewsLoaded = false;


    if (loadMoreBtn) {

        loadMoreBtn.addEventListener(
            "click",
            () => {

                reviewsLoaded = true;


                additionalReviews.forEach(
                    card => {

                        card.classList.add(
                            "visible"
                        );

                        card.hidden = false;

                    }
                );


                filterReviews();


                loadMoreBtn.innerHTML =
                    `
                    <span>
                        All Reviews Loaded
                    </span>

                    <span>
                        ✓
                    </span>
                    `;


                loadMoreBtn.disabled = true;

                loadMoreBtn.style.opacity = "0.65";

                loadMoreBtn.style.cursor =
                    "default";

            }
        );

    }


    // STAR RATING

    const starButtons =
        document.querySelectorAll(".star-btn");

    const ratingLabel =
        document.getElementById("ratingLabel");

    const ratingError =
        document.getElementById("ratingError");


    let selectedRating = 0;


    const ratingText = {
        1: "Poor",
        2: "Fair",
        3: "Good",
        4: "Very Good",
        5: "Excellent"
    };


    function updateStars(rating) {

        starButtons.forEach(star => {

            const value =
                Number(
                    star.dataset.value
                );


            star.classList.toggle(
                "selected",
                value <= rating
            );

        });


        if (rating > 0) {

            ratingLabel.textContent =
                ratingText[rating];

        } else {

            ratingLabel.textContent =
                "Select a rating";

        }

    }


    starButtons.forEach(star => {

        star.addEventListener(
            "mouseenter",
            () => {

                updateStars(
                    Number(
                        star.dataset.value
                    )
                );

            }
        );


        star.addEventListener(
            "click",
            () => {

                selectedRating =
                    Number(
                        star.dataset.value
                    );


                updateStars(
                    selectedRating
                );


                ratingError.textContent =
                    "";

            }
        );

    });


    const starRating =
        document.getElementById("starRating");


    if (starRating) {

        starRating.addEventListener(
            "mouseleave",
            () => {

                updateStars(
                    selectedRating
                );

            }
        );

    }


    // CHARACTER COUNT

    const reviewMessage =
        document.getElementById(
            "reviewMessage"
        );

    const characterCount =
        document.getElementById(
            "characterCount"
        );


    if (reviewMessage) {

        reviewMessage.addEventListener(
            "input",
            () => {

                characterCount.textContent =
                    reviewMessage.value.length;

            }
        );

    }


    // FORM ELEMENTS

    const reviewForm =
        document.getElementById(
            "reviewForm"
        );


    const reviewName =
        document.getElementById(
            "reviewName"
        );


    const reviewEmail =
        document.getElementById(
            "reviewEmail"
        );


    const reviewDestination =
        document.getElementById(
            "reviewDestination"
        );


    // ERROR HELPERS 

    function showFieldError(
        field,
        errorElement,
        message
    ) {

        const formGroup =
            field.closest(".form-group");


        if (formGroup) {

            formGroup.classList.add(
                "has-error"
            );

        }


        errorElement.textContent =
            message;

    }


    function clearFieldError(
        field,
        errorElement
    ) {

        const formGroup =
            field.closest(".form-group");


        if (formGroup) {

            formGroup.classList.remove(
                "has-error"
            );

        }


        errorElement.textContent =
            "";

    }


    // FORM VALIDATION 

    function validateReviewForm() {

        let valid = true;


        // Name 

        const nameError =
            document.getElementById(
                "reviewNameError"
            );


        if (
            !reviewName.value.trim() ||
            reviewName.value.trim().length < 2
        ) {

            showFieldError(
                reviewName,
                nameError,
                "Please enter your name."
            );

            valid = false;

        } else {

            clearFieldError(
                reviewName,
                nameError
            );

        }


        // Email

        const emailError =
            document.getElementById(
                "reviewEmailError"
            );


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(
                reviewEmail.value.trim()
            )
        ) {

            showFieldError(
                reviewEmail,
                emailError,
                "Please enter a valid email."
            );

            valid = false;

        } else {

            clearFieldError(
                reviewEmail,
                emailError
            );

        }


        // Destination

        const destinationError =
            document.getElementById(
                "reviewDestinationError"
            );


        if (!reviewDestination.value) {

            showFieldError(
                reviewDestination,
                destinationError,
                "Please select a destination."
            );

            valid = false;

        } else {

            clearFieldError(
                reviewDestination,
                destinationError
            );

        }


        // Rating 

        if (selectedRating === 0) {

            ratingError.textContent =
                "Please select a rating.";

            valid = false;

        } else {

            ratingError.textContent =
                "";

        }


        // Message 

        const messageError =
            document.getElementById(
                "reviewMessageError"
            );


        if (
            !reviewMessage.value.trim() ||
            reviewMessage.value.trim().length < 10
        ) {

            showFieldError(
                reviewMessage,
                messageError,
                "Please write at least 10 characters."
            );

            valid = false;

        } else {

            clearFieldError(
                reviewMessage,
                messageError
            );

        }


        return valid;

    }


    // FORM SUBMISSION 

    reviewForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            if (!validateReviewForm()) {

                const firstError =
                    reviewForm.querySelector(
                        ".has-error input, " +
                        ".has-error select, " +
                        ".has-error textarea"
                    );


                if (firstError) {
                    firstError.focus();
                }


                return;

            }
            
            openSuccessModal();

        }
    );


    // SUCCESS MODAL

    const successModal =
        document.getElementById(
            "successModal"
        );


    const modalOverlay =
        document.getElementById(
            "modalOverlay"
        );


    const modalClose =
        document.getElementById(
            "modalClose"
        );


    const modalDone =
        document.getElementById(
            "modalDone"
        );


    function openSuccessModal() {

        successModal.hidden = false;

        successModal.setAttribute(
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


    function closeSuccessModal() {

        successModal.hidden = true;

        successModal.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "modal-open"
        );

    }


    modalClose.addEventListener(
        "click",
        closeSuccessModal
    );


    modalDone.addEventListener(
        "click",
        () => {

            closeSuccessModal();

            // Reset the review form after
            // successful submission.
            reviewForm.reset();


            selectedRating = 0;

            updateStars(0);


            characterCount.textContent =
                "0";

        }
    );


    modalOverlay.addEventListener(
        "click",
        closeSuccessModal
    );


    // ESC KEY 

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !successModal.hidden
            ) {

                closeSuccessModal();

            }

        }
    );


    // LIVE FORM CLEANUP 

    [
        reviewName,
        reviewEmail,
        reviewDestination,
        reviewMessage
    ].forEach(field => {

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


    // IMAGE FALLBACK

    //  If a customer image has not yet been added to the
    //  images folder, the broken image is hidden and the
    //  avatar receives a clean fallback appearance.
    document
        .querySelectorAll(".reviewer-avatar img, .featured-avatar img")
        .forEach(img => {

            img.addEventListener(
                "error",
                () => {

                    const parent =
                        img.parentElement;

                    img.style.display =
                        "none";

                    parent.classList.add(
                        "avatar-fallback"
                    );

                    if (
                        !parent.textContent.trim()
                    ) {

                        parent.textContent =
                            "ST";

                    }

                }
            );

        });


    // CURRENT YEAR

    const currentYear =
        document.getElementById(
            "currentYear"
        );


    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    // INITIAL STATE 

    filterReviews();

});