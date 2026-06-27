# 🎓 SmartLearn AI — Intelligent E-Learning & Assessment Platform

SmartLearn AI is a premium, high-fidelity e-learning platform built to offer personalized learning pathways, detailed assessments, and interactive AI-driven study assistance across multiple technology domains.

---

## 🚀 System Badges

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFDF00)
![Vanilla CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Icons-Lucide-7C3AED?style=for-the-badge)
![Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## 📖 Project Overview

SmartLearn AI targets two primary roles: **Students** and **Admins**. It organizes courses into modules, provides rich text-based learning materials combined with custom conceptual diagrams, runs final examinations, evaluates grading criteria, issues official certificates, and hosts a context-aware AI learning assistant.

### 🌟 Key Features

1. **Expansive Curriculum**: 25 courses across 5 core domains:
   - 🤖 **Artificial Intelligence & ML**
   - 📊 **Data Science**
   - 💻 **Software Engineering**
   - ☁️ **Cloud Computing**
   - 🛡️ **Cybersecurity**
2. **5-Paragraph Academic-Grade Modules**: Detailed study materials for all 125 course modules, containing formal definitions, algorithmic workflows, trade-offs, and future paths.
3. **Module-Specific Concept Diagrams**: 15 distinct high-fidelity visual diagrams mapped to relevant modules (e.g., neural network nodes, SQL Venn joins, serverless pipelines, Git repository workflows).
4. **Interactive 10-Question Assessments**: Formulated final exams with automatic score computation and passing verification.
5. **Dynamic Gold-Foil Certificates**: University-style certificate of completion with customized details, signatures, and PNG image download capabilities.
6. **Smart AI Study Assistant**: Context-aware chatbot that reads the active study material to generate code snippets, mathematical equations, and simple summaries on demand.
7. **Complete Admin Suite**: Dedicated portal to create, modify, publish, and delete courses, view student enrollments, and check feedback ratings.

---

## 📐 System Architecture

The following diagram illustrates the client-side state machine, context providers, local storage synchronization, and components of SmartLearn AI:

```mermaid
graph TD
    A[App Entry - App.jsx] --> B(AppContext Provider - AppContext.jsx)
    B --> C{Authentication Router}
    
    C -->|Unauthenticated| D[Auth Portal - Auth.jsx]
    C -->|Student Role| E[Student Layout]
    C -->|Admin Role| F[Admin Layout]
    
    E --> E1[Student Dashboard]
    E --> E2[Browse Courses - StudentBrowse.jsx]
    E --> E3[Course Learning View - StudentCourseView.jsx]
    
    F --> F1[Admin Dashboard]
    F --> F2[Course Manager - AdminCourseManager.jsx]
    F --> F3[Feedback Review - AdminFeedback.jsx]
    
    E3 --> G[AI Chatbot Assistant]
    E3 --> H[10-Question Final Assessment]
    E3 --> I[Visual Concept Diagram Renderer]
    H -->|Passed| J[Gold-Foil SVG Certificate Modal]
    
    B <--> K[(Browser LocalStorage Cache)]
    K <-->|sl_courses / sl_enrollments / sl_certificates / sl_reviews| B
```

---

## 🛠️ Complete A-Z Tech Stack & Tooling Walkthrough

> [!NOTE]
> **Database & Language Architecture**:
> * **No Python / Java Backend Server Required**: This application is built as a high-fidelity **Client-Side Single Page Application (SPA)**. It manages dynamic data fully client-side, eliminating the setup friction of Python (FastAPI/Flask) or Java (Spring Boot) servers for local deployment.
> * **Database Layers**: 
>   1. **JSON Curriculum Database** (`coursesData.js`): Houses the complete static curriculum dataset (25 courses, 125 modules, 250 exam questions).
>   2. **Browser LocalStorage Database**: Operates as a persistent client-side key-value database storing session information (user profiles, enrollments, certificates, and reviews) across page reloads.

Here is the exhaustive list of all programming languages, databases, libraries, framework components, and build tools used to create SmartLearn AI:

* **AI-Generated Graphic Assets**: High-fidelity concept diagrams (under `/public/images/`) dynamically mapped to modules for visual learner engagement.
* **Browser LocalStorage**: Used as the primary persistence layer to store user profiles, course enrollments, certificate issuances, quiz attempts, and student ratings.
* **Canvas API (HTML5)**: Orchestrated inside the certificate modal to render SVG nodes onto a two-dimensional raster context, converting vector certificates into downloadable PNGs.
* **CSS3 (Vanilla Cascading Style Sheets)**: Implements custom design properties, standard media queries for fully responsive screens, glassmorphic layout tokens, and UI micro-animations.
* **ESLint / Oxlint**: Configured static analysis tools to verify code quality, trace syntax anomalies, and maintain build hygiene.
* **HTML5 (HyperText Markup Language)**: Establishes structural layout semantic elements (`<main>`, `<header>`, `<nav>`, `<svg>`, `<canvas>`) optimized for screen accessibility.
* **JavaScript (ECMAScript 2024+)**: Dictates all functional logic, synchronous state initialization, curriculum expansion, dynamic rating math, and custom regex searches.
* **Lucide React**: Provides lightweight, scale-independent vector icons (e.g. `GraduationCap`, `Award`, `Sparkles`, `Play`) for intuitive navigation indicators.
* **Mermaid.js**: Render engine used inside documentation to generate system architecture graphs, illustrating context routers, and layout layers.
* **Mock Natural Language Processor**: A custom regex and context-matching algorithm running inside `AppContext.jsx` that inspects active learning materials to deliver custom AI chatbot feedback.
* **Node.js (v18+)**: Execute host environment for package builds, course generator expansion scripts, and local developer server execution.
* **npm (Node Package Manager)**: Used for installing and managing external dependencies, compiling client targets, and running scripts.
* **React (v19)**: Main frontend framework using reactive state (`useState`, `useEffect`, `useContext`, `useRef`) to build declarative UI layouts and modular components.
* **React Context API**: Serves as the in-memory global database to propagate state, authentication context, and core methods (`login`, `enroll`, `updateProgress`) down the component tree.
* **SVG Vector Engine**: Generates premium university-style certificate structures with gold-foil seals, customizable names, and authority signatures.
* **Vite (v6)**: Dev server and production builder, compiling resources via fast client bundlers for rapid HMR (Hot Module Replacement) and minified production files.
* **VS Code (Visual Studio Code)**: The integrated development environment (IDE) utilized to author, debug, lint, and manage the codebase.
* **XMLSerializer & Blob URL API**: Used to capture the active state of DOM vector trees, serialize them into raw XML binary streams, and expose them as downloadable browser assets.

---

## 💻 How to Open and Run in VS Code

Follow these straightforward steps to get the project running locally on your computer:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) installed.

### Steps
1. **Open VS Code**: Launch Visual Studio Code.
2. **Open the Project Folder**:
   - Go to `File` -> `Open Folder...`.
   - Select `/Users/rohanramgopal/Desktop/Smart_learn_ai`.
3. **Open the Integrated Terminal**:
   - Press ``Ctrl + ` `` (or `Terminal` -> `New Terminal`).
4. **Open the directory (if not auto-opened)**:
   - Make sure you are in `Smart_learn_ai`.
5. **Install Dependencies**:
   Run the package installation command to pull Vite and React packages:
   ```bash
   npm install
   ```
6. **Start the Development Server**:
   Launch the Vite server:
   ```bash
   npm run dev
   ```
7. **Open the App**:
   Ctrl-click the URL generated in the terminal (usually `http://localhost:5177` or similar) to open it in your browser.

### Credentials for Quick Testing
* **Student Login**:
  - Email: `student@smartlearn.ai`
  - Password: `password123`
* **Admin Login**:
  - Email: `admin@smartlearn.ai`
  - Password: `adminpassword`
