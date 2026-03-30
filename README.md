🚀 Aditya Srivastava — Portfolio

A premium, interactive 3D portfolio website built with **React**, **Three.js**, and **GSAP** — featuring smooth scroll-driven animations, an animated 3D character, and a sleek monochrome design.

🔗 **Live Preview**: _[Coming Soon]_

---

## ✨ Features

- **Interactive 3D Character** — Rendered with React Three Fiber & Drei, with mouse-tracking and idle animations
- **Scroll-Driven Animations** — Powered by GSAP ScrollTrigger for buttery-smooth section transitions
- **Monochrome Design** — Clean black & white aesthetic with sharp typography
- **Responsive Layout** — Fully optimized for desktop, tablet, and mobile
- **Custom Cursor** — A dynamic cursor that reacts to interactive elements
- **Tech Stack Marquee** — Scrolling showcase of skills and technologies
- **Career Timeline** — Visual timeline of education and work experience
- **Contact Section** — Direct links to email, phone, and social profiles

---

## 🛠️ Tech Stack

| Category       | Technologies                                      |
| -------------- | ------------------------------------------------- |
| **Frontend**   | React 18, TypeScript, Vite                        |
| **3D Engine**  | Three.js, React Three Fiber, Drei, Rapier Physics |
| **Animations** | GSAP, ScrollTrigger                               |
| **Styling**    | Vanilla CSS, Custom Cursor                        |
| **Icons**      | React Icons                                       |
| **Deployment** | Vercel (with Analytics)                           |

---

## 📁 Project Structure

```
├── public/
│   ├── draco/              # Draco decoder for compressed 3D models
│   ├── images/             # Tech stack logos & project images
│   └── models/             # 3D character model & environment HDR
├── src/
│   ├── components/
│   │   ├── Character/      # 3D character scene, lighting, animations
│   │   ├── styles/         # Component-level CSS files
│   │   ├── utils/          # GSAP scroll utilities & text splitting
│   │   ├── Landing.tsx     # Hero section
│   │   ├── About.tsx       # About me section
│   │   ├── WhatIDo.tsx     # Skills & services
│   │   ├── Career.tsx      # Career timeline
│   │   ├── Work.tsx        # Projects showcase
│   │   ├── TechStack.tsx   # Tech marquee
│   │   └── Contact.tsx     # Contact & socials
│   ├── context/            # Loading state provider
│   ├── data/               # 3D character bone data
│   ├── App.tsx             # Root app component
│   └── main.tsx            # Entry point
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/Aditya29-22/portfolio-maker.git

# Navigate into the project
cd portfolio-maker

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📬 Contact

- **Email**: [Aditya.srivastava.cs27@iilm.edu](mailto:Aditya.srivastava.cs27@iilm.edu)
- **LinkedIn**: [Aditya Srivastava](https://www.linkedin.com/in/aditya-srivastava-040a36289)
- **GitHub**: [Aditya29-22](https://github.com/Aditya29-22)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">Designed & Developed by <strong>Aditya Srivastava</strong></p>
