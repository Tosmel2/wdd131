// Data array of learning tracks and community programs
const TECH_TRACKS = [
    {
        id: "web-dev",
        title: "Front-End Web Development",
        level: "Beginner",
        category: "development",
        duration: "10 Weeks",
        schedule: "Tuesdays & Thursdays, 6:00 PM WAT",
        summary: "Build semantic HTML, responsive CSS layouts, and interactive JavaScript applications from scratch."
    },
    {
        id: "ui-ux",
        title: "UI/UX & Product Wireframing",
        level: "Beginner",
        category: "design",
        duration: "6 Weeks",
        schedule: "Saturdays, 10:00 AM WAT",
        summary: "Design accessible user flows, color systems, and mobile-first wireframes for real web products."
    },
    {
        id: "js-apps",
        title: "Modern JavaScript & APIs",
        level: "Intermediate",
        category: "development",
        duration: "8 Weeks",
        schedule: "Mondays & Wednesdays, 6:30 PM WAT",
        summary: "Work with modular code, state management, local storage, and external JSON data sources."
    },
    {
        id: "cloud-ai",
        title: "Cloud Basics & AI Workflows",
        level: "Intermediate",
        category: "cloud",
        duration: "6 Weeks",
        schedule: "Saturdays, 1:00 PM WAT",
        summary: "Deploy static and dynamic web apps, understand hosting pipelines, and integrate practical AI tools."
    },
    {
        id: "biz-digital",
        title: "Small Business Digital Launchpad",
        level: "Beginner",
        category: "cloud",
        duration: "4 Weeks",
        schedule: "Fridays, 4:00 PM WAT",
        summary: "Equip local founders with practical web presence, analytics tracking, and customer intake tools."
    },
    {
        id: "design-systems",
        title: "Accessible Design Systems",
        level: "Intermediate",
        category: "design",
        duration: "5 Weeks",
        schedule: "Sundays, 3:00 PM WAT",
        summary: "Create reusable component libraries with strong contrast ratios and keyboard navigation support."
    }
];

const STORAGE_KEYS = {
    savedTracks: "adnegs_saved_tracks_v1",
    submissions: "adnegs_membership_submissions_v1"
};

// Retrieve saved track IDs from localStorage
function getSavedTrackIds() {
    const raw = localStorage.getItem(STORAGE_KEYS.savedTracks);
    if (!raw) {
        return [];
    }
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// Persist saved track IDs to localStorage
function saveTrackIds(ids) {
    localStorage.setItem(STORAGE_KEYS.savedTracks, JSON.stringify(ids));
}

// Toggle a track ID in saved list and re-render UI
function toggleSavedTrack(trackId) {
    const currentIds = getSavedTrackIds();
    const exists = currentIds.includes(trackId);
    let updatedIds;

    if (exists) {
        updatedIds = currentIds.filter((id) => id !== trackId);
    } else {
        updatedIds = [...currentIds, trackId];
    }

    saveTrackIds(updatedIds);
    renderSavedTracksSummary();

    const activeFilterBtn = document.querySelector(".filter-btn.active");
    const currentCategory = activeFilterBtn ? activeFilterBtn.dataset.category : "all";
    renderTracks(currentCategory);
}

// Render summary of saved tracks in localStorage
function renderSavedTracksSummary() {
    const container = document.getElementById("saved-tracks-summary");
    if (!container) {
        return;
    }

    const savedIds = getSavedTrackIds();
    const matchedTracks = TECH_TRACKS.filter((track) => savedIds.includes(track.id));

    if (matchedTracks.length === 0) {
        container.innerHTML = `
            <p class="card-meta">No tracks bookmarked yet. Select "Save Track" on any program below to store your shortlist locally.</p>
        `;
        return;
    }

    const chipsHtml = matchedTracks
        .map((track) => `<li class="saved-chip">${track.title} (${track.duration})</li>`)
        .join("");

    container.innerHTML = `
        <p><strong>Bookmarked Tracks (${matchedTracks.length}):</strong></p>
        <ul class="saved-list">${chipsHtml}</ul>
    `;
}

// Render track cards based on selected category
function renderTracks(category = "all") {
    const grid = document.getElementById("tracks-grid");
    if (!grid) {
        return;
    }

    const filtered =
        category === "all"
            ? TECH_TRACKS
            : TECH_TRACKS.filter((track) => track.category === category);

    const savedIds = getSavedTrackIds();

    grid.innerHTML = filtered
        .map((track) => {
            const isSaved = savedIds.includes(track.id);
            const buttonLabel = isSaved ? "Saved" : "Save Track";
            const buttonClass = isSaved ? "hub-btn hub-btn-sm hub-btn--primary" : "hub-btn hub-btn-sm hub-btn--secondary";

            return `
                <article class="track-card">
                    <div>
                        <span class="hub-tag">${track.level} • ${track.duration}</span>
                        <h3>${track.title}</h3>
                        <p class="card-meta">${track.schedule}</p>
                        <p>${track.summary}</p>
                    </div>
                    <div class="card-actions">
                        <button
                            type="button"
                            class="${buttonClass} save-track-btn"
                            data-track-id="${track.id}"
                            aria-pressed="${isSaved}"
                        >
                            ${buttonLabel}
                        </button>
                        <a href="join.html" class="hub-btn hub-btn-sm hub-btn--secondary">Apply</a>
                    </div>
                </article>
            `;
        })
        .join("");

    const buttons = grid.querySelectorAll(".save-track-btn");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            toggleSavedTrack(btn.dataset.trackId);
        });
    });
}

// Set up category filter buttons on tracks page
function initTrackFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    if (filterButtons.length === 0) {
        return;
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((otherBtn) => {
                otherBtn.classList.remove("active");
                otherBtn.setAttribute("aria-pressed", "false");
            });

            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
            renderTracks(btn.dataset.category);
        });
    });
}

// Handle membership & consultation form submission
function initMembershipForm() {
    const form = document.getElementById("membership-form");
    const feedback = document.getElementById("form-feedback");
    const countBadge = document.getElementById("saved-applications-count");

    if (!form || !feedback) {
        return;
    }

    const existingSubmissions = JSON.parse(localStorage.getItem(STORAGE_KEYS.submissions) || "[]");
    if (countBadge) {
        countBadge.textContent = `Stored local applications: ${existingSubmissions.length}`;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const role = document.getElementById("role").value;
        const trackChoice = document.getElementById("track-choice").value;
        const goals = document.getElementById("goals").value.trim();
        const agreeTerms = document.getElementById("agree-terms").checked;

        if (!fullName || !email || !role || !trackChoice || !agreeTerms) {
            feedback.className = "feedback-box";
            feedback.style.backgroundColor = "#FEE2E2";
            feedback.style.color = "#991B1B";
            feedback.textContent = "Please complete all required fields and accept the community guidelines.";
            return;
        }

        const entry = {
            id: Date.now(),
            fullName,
            email,
            role,
            trackChoice,
            goals,
            submittedAt: new Date().toLocaleDateString()
        };

        const updatedSubmissions = [...existingSubmissions, entry];
        localStorage.setItem(STORAGE_KEYS.submissions, JSON.stringify(updatedSubmissions));

        if (countBadge) {
            countBadge.textContent = `Stored local applications: ${updatedSubmissions.length}`;
        }

        feedback.className = "feedback-box feedback-success";
        feedback.style.backgroundColor = "";
        feedback.style.color = "";
        feedback.innerHTML = `
            <p><strong>Application Recorded</strong></p>
            <p>Thank you, ${entry.fullName}. Your interest in <strong>${entry.trackChoice}</strong> as a <strong>${entry.role}</strong> has been saved locally in your browser.</p>
        `;

        form.reset();
    });
}

// Mobile navigation toggle
function initMobileNav() {
    const toggleBtn = document.getElementById("menu-toggle");
    const navList = document.getElementById("primary-nav");

    if (!toggleBtn || !navList) {
        return;
    }

    toggleBtn.addEventListener("click", () => {
        const isOpen = navList.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
}


document.querySelector("#currentyear").textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initTrackFilters();
    renderSavedTracksSummary();
    renderTracks("all");
    initMembershipForm();
});
