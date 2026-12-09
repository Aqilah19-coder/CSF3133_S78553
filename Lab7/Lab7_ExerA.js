//automatic slideshow
let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide
    slideIndex++;

    // Return to first slide when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 1000);
}

// Start slideshow
showSlides();


// volunteer registration progress bar

let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const fullMessage = document.getElementById("full-message");

// Update progress bar
function updateProgress() {

    progressBar.style.width = progress + "%";

    progressText.textContent = progress + "% registered";

    progressTrack.setAttribute("aria-valuenow", progress);

    // Check whether registration is full
    if (progress >= 100) {

        fullMessage.textContent = "Registration full!";

        joinButton.disabled = true;

    } else {

        fullMessage.textContent = "";

        joinButton.disabled = false;
    }
}

// Join button event
joinButton.addEventListener("click", function() {

    if (progress < 100) {

        progress = Math.min(progress + 10, 100);

        updateProgress();
    }

});

// Reset button event
resetButton.addEventListener("click", function() {

    progress = 0;

    updateProgress();

});

//FAQ collapsible section
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer panel belong to the button
        const panel = button.nextElementSibling;

        // Open or close the answer independently
        const isOpen = panel.classList.toggle("open");

        // Update expanded status
        button.setAttribute("aria-expanded", isOpen);

    });

});
