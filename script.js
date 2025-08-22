document.addEventListener('DOMContentLoaded', () => {
    const timeButton = document.getElementById('time-button');
    const timerDisplay = document.getElementById('timer');

    let totalElapsedTime = 0;
    let timerInterval = null;
    let lastTime = 0;

    // Total time limit for the game (10 minutes in milliseconds)
    const totalTimeInMilliseconds = 10 * 60 * 1000;

    /**
     * Formats milliseconds into a "MM:SS:mm" string.
     * @param {number} ms The total milliseconds to format.
     * @returns {string} The formatted time string.
     */
    function formatTime(ms) {
        if (ms < 0) ms = 0;
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const seconds = String(totalSeconds % 60).padStart(2, '0');
        const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
        return `${minutes}:${seconds}:${milliseconds}`;
    }

    /**
     * Updates the timer display and checks for the time limit.
     */
    function updateTimer() {
        const now = Date.now();
        const delta = now - lastTime;
        lastTime = now;
        totalElapsedTime += delta;

        // Check if the time limit has been reached
        if (totalElapsedTime >= totalTimeInMilliseconds) {
            totalElapsedTime = totalTimeInMilliseconds;
            stopTimer();
            alert("Время вышло! Ваш лимит 10 минут исчерпан.");
            timeButton.disabled = true;
            timeButton.textContent = "Время вышло";
        }

        timerDisplay.textContent = formatTime(totalElapsedTime);
    }

    /**
     * Starts the timer.
     */
    function startTimer() {
        if (timerInterval !== null) return; // Prevent multiple intervals
        lastTime = Date.now();
        timerInterval = setInterval(updateTimer, 10);
        console.log("Таймер запущен");
    }

    /**
     * Stops the timer.
     */
    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
        console.log("Таймер остановлен");
    }

    // Event listeners for the button (mouse and touch)
    timeButton.addEventListener('mousedown', startTimer);
    timeButton.addEventListener('mouseup', stopTimer);
    timeButton.addEventListener('mouseleave', stopTimer); // Stops the timer if the cursor leaves the button

    // Touch event listeners for mobile devices
    timeButton.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevents default browser behavior like scrolling
        startTimer();
    }, { passive: false }); // Ensures preventDefault() works

    timeButton.addEventListener('touchend', stopTimer);
});