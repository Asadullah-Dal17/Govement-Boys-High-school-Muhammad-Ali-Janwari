/**
 * Government Boys High School Muhammad Ali Janwari - Configuration & Interactivity
 * 
 * Edit the SCHOOL object below to update all information across the site.
 * Compatible with GitHub Pages (pure client-side HTML/CSS/JS).
 */

const SCHOOL = {
    // School Details
    name: "Government Boys High School Muhammad Ali Janwari",
    tagline: "Education & Literacy Department, Government of Sindh",
    address: "Village Muhammad Ali Janwari, Sindh, Pakistan",
    phone: "0300 0000000",
    whatsapp: "920300000000", // Format: country code + number without '+' or spaces (e.g. 923001234567)
    hours: "Monday to Friday, 8:00 AM to 1:30 PM",
    headmaster: "Ghulam Rasool Janwari",
    headmasterPhoto: "", // e.g. "images/headmaster.jpg"

    // Official School Enrollment & Staffing Metrics
    stats: {
        enrolledStudents: 310,
        currentTeachers: 6,
        govtRatioStandard: 40,
        currentRatio: "52:1",
        projectedAdmissions: "Rapid Growth (Upgraded High School)"
    },

    // Accurate GPS Coordinates (Updated as requested)
    lat: 25.020381012140152,
    lng: 68.44585236422331,

    // School Notice Board
    notices: [
        {
            tag: "New",
            type: "badge-new",
            title: "Admissions Open for Grade 1 and Grade 9 (Matric)",
            text: "Free admissions are open for the upcoming session. Parents are requested to visit the school office with the required documents.",
            date: "Current Session"
        },
        {
            tag: "Event",
            type: "badge-event",
            title: "Parent–Teacher Progress Meeting",
            text: "Parents are invited to discuss academic progress, student attendance, and upcoming matric board preparation plans.",
            date: "Next Friday"
        },
        {
            tag: "Results",
            type: "badge-results",
            title: "Annual Examination Results Announced",
            text: "Class-wise result cards have been prepared. Students and guardians can collect report cards directly from the office.",
            date: "Published"
        },
        {
            tag: "Update",
            type: "badge-holiday",
            title: "School Timings & Academic Calendar",
            text: "Classes start promptly at 8:00 AM. Please ensure timely arrival. Official Sindh government holiday alerts will be posted here.",
            date: "Official"
        }
    ],

    // Downloadable Resources & Forms
    // Place PDF files inside the 'downloads/' folder, e.g. file: "downloads/admission-form.pdf"
    downloads: [
        { label: "Class Timetable", file: "", description: "Weekly schedule for all grades" },
        { label: "Syllabus (Grades 9–10 Matric)", file: "", description: "Sindh Textbook Board curriculum" },
        { label: "Student Admission Form", file: "", description: "Free enrollment application" },
        { label: "Annual Academic Calendar", file: "", description: "Exam dates and holidays" }
    ],

    // Photo Gallery
    // Place JPG/PNG files inside the 'images/' folder, e.g. src: "images/building.jpg"
    photos: [
        { src: "", caption: "School Main Campus & Courtyard" },
        { src: "", caption: "Classroom Learning Environment" },
        { src: "", caption: "Morning Assembly & National Anthem" },
        { src: "", caption: "Annual Sports & Physical Activities" },
        { src: "", caption: "Science Lab Demonstrations" },
        { src: "", caption: "Independence Day & Cultural Events" }
    ],

    // Teaching Faculty (6 Dedicated Teachers: 4 PST & 2 JEST)
    faculty: [
        {
            name: "Ghulam Rasool Janwari",
            designation: "Headmaster & Primary School Teacher",
            cadre: "PST",
            badge: "Headmaster",
            badgeClass: "cadre-hm",
            subjects: "School Administration & Primary Classes",
            grade: "Senior Faculty",
            initials: "GJ",
            photo: ""
        },
        {
            name: "Abdul Rauf Sathio",
            designation: "Junior Elementary School Teacher",
            cadre: "JEST",
            badge: "JEST Teacher",
            badgeClass: "cadre-jest",
            subjects: "English, General Science & Mathematics",
            grade: "Secondary & Elementary",
            initials: "ARS",
            photo: ""
        },
        {
            name: "Asadullah Dal",
            designation: "Junior Elementary School Teacher",
            cadre: "JEST",
            badge: "JEST Teacher",
            badgeClass: "cadre-jest",
            subjects: "English, Computer, Mathematics & Social Studies",
            grade: "Secondary & Elementary",
            initials: "AD",
            photo: ""
        },
        {
            name: "Mumtaz Ali Janwari",
            designation: "Primary School Teacher",
            cadre: "PST",
            badge: "PST Teacher",
            badgeClass: "cadre-pst",
            subjects: "Sindhi & Early Mathematics",
            grade: "Primary Section",
            initials: "MJ",
            photo: ""
        },
        {
            name: "Muhammad Hashim Sathio",
            designation: "Primary School Teacher",
            cadre: "PST",
            badge: "PST Teacher",
            badgeClass: "cadre-pst",
            subjects: "General Knowledge & Languages",
            grade: "Primary Section",
            initials: "MHS",
            photo: ""
        },
        {
            name: "Zeeshan Khwaja",
            designation: "Primary School Teacher",
            cadre: "PST",
            badge: "PST Teacher",
            badgeClass: "cadre-pst",
            subjects: "Language Arts, Mathematics & Islamiat",
            grade: "Primary Section",
            initials: "ZK",
            photo: ""
        }
    ],

    // Matric Toppers, Results & Student Achievements
    // Replace or add entries below with real student names, marks, and photos (e.g. photo: "images/topper-1.jpg")
    achievements: [
        {
            title: "Matric Pioneer Cohort",
            category: "Grades 9–10 · BISE Board Prep",
            badge: "Flagship Batch",
            badgeClass: "ach-gold",
            meta: "Science & Humanities Groups",
            summary: "Our first village High School students preparing for Secondary School Certificate (Matric) examinations right here in Muhammad Ali Janwari.",
            initials: "SSC",
            photo: ""
        },
        {
            title: "Middle Section Merit Roll",
            category: "Grades 6–8 · Annual Exams",
            badge: "Top Performers",
            badgeClass: "ach-emerald",
            meta: "Elementary Annual Results",
            summary: "Honoring top position holders in General Science, Mathematics, English, and Sindhi across middle classes.",
            initials: "6–8",
            photo: ""
        },
        {
            title: "Primary Section Achievers",
            category: "Grades 1–5 · Foundation",
            badge: "Merit List",
            badgeClass: "ach-emerald",
            meta: "Early Literacy & Numeracy",
            summary: "Celebrating young learners achieving top marks in reading, writing, arithmetic, and 100% attendance.",
            initials: "1–5",
            photo: ""
        },
        {
            title: "Co-Curricular & Sports Stars",
            category: "Campus Activities & Events",
            badge: "All-Rounders",
            badgeClass: "ach-blue",
            meta: "Speeches, Science & Athletics",
            summary: "Recognizing students excelling in morning assembly speeches, science demonstrations, and annual sports competitions.",
            initials: "★",
            photo: ""
        }
    ]
};

// Application Logic
document.addEventListener("DOMContentLoaded", () => {
    // 1. Data Binding for static placeholders
    document.title = SCHOOL.name + " - Sindh Education";

    document.querySelectorAll("[data-bind]").forEach(el => {
        const key = el.getAttribute("data-bind");
        if (SCHOOL[key]) {
            el.textContent = SCHOOL[key];
        }
    });

    // 2. Map and Location Links Setup
    const coords = `${SCHOOL.lat},${SCHOOL.lng}`;
    const displayCoords = `${SCHOOL.lat.toFixed(6)}, ${SCHOOL.lng.toFixed(6)}`;

    // Display coordinates in contact section
    const coordEl = document.getElementById("coordsDisplay");
    if (coordEl) coordEl.textContent = displayCoords;

    const links = {
        wa: `https://wa.me/${SCHOOL.whatsapp}`,
        maps: `https://www.google.com/maps/search/?api=1&query=${coords}`,
        dir: `https://www.google.com/maps/dir/?api=1&destination=${coords}`
    };

    document.querySelectorAll("[data-href]").forEach(a => {
        const linkKey = a.getAttribute("data-href");
        if (links[linkKey]) {
            a.href = links[linkKey];
        }
    });

    // Setup Google Maps Embed
    const mapFrame = document.getElementById("mapFrame");
    if (mapFrame) {
        mapFrame.src = `https://www.google.com/maps?q=${coords}&z=16&output=embed`;
    }

    // 3. Render Notice Board
    const board = document.getElementById("board");
    if (board && SCHOOL.notices.length) {
        board.innerHTML = "";
        SCHOOL.notices.forEach(n => {
            const article = document.createElement("article");
            article.className = "note-card";
            article.innerHTML = `
                <div class="note-badge ${n.type || 'badge-new'}">${n.tag}</div>
                <div class="note-body">
                    <div class="note-header">
                        <h3 class="note-title">${n.title}</h3>
                        ${n.date ? `<span class="note-date">${n.date}</span>` : ""}
                    </div>
                    <p class="note-desc">${n.text}</p>
                </div>
            `;
            board.appendChild(article);
        });
    }

    // 4. Render Downloads
    const dlContainer = document.getElementById("downloads");
    if (dlContainer && SCHOOL.downloads.length) {
        dlContainer.innerHTML = "";
        SCHOOL.downloads.forEach(d => {
            const hasFile = Boolean(d.file);
            const card = document.createElement(hasFile ? "a" : "div");
            card.className = `dl-card ${hasFile ? "has-file" : "is-pending"}`;
            if (hasFile) {
                card.href = d.file;
                card.setAttribute("download", "");
                card.setAttribute("target", "_blank");
                card.setAttribute("rel", "noopener");
            }
            card.innerHTML = `
                <div class="dl-icon">
                    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="12" y1="18" x2="12" y2="12"></line>
                        <polyline points="9 15 12 18 15 15"></polyline>
                    </svg>
                </div>
                <div class="dl-info">
                    <span class="dl-title">${d.label}</span>
                    <span class="dl-sub">${d.description || (hasFile ? "PDF Document" : "Coming Soon")}</span>
                </div>
                <span class="dl-action">${hasFile ? "Download" : "Pending"}</span>
            `;
            dlContainer.appendChild(card);
        });
    }

    // 5. Render Gallery
    const gal = document.getElementById("gal");
    if (gal && SCHOOL.photos.length) {
        const galIcons = [
            `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
            `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`,
            `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>`,
            `<circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>`,
            `<path d="M9 3h6"/><path d="M10 3v5l-4.5 9A2 2 0 0 0 7.3 20h9.4a2 2 0 0 0 1.8-3L14 8V3"/>`,
            `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`
        ];
        gal.innerHTML = "";
        SCHOOL.photos.forEach((ph, idx) => {
            const fig = document.createElement("figure");
            fig.className = `shot ${ph.src ? "has" : "placeholder"} ${idx === 0 ? "featured" : ""}`;

            if (ph.src) {
                fig.innerHTML = `
                    <img src="${ph.src}" alt="${ph.caption}" loading="lazy">
                    <figcaption>
                        <span>${ph.caption}</span>
                        <svg class="ico zoom-ico" viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                    </figcaption>
                `;
                fig.addEventListener("click", () => openLightbox(ph.src, ph.caption));
            } else {
                const iconPath = galIcons[idx % galIcons.length];
                fig.innerHTML = `
                    <div class="placeholder-box">
                        <span class="placeholder-badge">
                            <svg class="ico placeholder-ico" viewBox="0 0 24 24" aria-hidden="true">${iconPath}</svg>
                        </span>
                        <span class="placeholder-caption">${ph.caption}</span>
                        <small class="placeholder-hint">Campus Archive · Photo Coming Soon</small>
                    </div>
                `;
            }
            gal.appendChild(fig);
        });
    }

    // 6. Headmaster Photo
    const hp = document.getElementById("hmPhoto");
    if (hp) {
        if (SCHOOL.headmasterPhoto) {
            hp.innerHTML = `<img src="${SCHOOL.headmasterPhoto}" alt="${SCHOOL.headmaster}" loading="lazy">`;
            hp.classList.add("has-photo");
        } else {
            hp.innerHTML = `
                <div class="hm-fallback">
                    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span>${SCHOOL.headmaster}</span>
                    <small>Headmaster Office</small>
                </div>
            `;
        }
    }

    // 7. Render Faculty & Staff
    renderFaculty("ALL");
    initFacultyFilters();

    // 8. Render Student Results & Honor Roll
    renderAchievements();

    // 9. Mobile Navigation Toggle
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            menuBtn.classList.toggle("is-active", isOpen);
        });

        // Close nav on click of any link
        navLinks.addEventListener("click", (e) => {
            if (e.target.tagName === "A") {
                navLinks.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.classList.remove("is-active");
            }
        });

        // Close on clicking outside
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuBtn.contains(e.target) && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.classList.remove("is-active");
            }
        });
    }

    // 8. Copy Phone Button
    const copyPhoneBtn = document.getElementById("copyBtn");
    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener("click", () => {
            const phoneText = document.getElementById("ph").textContent.trim();
            copyToClipboard(phoneText, copyPhoneBtn, "Copied!", "Copy");
        });
    }

    // 9. Copy Coordinates Button
    const copyCoordsBtn = document.getElementById("copyCoordsBtn");
    if (copyCoordsBtn) {
        copyCoordsBtn.addEventListener("click", () => {
            const coordText = `${SCHOOL.lat}, ${SCHOOL.lng}`;
            copyToClipboard(coordText, copyCoordsBtn, "Coordinates Copied!", "Copy GPS");
        });
    }

    // 10. High-Tech Map HUD Controls
    initMapHud(coords);

    // 11. Dark / Light Mode Toggle with Persistence
    initThemeToggle();

    // 12. Lightbox Modal Initializer
    initLightbox();

    // 13. Active Navigation Highlight on Scroll
    initScrollSpy();

    // 14. Subtle Scroll-Reveal Animations & Mobile Accordion Defaults
    initScrollReveal();
    initMobileAccordions();
});

// Helper: Copy text to clipboard with UI feedback
function copyToClipboard(text, button, successMsg, resetMsg) {
    if (!navigator.clipboard) {
        // Fallback for older browsers
        const temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showBtnFeedback(button, successMsg, resetMsg);
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => showBtnFeedback(button, successMsg, resetMsg))
        .catch(err => console.error("Could not copy:", err));
}

function showBtnFeedback(btn, successText, originalText) {
    const original = btn.textContent;
    btn.textContent = successText;
    btn.classList.add("copied");
    setTimeout(() => {
        btn.textContent = originalText || original;
        btn.classList.remove("copied");
    }, 2000);
}

// Lightbox Modal
let lightboxEl = null;

function initLightbox() {
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lightbox-modal";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-hidden", "true");
    lightboxEl.innerHTML = `
        <div class="lightbox-overlay"></div>
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Close image">&times;</button>
            <img class="lightbox-img" src="" alt="">
            <p class="lightbox-caption"></p>
        </div>
    `;
    document.body.appendChild(lightboxEl);

    const closeBtn = lightboxEl.querySelector(".lightbox-close");
    const overlay = lightboxEl.querySelector(".lightbox-overlay");

    const close = () => {
        lightboxEl.classList.remove("active");
        lightboxEl.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightboxEl.classList.contains("active")) {
            close();
        }
    });
}

function openLightbox(src, caption) {
    if (!lightboxEl) return;
    const img = lightboxEl.querySelector(".lightbox-img");
    const cap = lightboxEl.querySelector(".lightbox-caption");
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    lightboxEl.classList.add("active");
    lightboxEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

// Teaching Faculty Rendering & Filters
function renderFaculty(filter = "ALL") {
    const grid = document.getElementById("facultyGrid");
    if (!grid || !SCHOOL.faculty) return;

    grid.innerHTML = "";
    const list = filter === "ALL"
        ? SCHOOL.faculty
        : SCHOOL.faculty.filter(t => t.cadre === filter);

    list.forEach(t => {
        const card = document.createElement("article");
        card.className = "teacher-card";
        card.innerHTML = `
            <div class="teacher-top">
                <div class="teacher-avatar-box">
                    ${t.photo ? `<img src="${t.photo}" alt="${t.name}" loading="lazy">` : `<span class="teacher-initials">${t.initials}</span>`}
                </div>
                <span class="cadre-badge ${t.badgeClass}">${t.badge}</span>
            </div>
            <h3 class="teacher-name">${t.name}</h3>
            <p class="teacher-role">${t.designation} (${t.cadre})</p>
            <div class="teacher-subjects">
                <svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                <span>${t.subjects}</span>
            </div>
            <div class="teacher-footer">
                <span>${t.grade}</span>
                <span class="verified-tag">
                    <svg class="ico" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>Govt. Verified</span>
                </span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function initFacultyFilters() {
    const pills = document.querySelectorAll(".faculty-pill");
    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            const filter = pill.getAttribute("data-filter");
            renderFaculty(filter);
        });
    });
}

// Student Results & Honor Roll Rendering
function renderAchievements() {
    const grid = document.getElementById("honorRoll");
    if (!grid || !SCHOOL.achievements) return;

    grid.innerHTML = "";
    SCHOOL.achievements.forEach(item => {
        const card = document.createElement("article");
        card.className = "honor-card";
        card.innerHTML = `
            <div class="honor-top">
                <div class="honor-avatar">
                    ${item.photo ? `<img src="${item.photo}" alt="${item.title}" loading="lazy">` : `<span class="honor-initials">${item.initials}</span>`}
                </div>
                <span class="honor-badge ${item.badgeClass || 'ach-emerald'}">${item.badge}</span>
            </div>
            <h3 class="honor-title">${item.title}</h3>
            <p class="honor-category">${item.category}</p>
            <p class="honor-summary">${item.summary}</p>
            <div class="honor-footer">
                <span>${item.meta}</span>
                <span class="honor-seal">
                    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    <span>Merit Record</span>
                </span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// High-Tech Map HUD Controls (Satellite View & Share Location)
function initMapHud(coords) {
    const mapFrame = document.getElementById("mapFrame");
    const viewToggleBtn = document.getElementById("mapViewToggle");
    let isSatellite = false;

    if (viewToggleBtn && mapFrame) {
        viewToggleBtn.addEventListener("click", () => {
            isSatellite = !isSatellite;
            const mode = isSatellite ? "&t=k" : "";
            mapFrame.src = `https://www.google.com/maps?q=${coords}${mode}&z=16&output=embed`;
            viewToggleBtn.classList.toggle("active", isSatellite);
            viewToggleBtn.innerHTML = isSatellite
                ? `<svg class="ico" viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg><span>Roadmap View</span>`
                : `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span>Satellite View</span>`;
        });
    }

    const shareLocBtn = document.getElementById("shareLocationBtn");
    if (shareLocBtn) {
        shareLocBtn.addEventListener("click", () => {
            const shareText = encodeURIComponent(`Exact campus location for ${SCHOOL.name}:\nhttps://www.google.com/maps?q=${coords}`);
            window.open(`https://wa.me/?text=${shareText}`, "_blank", "noopener");
        });
    }
}

// Theme Toggle
function initThemeToggle() {
    const themeBtn = document.getElementById("themeToggle");
    if (!themeBtn) return;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("ghs_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
        updateThemeBtn(themeBtn, savedTheme);
    } else if (prefersDark) {
        document.documentElement.setAttribute("data-theme", "dark");
        updateThemeBtn(themeBtn, "dark");
    }

    themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("ghs_theme", next);
        updateThemeBtn(themeBtn, next);
    });
}

function updateThemeBtn(btn, theme) {
    const isDark = theme === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.innerHTML = isDark
        ? `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// Scrollspy for active nav links
function initScrollSpy() {
    const sections = document.querySelectorAll("section[id], div[id='top']");
    const navLinks = document.querySelectorAll("nav.links a[href^='#']");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(link => {
                    const href = link.getAttribute("href").replace("#", "");
                    if (href === id) {
                        link.classList.add("active");
                    } else {
                        link.classList.remove("active");
                    }
                });
            }
        });
    }, {
        rootMargin: "-20% 0px -70% 0px"
    });

    sections.forEach(s => observer.observe(s));
}

// Subtle Scroll-Reveal Animations
function initScrollReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
        ".tile, .construction-visual, .construction-card, .teacher-card, .stat-tile, .level, .ach-highlight-card, .honor-card, .step, .note-card, .dl-card, .msg, .staffing-analytics-card, .contact-card, .map-hud-card"
    );

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
    });

    targets.forEach((el, idx) => {
        el.classList.add("reveal-item");
        el.style.transitionDelay = `${(idx % 4) * 55}ms`;
        observer.observe(el);
    });
}

// Keep Admissions Checklist collapsed by default on compact mobile screens
function initMobileAccordions() {
    if (window.innerWidth <= 768) {
        document.querySelectorAll(".docs-accordion").forEach(d => {
            d.removeAttribute("open");
        });
    }
}


