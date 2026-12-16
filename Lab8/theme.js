
// FOOTER YEAR

// Automatically display the current year
document.getElementById("year").textContent =
    new Date().getFullYear();


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// CLOSE MOBILE NAVBAR

const navLinks = document.querySelectorAll(".navbar .nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});


// BOOK ROOM BUTTON

const bookButtons = document.querySelectorAll(".book-room");

const roomSelect = document.getElementById("roomType");

bookButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the selected room name
        const roomName = this.getAttribute("data-room");

        // Automatically select the room in the form
        roomSelect.value = roomName;

        // Display Bootstrap toast
        const toastElement = document.getElementById("bookingToast");

        const toast = bootstrap.Toast.getOrCreateInstance(toastElement);

        toast.show();

        // Scroll to booking form
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// BOOKING FORM VALIDATION

const bookingForm = document.getElementById("bookingForm");

const successMessage = document.getElementById("successMessage");

const checkinInput = document.getElementById("checkin");

// Prevent past dates
const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

checkinInput.min = localToday;


// Validate form when submitted
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    event.stopPropagation();

    // Check if all required fields are valid
    if (bookingForm.checkValidity()) {

        // Show success message
        successMessage.classList.remove("d-none");

        // Reset form
        bookingForm.reset();

        // Reset validation styles
        bookingForm.classList.remove("was-validated");

        // Hide success message after 5 seconds
        setTimeout(function() {
            successMessage.classList.add("d-none");
        }, 5000);

    } else {

        // Show invalid feedback messages
        successMessage.classList.add("d-none");

        bookingForm.classList.add("was-validated");

    }

});
