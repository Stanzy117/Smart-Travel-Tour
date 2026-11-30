
// SMART TRAVEL - CONTACT PAGE JAVASCRIPT

document.addEventListener("DOMContentLoaded", () => {

    // GET HTML ELEMENTS

    const siteHeader = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    const contactForm = document.getElementById("contactForm");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const subject = document.getElementById("subject");
    const destination = document.getElementById("destination");
    const message = document.getElementById("message");
    const contactConsent = document.getElementById("contactConsent");

    const messageCounter = document.getElementById("messageCounter");

    const successModal = document.getElementById("successModal");
    const modalClose = document.getElementById("modalClose");
    const modalDone = document.getElementById("modalDone");

    const currentYear = document.getElementById("currentYear");

    const faqItems = document.querySelectorAll(".faq-item");


    // CURRENT YEAR

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isActive = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isActive);

        });

        // Close navigation when a link is clicked

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    // HEADER SCROLL EFFECT

    const handleHeaderScroll = () => {

        if (!siteHeader) return;

        if (window.scrollY > 20) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }

    };

    window.addEventListener("scroll", handleHeaderScroll);

    handleHeaderScroll();


    // MESSAGE CHARACTER COUNTER

    const updateMessageCounter = () => {

        if (!message || !messageCounter) return;

        const length = message.value.length;

        messageCounter.textContent = `${length} / 500`;

    };

    if (message) {

        message.addEventListener("input", updateMessageCounter);

        updateMessageCounter();

    }


    // VALIDATION HELPERS

    const setError = (input, errorElement, messageText) => {

        if (input) {
            input.classList.add("input-error");
            input.classList.remove("input-success");
        }

        if (errorElement) {
            errorElement.textContent = messageText;
        }

    };


    const clearError = (input, errorElement) => {

        if (input) {
            input.classList.remove("input-error");
            input.classList.remove("input-success");
        }

        if (errorElement) {
            errorElement.textContent = "";
        }

    };


    const setSuccess = (input) => {

        if (!input) return;

        input.classList.remove("input-error");
        input.classList.add("input-success");

    };


    // EMAIL VALIDATION

    const isValidEmail = (emailAddress) => {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(emailAddress);

    };


    // PHONE VALIDATION

    const isValidPhone = (phoneNumber) => {

        const cleanedPhone = phoneNumber.replace(/[\s()+-]/g, "");

        return /^\d{7,15}$/.test(cleanedPhone);

    };


    // FORM VALIDATION

    const validateForm = () => {

        let isValid = true;


        // FULL NAME

        const fullNameError = document.getElementById("fullNameError");

        if (fullName.value.trim().length < 2) {

            setError(fullName, fullNameError, "Please enter your full name.");

            isValid = false;

        } else {

            clearError(fullName, fullNameError);
            setSuccess(fullName);

        }


        // EMAIL

        const emailError = document.getElementById("emailError");

        if (!isValidEmail(email.value.trim())) {

            setError(email, emailError, "Please enter a valid email address.");

            isValid = false;

        } else {

            clearError(email, emailError);
            setSuccess(email);

        }


        // PHONE

        const phoneError = document.getElementById("phoneError");

        if (!isValidPhone(phone.value.trim())) {

            setError(phone, phoneError, "Please enter a valid phone number.");

            isValid = false;

        } else {

            clearError(phone, phoneError);
            setSuccess(phone);

        }


        // SUBJECT

        const subjectError = document.getElementById("subjectError");

        if (subject.value === "") {

            setError(subject, subjectError, "Please select a subject.");

            isValid = false;

        } else {

            clearError(subject, subjectError);
            setSuccess(subject);

        }


        // MESSAGE

        const messageError = document.getElementById("messageError");

        if (message.value.trim().length < 10) {

            setError(message, messageError, "Please enter at least 10 characters.");

            isValid = false;

        } else {

            clearError(message, messageError);
            setSuccess(message);

        }


        // CONSENT CHECKBOX

        const consentError = document.getElementById("consentError");

        if (!contactConsent.checked) {

            if (consentError) {
                consentError.textContent = "Please confirm that we may contact you.";
            }

            isValid = false;

        } else {

            if (consentError) {
                consentError.textContent = "";
            }

        }

        return isValid;

    };


    // FORM SUBMISSION

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!validateForm()) {

                const firstError = contactForm.querySelector(".input-error");

                if (firstError) {
                    firstError.focus();
                } else if (contactConsent && !contactConsent.checked) {
                    contactConsent.focus();
                }

                return;

            }


            // SHOW SUCCESS MODAL

            openSuccessModal();


            // RESET FORM

            contactForm.reset();

            updateMessageCounter();


            // REMOVE SUCCESS STYLING

            [
                fullName,
                email,
                phone,
                subject,
                destination,
                message
            ].forEach(field => {

                if (field) {
                    field.classList.remove("input-success");
                    field.classList.remove("input-error");
                }

            });

        });

    }


    // LIVE ERROR CLEANUP

    const fields = [
        fullName,
        email,
        phone,
        subject,
        message
    ];

    fields.forEach(field => {

        if (!field) return;

        field.addEventListener("input", () => {

            field.classList.remove("input-error");
            field.classList.remove("input-success");

            const errorElement = document.getElementById(`${field.id}Error`);

            if (errorElement) {
                errorElement.textContent = "";
            }

        });

        field.addEventListener("change", () => {

            field.classList.remove("input-error");
            field.classList.remove("input-success");

            const errorElement = document.getElementById(`${field.id}Error`);

            if (errorElement) {
                errorElement.textContent = "";
            }

        });

    });


    // CLEAR CONSENT ERROR WHEN CHECKBOX IS CHECKED

    if (contactConsent) {

        contactConsent.addEventListener("change", () => {

            const consentError = document.getElementById("consentError");

            if (contactConsent.checked && consentError) {
                consentError.textContent = "";
            }

        });

    }


    // SUCCESS MODAL

    const openSuccessModal = () => {

        if (!successModal) return;

        successModal.classList.add("active");

        successModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        if (modalDone) {
            modalDone.focus();
        }

    };


    const closeSuccessModal = () => {

        if (!successModal) return;

        successModal.classList.remove("active");

        successModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    };


    if (modalClose) {
        modalClose.addEventListener("click", closeSuccessModal);
    }

    if (modalDone) {
        modalDone.addEventListener("click", closeSuccessModal);
    }


    // CLOSE MODAL WHEN CLICKING OUTSIDE ITS CONTENT

    if (successModal) {

        successModal.addEventListener("click", (event) => {

            if (
                event.target === successModal ||
                event.target.classList.contains("modal-overlay")
            ) {
                closeSuccessModal();
            }

        });

    }


    // CLOSE MODAL WITH ESCAPE KEY

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            successModal &&
            successModal.classList.contains("active")
        ) {

            closeSuccessModal();

        }

    });


    // FAQ ACCORDION

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        if (!question) return;

        question.addEventListener("click", () => {

            const wasActive = item.classList.contains("active");


            // CLOSE ALL OTHER FAQ ITEMS

            faqItems.forEach(otherItem => {

                otherItem.classList.remove("active");

                const otherQuestion = otherItem.querySelector(".faq-question");

                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }

            });


            // OPEN SELECTED FAQ ITEM

            if (!wasActive) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    // SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", (event) => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});
