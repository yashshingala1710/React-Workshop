# Project Structure: Funfacts React App

This document explains the structure of the **funfacts** React project and the purpose of its main files and folders.

## Root Directory

- **README.md**: Project documentation (this file).
- **eslint.config.js**: ESLint configuration for code linting.
- **index.html**: Main HTML file loaded by Vite.
- **package.json**: Project metadata and dependencies.
- **tsconfig*.json**: TypeScript configuration files.
- **vite.config.ts**: Vite build tool configuration.

## Folders

### public/
Static assets (images, icons, etc.) served directly. Not processed by Vite.

### src/
Source code for the React application:
- **App.tsx**: Main React component.
- **App.css**: Styles for the main component.
- **index.css**: Global styles.
- **main.tsx**: Entry point for the React app.
- **assets/**: Images and other static resources used in the app.

## How it Works
- The app starts from `src/main.tsx`, which renders `App.tsx` into the root element in `index.html`.
- Styles are managed via CSS files in `src/`.
- Static files in `public/` are available at the root URL.

## Scripts
Run these commands from the `funfacts` directory:
- `npm install` – Install dependencies
- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm run preview` – Preview production build

---

For more details, see the comments in each file or ask for specific explanations!