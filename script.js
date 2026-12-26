// =====================================
// TOURNAMENT SETTINGS
// =====================================

// The year displayed on the timeline
const timelineYear = 2027;

// Tournament months
// JavaScript months start at 0:
// January = 0, December = 11

const tournamentMonths = [
    { name: "March", month: 2 },
    { name: "June", month: 5 },
    { name: "September", month: 8 },
    { name: "December", month: 11 }
];

// =====================================
// TIMELINE ELEMENTS
// =====================================

const timelinePoints = document.getElementById("timeline-points");
const timelineProgress = document.getElementById("timeline-progress");

const today = new Date();

// =====================================
// GENERATE TIMELINE POINTS
// =====================================

tournamentMonths.forEach(tournament => {

    const point = document.createElement("div");

    point.classList.add("timeline-point");

    // First day of the tournament month
    const tournamentDate = new Date(
        timelineYear,
        tournament.month,
        1
    );

    // Highlight months that have arrived
    if (today >= tournamentDate) {
        point.classList.add("passed");
    }

    point.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-month">${tournament.name}</div>
    `;

    timelinePoints.appendChild(point);
});

// =====================================
// CALCULATE TIMELINE PROGRESS
// =====================================

// Start of first tournament month
const firstDate = new Date(
    timelineYear,
    tournamentMonths[0].month,
    1
);

// Start of final tournament month
const lastDate = new Date(
    timelineYear,
    tournamentMonths[3].month,
    1
);

// Total time between first and last tournament
const totalDuration = lastDate - firstDate;

// Time elapsed since first tournament
const elapsed = today - firstDate;

// Calculate percentage
let progress = (elapsed / totalDuration) * 100;

// Keep progress between 0% and 100%
progress = Math.max(0, Math.min(100, progress));

// Apply the progress to the gold line
timelineProgress.style.width = `${progress}%`;