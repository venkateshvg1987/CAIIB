# CAIIB Exam Prep Tracker & Study Matrix

A modern, high-performance, premium study tracker and interactive Mock Viva (interview) application designed specifically for **CAIIB aspirants**. Built using a sleek, responsive Ivory Theme with elegant glassmorphism, it tracks preparation progress, estimates remaining study load, and administers interactive simulated mock tests.

## 🚀 Key Features

* **Light Ivory Dashboard:** A modern light theme with warm sienna highlights, radial gradients, and clean typography.
* **Granular Study Checklist:** Track syllabus progress at the individual sub-topic level (integrated checkbox states).
* **Smart Progress Metrics:** Automatically calculates overall syllabus completion percentages and remaining study load hours dynamically.
* **500 Unique Questions Database:** Populated with 100% unique, calculation-rich, non-repeating questions (100 per subject, 25 per module) covering ABM, BFM, ABFM, BRBL, and Electives.
* **Dynamic Mock Viva Arena:** 
  * **Module Tests:** 25 questions with a 25-minute active countdown timer.
  * **All-Module Tests:** 100 questions with a 100-minute active countdown timer.
  * **Navigation:** Back/Next/Finish controls with state persistence for selected answers.
  * **Grading Review Sheet:** Comprehensive exam breakdown displaying correct answers, your chosen answers, and examiner feedback.
* **Reference Material Viewer:** Built-in dashboard integration for reading syllabus and practice PDFs.
* **Local Persistence:** Progress and mock interview scores history are saved directly to your browser's `localStorage` (no database configuration required).

---

## 📂 Project Structure

```text
├── index.html            # Main Single-Page Application (SPA)
├── syllabus.js           # Core CAIIB syllabus datasets (compulsory and electives)
├── questions.js          # Compiled database of 500 unique practice questions
├── generate_questions.js # Node.js script to dynamically generate the questions
├── server.js             # Lightweight development server with cache-busting headers
├── .gitignore            # Git exclusion rules (prevents node_modules/ upload)
├── README.md             # Project documentation and guide
└── reference_materials/  # Folder containing syllabus and practice question PDFs
```

---

## 🛠️ Local Development Setup

To run the application locally on your machine, follow these instructions:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Steps:
1. **Clone the Repository:**
   ```bash
   git clone https://github.com/venkateshvg1987/CAIIB.git
   cd CAIIB
   ```

2. **Generate the Questions Database:**
   Ensure the database is compiled and ready:
   ```bash
   node generate_questions.js
   ```

3. **Start the Development Server:**
   Launch the lightweight Node server:
   ```bash
   node server.js
   ```

4. **Open in Browser:**
   Navigate to `http://localhost:8000/` in your web browser.

---

## 🌐 Deploying to Netlify

This application is purely static (HTML, CSS, and client-side JS), making it lightweight and cheap to host. You can host it for free on **Netlify**:

1. Log in to [app.netlify.com](https://app.netlify.com/) using your GitHub account.
2. Click **Add new site** -> **Import an existing project**.
3. Choose **GitHub** and authorize the integration.
4. Select your **`CAIIB`** repository.
5. In the Build & Deploy settings:
   * **Build command:** *(Leave blank)*
   * **Publish directory:** `.` (or root `/`)
6. Click **Deploy CAIIB**. Netlify will host the site and provide a live URL in seconds.

---

## 🔒 Security Gate Credentials
The application is preconfigured with a simple gateway password. If challenged:
* **Username:** `caiib_prep`
* **Password:** `Pass_June2026!`
