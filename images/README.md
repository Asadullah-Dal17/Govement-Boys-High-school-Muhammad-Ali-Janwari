# School Site Images Directory

Place your school photos and images in this folder.

### Recommended Files:
- `headmaster.jpg` - Headmaster Ghulam Rasool Janwari's portrait photograph (300x400 px).
- Teacher photos (e.g. `teacher-abdul-rauf.jpg`, `teacher-mumtaz.jpg`, etc.) can be placed here and linked in `SCHOOL.faculty` in `js/script.js`.
- `building.jpg` - School main campus & courtyard.
- `classroom.jpg` - Students studying inside classrooms.
- `assembly.jpg` - Morning assembly and flag-hoisting ceremony.
- `sports.jpg` - Sports day, cricket, or physical training activities.
- `science.jpg` - Science laboratory activities and practical experiments.
- `annual.jpg` - Annual function, prize distribution, or cultural day.

### How to link them:
Open `js/script.js` and set the file path inside the `SCHOOL` configuration:
```javascript
headmasterPhoto: "images/headmaster.jpg",
photos: [
    { src: "images/building.jpg", caption: "School Main Campus & Courtyard" },
    { src: "images/classroom.jpg", caption: "Classroom Learning Environment" },
    ...
]
```
If an image is left empty (`""`), the site automatically displays a clean educational placeholder card.

