# GalleryApp 📸

A modern, responsive, and aesthetically pleasing image gallery application built with **React 19**, **Tailwind CSS v4**, and **React Router DOM v7**. The application fetches dynamic data from the public **Lorem Picsum API** using **Axios** and displays images in an elegant grid layout with fully functional pagination.

---

## 🚀 Features

- **Dynamic Data Fetching:** Automatically retrieves high-quality photography from the Lorem Picsum API.
- **Client-side Routing:** Fast, seamless navigation across multiple pages using React Router DOM.
- **Pagination:** Smart Next/Prev navigation controls to browse page-by-page.
- **Responsive Layout:** Adaptive design built using Tailwind CSS v4 that looks stunning on mobile, tablet, and desktop screens.
- **Interactive Cards:** Hover states and quick links to open the original high-resolution photos.
- **Clean Structure:** Well-organized folder layout splitting concerns into reusable routes, pages, and components.

---

## 🛠️ Tech Stack

- **Core:** [React 19](https://react.dev/)
- **Bundler:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **HTTP Client:** [Axios](https://axios-http.com/)

---

## 📁 Folder Structure

```text
12-Gallery/
├── public/              # Static assets
├── src/
│   ├── assets/          # Project assets
│   ├── Pages/           # Application views/routes
│   │   ├── Home.jsx     # Landing page introducing the app
│   │   ├── Gallery.jsx  # Image grid with Picsum API integration and pagination
│   │   ├── About.jsx    # Project overview and key features
│   │   └── Contact.jsx  # Contact/feedback page (UI Demonstration)
│   ├── App.jsx          # Root component
│   ├── index.css        # Global CSS stylesheet (Tailwind imports)
│   └── main.jsx         # App entrypoint and Routing setup
├── package.json         # Dependency manifest
├── vite.config.js       # Vite configuration
└── eslint.config.js     # Linter configuration
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone https://github.com/Faizan-Fr-Dev/GalleryApp.git
cd GalleryApp
```

### 2. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open your browser and navigate to the address shown in your terminal (typically `http://localhost:5173`).

### 4. Build for Production
To generate a production-ready build in the `dist` folder:
```bash
npm run build
```

---

## ✍️ Author

- **Muhammad Faizan**
- **GitHub:** [@Faizan-Fr-Dev](https://github.com/Faizan-Fr-Dev)
- **Email:** [bfaizi877@gmail.com](mailto:bfaizi877@gmail.com)
