// =====================================
// TOURNAMENT SETTINGS
// =====================================

const timelineYear = 2027;
document.getElementById("timeline-title").textContent =
    `${timelineYear} Tournament Timeline`;

// Months use normal numbers: January = 1, December = 12
const tournaments = [
    { name: "March", month: 3, game: "TBD" },
    { name: "June", month: 6, game: "TBD" },
    { name: "September", month: 9, game: "TBD" },
    { name: "December", month: 12, game: "TBD" }
];

// =====================================
// TIMELINE ELEMENTS
// =====================================

const timelinePoints = document.getElementById("timeline-points");
const timelineProgress = document.getElementById("timeline-progress");

const today = new Date();

// =====================================
// GENERATE TIMELINE
// =====================================

timelinePoints.innerHTML = "";

let nextTournamentFound = false;

tournaments.forEach(tournament => {

    const point = document.createElement("div");
    point.classList.add("timeline-point");

    // First day of the tournament month
    const tournamentDate = new Date(
        timelineYear,
        tournament.month - 1,
        1
    );

    if (today >= tournamentDate) {

        point.classList.add("passed");

    } else if (!nextTournamentFound) {

        point.classList.add("next");
        nextTournamentFound = true;

    }

    point.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-month">${tournament.name}</div>
        <div class="timeline-game">${tournament.game}</div>
    `;

    timelinePoints.appendChild(point);
});

// =====================================
// CALCULATE SMOOTH PROGRESS
// =====================================

const firstDate = new Date(
    timelineYear,
    tournaments[0].month - 1,
    1
);

const lastDate = new Date(
    timelineYear,
    tournaments[3].month - 1,
    1
);

const totalDuration = lastDate - firstDate;
const elapsed = today - firstDate;

let progress = (elapsed / totalDuration) * 100;

progress = Math.max(0, Math.min(100, progress));

timelineProgress.style.width = `${progress}%`;