# Developer Portfolio - Nithesh Velmurugan

A modern, highly responsive, and dynamic developer portfolio built using React, Vite, Framer Motion, and custom CSS. The portfolio content is completely decoupled and configured dynamically from a JSON data source, including a dynamically calculated years of experience field.

## 🚀 Live Demo
The application is hosted on GitHub Pages: [https://nithesh-dev.github.io/about](https://nithesh-dev.github.io/about)

---

## 🛠️ Tech Stack & Features
- **Frontend Framework:** React (v18)
- **Build Tool & Dev Server:** Vite
- **Animations:** Framer Motion (for smooth slide-in, fade-in, and hover animations)
- **Iconography:** Lucide React
- **Design System:** Custom premium CSS featuring glassmorphism, glowing gradients, responsive grid layouts, and active interactive elements.
- **Dynamic Summary:** The years of experience in the summary is dynamically calculated in real-time based on the professional career start date of **June 1, 2021**.

---

## 📂 Project Structure
```text
portfolio/
├── package.json         # Project configuration, scripts, and dependencies
├── vite.config.js       # Vite build configurations
├── index.html           # Main HTML entry point
├── scripts/
│   └── gh-pages-before-add.cjs  # Helper script to disable hooks before deployment
└── src/
    ├── main.jsx         # React application entry point
    ├── App.jsx          # Core UI structure and layout logic
    ├── index.css        # Custom CSS variables, animations, and typography
    └── data/
        └── resume.json  # Decoupled data source containing profile and experiences
```

---

## 💻 Local Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (Node 18+ is recommended).

### 2. Install Dependencies
Clone the repository and install the npm packages:
```bash
npm install
```

### 3. Run the Development Server
Start the local server with hot module replacement (HMR):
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

## 🚢 Deployment to GitHub Pages

The project is configured to automatically build and deploy to GitHub Pages using the `gh-pages` utility.

### Prerequisite Configuration
1. **Repository Settings**: Ensure your local repository is connected to the correct remote GitHub repository:
   ```bash
   git remote -v
   ```
2. **Package Homepage**: The `homepage` field in `package.json` must match your deployment URL:
   ```json
   "homepage": "https://nithesh-dev.github.io/about"
   ```

### Step-by-Step Deployment Instructions

To build and deploy the latest version of your portfolio, follow these steps:

#### Step 1: Run the Deploy Command
In the root directory of your project, run:
```bash
npm run deploy
```

**What this command does under the hood:**
1. Runs the `predeploy` hook: `npm run build` to compile the optimized React assets into the `dist/` directory.
2. Invokes `gh-pages`: Pushes the contents of the `dist/` folder to the `gh-pages` branch on your remote GitHub repository, using the custom script `./scripts/gh-pages-before-add.cjs` to bypass any git hooks that could block the deployment upload.

#### Step 2: Configure GitHub Pages Settings (First-time Setup Only)
If this is the first time you are deploying, or you need to verify the page status:
1. Go to your repository on GitHub.
2. Click on **Settings** (top navigation bar).
3. Scroll down or select **Pages** from the left-hand sidebar menu.
4. Under **Build and deployment**:
   - **Source**: Select **Deploy from a branch**.
   - **Branch**: Set to `gh-pages` and folder `/ (root)`.
5. Click **Save**.
6. GitHub will take 1–2 minutes to build and serve the application. Once done, the live link will be shown at the top of the Pages section.
