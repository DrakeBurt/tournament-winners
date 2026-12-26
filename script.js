// Tournament months (0 = January, 11 = December)
const tournamentMonths = [
    { name: "March", month: 2 },
    { name: "June", month: 5 },
    { name: "September", month: 8 },
    { name: "December", month: 11 }
];

const timelineYear = 2027;

const timelinePoints = document.getElementById("timeline-points");
const timelineProgress = document.getElementById("timeline-progress");

const today = new Date();

// Generate timeline points
tournamentMonths.forEach(tournament => {

    const point = document.createElement("div");
    point.classList.add("timeline-point");

    const tournamentDate = new Date(
        timelineYear,
        tournament.month,
        1
    );

    if (today >= tournamentDate) {
        point.classList.add("passed");
    }

    point.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-month">${tournament.name}</div>
    `;

    timelinePoints.appendChild(point);
});

// Calculate timeline progress
const firstDate = new Date(
    timelineYear,
    tournamentMonths[0].month,
    1
);

const lastDate = new Date(
    timelineYear,
    tournamentMonths[3].month,
    1
);

const totalDuration = lastDate - firstDate;
const elapsed = today - firstDate;

let progress = (elapsed / totalDuration) * 100;

// Keep progress between 0 and 100
progress = Math.max(0, Math.min(100, progress));

timelineProgress.style.width = `${progress}%`;