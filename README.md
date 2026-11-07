# Government Boys High School Muhammad Ali Janwari Website

A modern, responsive, and accessible bilingual (English & Sindhi) website designed for **Government Boys High School Muhammad Ali Janwari**, affiliated with the **Education & Literacy Department, Government of Sindh**. Headmaster: **Ghulam Rasool Janwari**.

Optimized for **GitHub Pages** with clean separation of HTML, CSS, and JavaScript.

---

## 📁 Repository Structure

```
school-site/
├── index.html            # Main webpage entry point (GitHub Pages root)
├── .nojekyll             # Prevents GitHub Pages from running Jekyll transformations
├── css/
│   └── style.css         # Modern styling, responsive layout, and dark mode
├── js/
│   └── script.js         # School configuration, DOM binding, and map handler
├── images/               # Image assets (school photos, headmaster photo)
│   └── README.md         # Guide for adding school photographs
├── downloads/            # PDF documents (forms, timetable, syllabus)
│   └── README.md         # Guide for adding PDFs
└── README.md             # Project documentation and deployment guide
```

---

## 📍 Campus Location Coordinates

The campus location is pinned to the verified coordinates:
- **Latitude:** `25.020381012140152`
- **Longitude:** `68.44585236422331`
- **Short Format:** `25.020381, 68.445852`
- **Google Maps Link:** [View Location on Google Maps](https://www.google.com/maps?q=25.020381012140152,68.44585236422331)

Visitors can copy the exact GPS coordinates or click **"Get Directions"** to navigate directly via Google Maps.

---

## ⚙️ How to Customize School Details

All school information is managed in a single file: `js/script.js`. You do **not** need to touch `index.html` to update text, notices, or phone numbers.

Open [js/script.js](file:///home/umar/Projects/school/school-site/js/script.js) and edit the `SCHOOL` object:

```javascript
const SCHOOL = {
    name: "Government Boys High School Muhammad Ali Janwari",
    tagline: "Education & Literacy Department, Government of Sindh",
    address: "Village Muhammad Ali Janwari, Sindh, Pakistan",
    phone: "0300 0000000",
    whatsapp: "920300000000",  // Format: country code + number without '+' or spaces
    hours: "Monday to Friday, 8:00 AM to 1:30 PM",
    headmaster: "Ghulam Rasool Janwari",
    headmasterPhoto: "images/headmaster.jpg",

    // Official School Enrollment & Staffing Metrics
    stats: {
        enrolledStudents: 310,
        currentTeachers: 6,
        govtRatioStandard: 40,
        currentRatio: "52:1"
    },

    // Verified GPS Coordinates
    lat: 25.020381012140152,
    lng: 68.44585236422331,

    // Notice board items
    notices: [ ... ],

    // Teaching Faculty (6 Teachers: 4 PST & 2 JEST)
    faculty: [
        { name: "Ghulam Rasool Janwari", cadre: "PST", badge: "Headmaster", ... },
        { name: "Abdul Rauf Sathio", cadre: "JEST", ... },
        { name: "Asadullah Dal", cadre: "JEST", ... },
        { name: "Mumtaz Ali Janwari", cadre: "PST", ... },
        { name: "Muhammad Hashim Sathio", cadre: "PST", ... },
        { name: "Zeeshan Khwaja", cadre: "PST", ... }
    ],

    // Downloadable PDF files
    downloads: [ ... ],

    // Gallery pictures
    photos: [ ... ]
};
```

---

## 🚀 How to Publish to GitHub Pages

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Organize files and improve design for GBHS Muhammad Ali Janwari site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click **Settings** (top navigation tab).
   - In the left sidebar, click **Pages**.
   - Under **Build and deployment > Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` branch and `/ (root)` folder.
   - Click **Save**.

3. **Visit Your Live Website**:
   Your website will be live in 1–2 minutes at:
   `https://<your-username>.github.io/<your-repo-name>/`

---

## ✨ Features Included

- **Modern Visual Design:** Clean emerald green palette with gold accents reflecting Sindh's rich cultural heritage.
- **Bilingual Sindhi & English Support:** Full RTL support with beautiful typography for Sindhi script.
- **Dynamic Notice Board:** Colored badges for new alerts, exam results, events, and holidays.
- **Interactive Map & Coordinates:** Accurate Google Maps embed with one-click directions and clipboard copy.
- **Lightbox Photo Gallery:** Click-to-enlarge modal for school campus photos.
- **Download Center:** Direct download links for timetable, admission forms, and syllabi.
- **Mobile Responsive & Accessible:** Fluid grid layout, touch-friendly navigation drawer, and ARIA labels.
- **Dark Mode Support:** Automatic system theme detection with a manual toggle switch and persistence.
- **Floating WhatsApp Button:** One-tap messaging for quick inquiries from parents.

