// registration form progress bar
const form = document.getElementById("membership-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

// Get progress bar elements
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const progressMessage = document.getElementById("progress-message");

// Store all required form fields
const fields = [
    nameInput,
    emailInput,
    phoneInput,
    activityInput
];


// calculate form progress
function updateProgress() {

    let completedFields = 0;

    // Check each field
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate percentage
    let progress = (completedFields / fields.length) * 100;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Completed";


    // Display message when all fields are completed
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


// Add event listeners to all fields
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);

});


// form submission
form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check if all required fields are valid
    if (form.checkValidity()) {

        document.getElementById("success-message").textContent =
            "Registration submitted successfully!";

        // Clear the form
        form.reset();

        // Reset progress bar
        updateProgress();

    }

});