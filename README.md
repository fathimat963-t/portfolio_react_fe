# Fathima T. — Developer Portfolio

A responsive personal portfolio for **Fathima T.**, an aspiring MERN Stack Developer. The site uses a dark navy and violet visual theme, animated UI, a Three.js portrait scene, project showcases, and an EmailJS-powered contact form.

- **Live portfolio:** https://lnkd.in/gr3eT8dP
- **GitHub repository:** https://github.com/fathimat963-t/portfolio_react_fe
- **Technical document:** [TECHNICAL_DOCUMENT.md](./TECHNICAL_DOCUMENT.md)

## Features

- Responsive navigation with smooth scrolling and a mobile menu.
- Animated hero introduction and an interactive 3D portrait composition.
- Animated particle background, subtle ambient glows, and glass-style cards.
- About and “Why I Chose Web Development After Mathematics” sections.
- Filterable skill cards with skill-level labels.
- Six project cards with project images, technology tags, and available links.
- Education timeline for Mathematics studies and MERN Stack training.
- Contact details with clickable email/phone links and an EmailJS contact form.
- Reduced-motion support for CSS motion and Framer Motion animations.

## Technology

- React 19 and Vite
- Tailwind CSS 4
- Three.js, React Three Fiber, and Drei
- Framer Motion
- React Icons
- EmailJS Browser SDK

## Requirements

- Node.js compatible with the installed Vite version
- npm
- EmailJS account and configured email service/template to send contact form submissions

## Run locally

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## EmailJS configuration

Copy `.env.example` to `.env` in the project root and fill in the values from your EmailJS account:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template should accept these parameters:

| Template parameter | Form field |
| --- | --- |
| `from_name` | Sender name |
| `from_email` | Sender email |
| `subject` | Message subject |
| `message` | Message body |

Restart the development server after editing `.env`. The form displays a configuration message if the variables are missing, reports sending status, and clears fields only after successful delivery. Do not commit `.env`; provide the same `VITE_` variables through your hosting provider's environment settings when deploying.

## Project structure

```text
public/
  images/                 Profile photo and project illustrations
src/
  components/
    canvas/               Three.js portrait and particle scenes
    layout/               Navbar and footer
    sections/             Hero, About, WhyField, Skills, Projects, Education, Contact
    ui/                   Shared cards, section headings, and loaders
  data/
    portfolioData.js      Personal links, skills, projects, and education
  App.jsx                 Page composition and global background
  index.css               Theme, global styles, and CSS animations
```

## Update portfolio content

- Edit `src/data/portfolioData.js` to update profile information, navigation links, skills, education, and project metadata.
- Replace project illustrations under `public/images/` and update their paths in the project data.
- The hero portrait uses `/images/fathima-profile.jpg`; the navbar avatar uses `/images/navbar-profile.jpg`.
- The CV download expects `public/Fathima_T_CV.pdf`.
- Contact form behavior and direct contact links are in `src/components/sections/Contact.jsx`.

## Validation and production

Run the available checks:

```sh
npm run lint
npm run build
```

Preview a production build locally:

```sh
npm run preview
```
