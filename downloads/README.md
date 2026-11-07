# School Site Downloads Directory

Place downloadable PDF documents in this folder for students, parents, and teachers.

### Recommended Files:
- `timetable.pdf` - Weekly class schedule and bell timings.
- `syllabus-matric.pdf` - Sindh Textbook Board curriculum for Grades 9 & 10.
- `admission-form.pdf` - Student enrollment form (fillable or printable).
- `academic-calendar.pdf` - Annual calendar with holidays and examination dates.

### How to link them:
Open `js/script.js` and set the file path inside the `downloads` array in the `SCHOOL` object:
```javascript
downloads: [
    { label: "Class Timetable", file: "downloads/timetable.pdf", description: "Weekly schedule for all grades" },
    { label: "Syllabus (Grades 9–10 Matric)", file: "downloads/syllabus-matric.pdf", description: "Sindh Textbook Board curriculum" },
    { label: "Student Admission Form", file: "downloads/admission-form.pdf", description: "Free enrollment application" },
    { label: "Annual Academic Calendar", file: "downloads/academic-calendar.pdf", description: "Exam dates and holidays" }
]
```
If `file` is left empty (`""`), the button automatically displays "Coming Soon" with a pending status.

