# MERN Assignment 1 Projects

This folder contains two web development projects organized in separate subfolders: a **College Event Registration Page** (HTML, CSS, JavaScript) and a **Student Attendance Cards** application (React — Props and State).

---

## 1. College Event Registration Page (`college-event-registration/`)

### Simple Definition
A responsive **College Event Registration Page** built using **semantic HTML**, **CSS**, and **vanilla JavaScript** across three separate files (`index.html`, `style.css`, `script.js`). It uses Flexbox to center the registration card, applies a mobile media query below `600px`, and validates form submission on the client side using DOM manipulation.

### Key Concepts Covered
- **Semantic HTML:** `<header>` for the fest banner, `<main>` for the registration form, and `<footer>` for the copyright notice.
- **Form Inputs & Labels:** Labeled fields for Full Name, Email, Mobile Number, an Event dropdown (`24-Hour Hackathon`, `Code Sprint`, `UI/UX Design Challenge`, `Tech Quiz`), Year radio buttons (`1st` / `2nd`), and a **Register** button.
- **CSS Layout & Styling:** Flexbox centering, card `padding`, `border-radius`, `background-color`, button hover transition, and a responsive `@media (max-width: 600px)` breakpoint.
- **JavaScript Validation & DOM Feedback:** Uses a `submit` listener to display a red error message if any field is empty, or a green `"Registration successful for <name>"` confirmation message when all fields are completed.

### Folder Structure
```text
college-event-registration/
├── index.html
├── style.css
├── script.js
└── screenshots/
    ├── desktop-output.png
    └── mobile-output.png
```

### How to Run
Open `college-event-registration/index.html` in any modern web browser.

### Output Screenshots

#### Desktop View
![College Event Registration Desktop Output](college-event-registration/screenshots/desktop-output.png)

#### Mobile Responsive View (`@media (max-width: 600px)`)
![College Event Registration Mobile Output](college-event-registration/screenshots/mobile-output.png)

---

## 2. Student Attendance Cards (`student-attendance-cards/`)

### Simple Definition
A **React** application demonstrating **components**, **props**, and the **`useState` hook**. Each `StudentCard` receives student details (`name`, `rollNo`, `course`) as props from `App` and independently manages two pieces of local state: attendance status (`"Absent"` / `"Present"`) and participation `marks` (starting at `0` and prevented from going below `0`).

### Key Concepts Covered
- **Reusable Functional Component (`StudentCard`):** Accepts `name`, `rollNo`, and `course` props and is rendered three times in `App` with different student data.
- **Attendance Toggle State:** Defaults to `"Absent"` (styled in red) and toggles to `"Present"` (styled in green) when clicked.
- **Marks Counter State:** Starts at `0` with `+1` and `-1` buttons, clamping at `0` so marks cannot become negative.

### Folder Structure
```text
student-attendance-cards/
├── index.html
├── package.json
├── vite.config.js
├── screenshots/
│   └── output.png
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    └── components/
        └── StudentCard.jsx
```

### How to Run
```bash
cd student-attendance-cards
npm install
npm run dev
```

### Output Screenshot
![Student Attendance Cards Output](student-attendance-cards/screenshots/output.png)
