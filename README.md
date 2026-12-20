<div align="center">
  <h1>ANACONDA LABS 🏛️</h1>
  <p><strong>Premium High-Performance Architectural Portfolio & Content Management System</strong></p>
  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  </p>
</div>

---

## 🌟 Overview

**ANACONDA LABS** is a modular, high-end architectural platform designed for showcasing complex projects, products, and educational content. It features a professional-grade **Block-Based Admin Editor**, interactive **3D .GLB integration**, a comprehensive **Course Player**, and a persistent local database system.

The application is built upon strict **Clean Code** principles, leveraging an **Object-Oriented** component architecture. We enforce a strict **<200 lines of code** limit per file to guarantee maintainability, high testability, and a world-class developer experience.

---

## 🚀 Key Features

### 🛠️ Professional Admin Dashboard
* **Modular Component Architecture**: All UI elements are broken down into highly reusable, single-responsibility React components.
* **Curriculum Manager**: A powerful editor to build modular courses with sections, video lessons, and interactive markdown.
* **Metadata Editor**: Granular controls for metadata across projects, publications, news, and courses.
* **Data Persistence**: Integrated Express backend utilizing `database.json` for permanent local storage.

### 🧊 Interactive 3D Experience
* **3D Blocks**: Seamlessly embed `.glb` models within project stories using Google's `<model-viewer>`.
* **Split Layouts**: Professional side-by-side comparisons of technical drawings, rich text, and 3D renders.

### 📱 Premium Frontend UI
* **Rich Aesthetics**: A premium dark-mode primary UI featuring glassmorphism, tailored typography, and subtle micro-animations that respond to user interactions.
* **OOP & Clean Code**: Business logic is abstracted into robust custom hooks (e.g., `useCoursePlayer`, `useCurriculumManager`, `useVideoPlayer`) acting as dedicated ViewModels.

---

## 📐 Architecture & Clean Code Standards

This project strictly adheres to enterprise-grade clean code standards:
- **Strict File Size Limits (<200 LOC)**: No single file exceeds 200 lines. Monolithic components are decomposed into logical, atomic sub-components.
- **Separation of Concerns**: State management and complex logic are strictly isolated into custom hooks (`src/hooks`) and service classes (`src/services`).
- **Object-Oriented Principles**: UI Components act purely as presentation layers (Views), while hooks and services handle data mutations and state (ViewModels/Models).

---

## 🛠️ Technical Stack

* **Frontend**: React 18 + Vite + TypeScript
* **Backend**: Node.js + Express (Local API Server)
* **Styling**: Vanilla CSS + TailwindCSS (for utility classes)
* **3D Rendering**: `<model-viewer>` (Google Web Components)
* **Data**: JSON-based persistent storage (`database.json`)

---

## 📂 Project Structure

```text
├── src/
│   ├── components/      # Reusable, atomic UI components (<200 LOC)
│   │   ├── admin/       # Modular dashboard and editor components
│   │   ├── video/       # Video player controls and settings
│   │   └── product/     # E-commerce and portfolio display components
│   ├── pages/           # Main page views (Course Player, Projects, etc.)
│   ├── hooks/           # Abstracted business logic (ViewModels)
│   ├── services/        # Service classes for API and data fetching
│   ├── server/          # Express Backend (Local API)
│   └── App.tsx          # Main routing & application root
├── public/
│   ├── uploads/         # Local storage for uploaded media
│   └── models/          # 3D .GLB assets
├── database.json        # The primary database (Source of Truth)
└── package.json         # Project dependencies & scripts
```

---

## 🏁 Getting Started

### 1. Installation
Clone the repository and install all dependencies:
```bash
npm install
```

### 2. Development Mode
To start both the **Vite** frontend and the **Express** backend simultaneously:
```bash
npm run dev:full
```

### 3. Production Build
To verify type safety and build the production-ready application:
```bash
npm run build
```

### 4. Accessing the Admin Panel
Navigate to the hidden admin page to manage your content:
```text
URL: http://localhost:5173/adminpage
```
*(Note: Use your active development server port, commonly 5173)*

---

## 🧊 3D Content Guide

For the best experience with 3D models:
* **Format**: Always use `.glb` (Binary glTF).
* **Optimization**: Aim for files under 15MB for fast web rendering.
* **Tools**: Use [Poly Haven](https://polyhaven.com/) for PBR textures and [Model-Viewer Editor](https://modelviewer.dev/editor/) for lighting setups.

---

<div align="center">
  <p>Built with precision and aesthetic excellence by the ANACONDA Team.</p>
</div>
# anaconda-lab_com
