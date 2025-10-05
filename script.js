 // Variables to track time and state
        let startTime = 0;
        let elapsedTime = 0;
        let timerInterval = null;
        let isRunning = false;
        let lapCount = 1;

        // DOM elements
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        const millisecondsElement = document.getElementById('milliseconds');
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        const resetBtn = document.getElementById('resetBtn');
        const lapBtn = document.getElementById('lapBtn');
        const themeBtn = document.getElementById('themeBtn');
        const lapsContainer = document.getElementById('lapsContainer');
        const statusIndicator = document.getElementById('statusIndicator');

        // Format time to always show 2 digits
        function formatTime(time) {
            return time < 10 ? `0${time}` : time;
        }

        // Update the status indicator
        function updateStatus(status) {
            statusIndicator.textContent = status;
            statusIndicator.className = 'status-indicator'; // Reset classes
            
            if (status === 'Running') {
                statusIndicator.classList.add('status-running');
            } else if (status === 'Paused') {
                statusIndicator.classList.add('status-paused');
            } else if (status === 'Cleared') {
                statusIndicator.classList.add('status-cleared');
            }
        }

        // Update the display with current time
        function updateDisplay() {
            const currentTime = Date.now();
            elapsedTime = currentTime - startTime;
            
            // Calculate hours, minutes, seconds, and milliseconds
            const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
            const minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
            const milliseconds = Math.floor((elapsedTime % 1000) / 10);
            
            // Update display elements
            hoursElement.textContent = formatTime(hours);
            minutesElement.textContent = formatTime(minutes);
            secondsElement.textContent = formatTime(seconds);
            millisecondsElement.textContent = formatTime(milliseconds);
        }

        // Start the stopwatch
        function startTimer() {
            if (!isRunning) {
                startTime = Date.now() - elapsedTime;
                timerInterval = setInterval(updateDisplay, 10);
                isRunning = true;
                startBtn.disabled = true;
                stopBtn.disabled = false;
                updateStatus('Running');
            }
        }

        // Stop the stopwatch
        function stopTimer() {
            if (isRunning) {
                clearInterval(timerInterval);
                isRunning = false;
                startBtn.disabled = false;
                stopBtn.disabled = true;
                updateStatus('Paused');
            }
        }

        // Reset the stopwatch
        function resetTimer() {
            stopTimer();
            elapsedTime = 0;
            // Reset display to all zeros
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            millisecondsElement.textContent = "00";
            lapCount = 1;
            lapsContainer.innerHTML = '';
            startBtn.disabled = false;
            stopBtn.disabled = false;
            updateStatus('Cleared');
        }

        // Record a lap time
        function recordLap() {
            if (isRunning) {
                const lapTime = document.querySelector('.time-display').textContent;
                const lapItem = document.createElement('div');
                lapItem.className = 'lap-item';
                lapItem.innerHTML = `
                    <span class="lap-number">Lap ${lapCount}</span>
                    <span class="lap-time">${lapTime}</span>
                `;
                lapsContainer.prepend(lapItem);
                lapCount++;
            }
        }

        // Toggle between light and dark theme
        function toggleTheme() {
            document.body.classList.toggle('dark-theme');
            themeBtn.textContent = document.body.classList.contains('dark-theme') ? 'Light Mode' : 'Dark Mode';
        }

        // Event listeners
        startBtn.addEventListener('click', startTimer);
        stopBtn.addEventListener('click', stopTimer);
        resetBtn.addEventListener('click', resetTimer);
        lapBtn.addEventListener('click', recordLap);
        themeBtn.addEventListener('click', toggleTheme);

        // Initialize display and button states
        resetTimer(); // This will set all values to zero and status to "Cleared"