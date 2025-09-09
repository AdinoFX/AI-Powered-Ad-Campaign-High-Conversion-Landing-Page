// --- URGENCY COUNTDOWN TIMER ---

// Set the total duration for the timer in seconds (1 hour = 3600 seconds)
let timerDuration = 3600; 

// Get the HTML element where we'll display the timer
const timerElement = document.getElementById('timer');

// Function to update the timer every second
function updateTimer() {
    // Calculate minutes and seconds
    let minutes = Math.floor(timerDuration / 60);
    let seconds = timerDuration % 60;

    // Add a leading zero if the number is less than 10
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Display the formatted time
    timerElement.textContent = `${minutes}:${seconds}`;

    // If the timer runs out, reset it. Otherwise, count down.
    if (timerDuration <= 0) {
        timerDuration = 3600; // Reset to 1 hour
    } else {
        timerDuration--;
    }
}

// Run the updateTimer function every second (1000 milliseconds)
setInterval(updateTimer, 1000);


// --- SCARCITY COUNTER ---

// Get the HTML element for the claimed spots
const claimedSpotsElement = document.getElementById('claimed-spots');
let currentSpots = 20; // The starting number we chose

// This function makes the number slowly increase to seem real
function updateSpots() {
    // Only increase the number if it's below our limit (e.g., 198)
    if (currentSpots < 100) {
        currentSpots++; // Add one to the count
        claimedSpotsElement.textContent = currentSpots; // Update the number on the page
    }

    // Set a random delay for the next update (between 5 to 15 seconds)
    const randomDelay = Math.floor(Math.random() * 10000) + 5000;
    setTimeout(updateSpots, randomDelay);
}

// Start the counter after a few seconds of the user being on the page
setTimeout(updateSpots, 3000);