// Get references to DOM elements
const body = document.body;
const moodButtons = document.querySelectorAll('.mood-button');
const moodQuoteDisplay = document.getElementById('mood-quote');

// Define mood-specific gradients and quotes
const moodData = {
    happy: {
        gradient: 'linear-gradient(135deg, #84fab0, #8fd3f4)',
        quotes: [
            "Happiness is not something ready made. It comes from your own actions.",
            "The only joy in the world is to begin.",
            "Live life to the fullest and focus on the positive."
        ]
    },
    anxious: {
        gradient: 'linear-gradient(135deg, #fccb90, #d57eeb)',
        quotes: [
            "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.",
            "This too shall pass.",
            "You are stronger than you think. You've got this."
        ]
    },
    focused: {
        gradient: 'linear-gradient(135deg, #c471ed, #f64f59)',
        quotes: [
            "The best way to predict the future is to create it.",
            "Concentration is the root of all abilities.",
            "Do one thing every day that scares you."
        ]
    }
};

/**
 * Updates the body background gradient based on the selected mood.
 * @param {string} mood - The selected mood (e.g., 'happy', 'anxious', 'focused').
 */
function updateBackground(mood) {
    if (moodData[mood]) {
        body.style.background = moodData[mood].gradient;
    }
}

/**
 * Displays a random motivational quote for the selected mood.
 * @param {string} mood - The selected mood.
 */
function displayMoodQuote(mood) {
    if (moodData[mood]) {
        const quotes = moodData[mood].quotes;
        const randomIndex = Math.floor(Math.random() * quotes.length);
        moodQuoteDisplay.textContent = quotes[randomIndex];
    } else {
        moodQuoteDisplay.textContent = "Select a mood to see a motivational quote!";
    }
}

// Add event listeners to mood buttons
moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedMood = button.dataset.mood; // Get mood from data-mood attribute
        updateBackground(selectedMood);
        displayMoodQuote(selectedMood);
    });
});

// Initialize with a default quote
displayMoodQuote('');