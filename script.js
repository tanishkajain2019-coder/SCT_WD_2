// Application UI Interactive Node Pointers
const mainDisplay = document.getElementById('mainDisplay');
const startPauseBtn = document.getElementById('startPauseBtn');
const startIcon = document.getElementById('startIcon');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsContainer = document.getElementById('lapsContainer');
const lapsList = document.getElementById('lapsList');

// Internal Chrono Management Storage Vectors
let isRunning = false;
let startTime = 0;
let elapsedTime = 0;
let timeIntervalId = null;

let lapCount = 0;
let lastLapTotalTime = 0;

// Formatting helper: turns raw numerical milliseconds into clean UI components
function formatTime(totalMilliseconds) {
    let hours = Math.floor(totalMilliseconds / 3600000);
    let minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
    let seconds = Math.floor((totalMilliseconds % 60000) / 1000);
    let milliseconds = Math.floor((totalMilliseconds % 1000) / 10);

    // Padding variables layout framework metrics
    let hh = hours.toString().padStart(2, '0');
    let mm = minutes.toString().padStart(2, '0');
    let ss = seconds.toString().padStart(2, '0');
    let ms = milliseconds.toString().padStart(2, '0');

    // Return custom formatted templates depending on hours presence
    if (hours > 0) {
        return `${hh}:${mm}:${ss}<span class="ms-display">.${ms}</span>`;
    }
    return `${mm}:${ss}<span class="ms-display">.${ms}</span>`;
}

// Strip text parsing formatting helper for raw data conversions
function stripHtml(htmlString) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlString;
    return tempDiv.textContent || tempDiv.innerText || '';
}

// UI Interactive Cycle Management Triggers
function startStopwatch() {
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    
    timeIntervalId = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        mainDisplay.innerHTML = formatTime(elapsedTime);
    }, 10); // Poll calculation ticks every 10 milliseconds

    // Toggle button interface layouts
    startPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
    startPauseBtn.className = "btn btn-pause";
    
    resetBtn.disabled = true;
    lapBtn.disabled = false;
}

function pauseStopwatch() {
    isRunning = false;
    clearInterval(timeIntervalId);
    
    startPauseBtn.innerHTML = `<i class="fa-solid fa-play"></i> Resume`;
    startPauseBtn.className = "btn btn-start";
    
    resetBtn.disabled = false;
    lapBtn.disabled = true;
}

function resetStopwatch() {
    isRunning = false;
    clearInterval(timeIntervalId);
    
    elapsedTime = 0;
    lapCount = 0;
    lastLapTotalTime = 0;
    
    mainDisplay.innerHTML = `00:00<span class="ms-display">.00</span>`;
    
    // Clear and hide lap logs safely
    lapsList.innerHTML = '';
    lapsContainer.style.display = 'none';
    
    startPauseBtn.innerHTML = `<i class="fa-solid fa-play"></i> Start`;
    startPauseBtn.className = "btn btn-start";
    
    resetBtn.disabled = true;
    lapBtn.disabled = true;
}

function recordLap() {
    lapCount++;
    lapsContainer.style.display = 'block';

    const currentTotalFormatted = formatTime(elapsedTime);
    const lapSplitTime = elapsedTime - lastLapTotalTime;
    const lapSplitFormatted = formatTime(lapSplitTime);
    
    lastLapTotalTime = elapsedTime;

    // Create item list row elements manually
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="lap-count">Lap ${lapCount}</span>
        <span class="lap-split">${stripHtml(lapSplitFormatted)}</span>
        <span class="lap-total">${stripHtml(currentTotalFormatted)}</span>
    `;
    
    // Insert new records to topmost view sequence indexing position
    lapsList.insertBefore(li, lapsList.firstChild);
}

// Wire Event Interfaces
startPauseBtn.addEventListener('click', () => {
    if (!isRunning) {
        startStopwatch();
    } else {
        pauseStopwatch();
    }
});

resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', recordLap);