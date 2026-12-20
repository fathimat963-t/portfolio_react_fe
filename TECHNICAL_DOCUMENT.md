# Fathima T. Portfolio - Technical Document

## 1. Project Overview

This project is a responsive, single-page developer portfolio for Fathima T. It presents the owner's professional profile, technical skills, education, featured projects, and contact options. The interface combines a dark navy and violet design system with Framer Motion animations and React Three Fiber/WebGL visual components.

- **Live application:** https://lnkd.in/gr3eT8dP
- **Source repository:** https://github.com/fathimat963-t/portfolio_react_fe
- **Application type:** Static single-page application (SPA)
- **Primary audience:** Recruiters, hiring managers, developers, and potential collaborators

## 2. Objectives

- Present personal, educational, and professional information clearly.
- Showcase selected MERN and frontend projects with live demos and source links.
- Provide direct email, phone, GitHub, LinkedIn, and downloadable CV access.
- Use responsive layouts and accessible interactions across desktop and mobile devices.
- Add visual depth without blocking the primary content or preventing fallback rendering.

## 3. Technology Stack

| Area | Technology | Purpose |
| --- | --- | --- |
| UI library | React 19 | Component-based user interface |
| Build tool | Vite 8 | Development server, bundling, and production builds |
| Styling | Tailwind CSS 4 | Utility-first responsive styling |
| Custom CSS | `src/index.css`, `src/App.css` | Themes, animations, navigation glass effects, and global styles |
| Animation | Framer Motion | Section transitions, navigation, cards, carousel, and hover effects |
| 3D rendering | Three.js | WebGL scenes and geometries |
| React 3D integration | React Three Fiber | React rendering lifecycle for Three.js |
| Three.js helpers | Drei | Texture and geometry helpers |
| Icons | React Icons | Social, technology, and interface icons |
| Contact delivery | EmailJS Browser SDK | Client-side contact form submission |
| Deployment | Static web hosting | Hosts the generated `dist` directory |

## 4. System Architecture

```text
Browser
  |
  | Loads static assets
  v
React SPA (Vite)
  |-- Central portfolio data
  |-- Section components
  |-- Animation components
  |-- Lazy-loaded 3D scenes
  |
  +-- EmailJS SDK --> EmailJS service --> Configured email destination
```

The application has no custom backend or database. React renders the complete interface from static data and public assets. The only external runtime integration is EmailJS for contact-form delivery.

## 5. Source Structure

```text
public/
  Fathima_T_CV.pdf
  favicon.svg
  icons.svg
  images/
    Profile and project images

src/
  assets/
    Project images and source assets
  components/
    canvas/
      3D scenes and WebGL error boundary
    layout/
      Navbar and footer
    sections/
      Portfolio page sections
    ui/
      Shared loaders, cards, and headings
  data/
    portfolioData.js
  App.jsx
  App.css
  index.css
  main.jsx

.env.example
vite.config.js
eslint.config.js
package.json
README.md
TECHNICAL_DOCUMENT.md
```

## 6. Application Structure

### 6.1 Entry Point

`src/main.jsx` creates the React root, imports global styles, enables `StrictMode`, and renders `App`.

### 6.2 Page Composition

`src/App.jsx` composes the portfolio sections:

1. Fixed navigation
2. Hero
3. About
4. Why This Field
5. Skills
6. Projects
7. Education
8. Contact
9. Footer

The app also mounts a lazy-loaded particle starfield and ambient background glows.

### 6.3 Centralized Portfolio Data

`src/data/portfolioData.js` stores profile information, navigation links, about highlights, skill categories, skill metadata, projects, and education. Component-specific UI remains in components, while reusable content data is kept in this module.

This separation allows content updates without changing page structure.

## 7. Navigation and Responsive Behavior

The navigation component:

- Tracks scroll position.
- Determines the active section.
- Updates the fixed navigation style after scrolling.
- Provides smooth scrolling to page sections.
- Uses a responsive mobile drawer.
- Keeps active-section state synchronized with navigation clicks.

The interface uses Tailwind responsive breakpoints and custom CSS for mobile, tablet, and desktop layouts.

## 8. 3D and Visual Components

### 8.1 Hero Portrait

The hero loads `PortraitScene` lazily. It uses React Three Fiber to render:

- A framed portrait plane.
- Metallic frame materials.
- Animated rig movement.
- Ambient and directional lighting.
- A generated texture crop from the profile image.

The component provides an HTML portrait fallback if WebGL rendering fails.

### 8.2 Particle Background

`ParticleBackground` renders a fixed Three.js canvas containing deterministic 560-point star particles and an ambient rotating ring. Mouse movement changes the field rotation subtly.

The canvas limits pixel ratio and uses low-power rendering settings to reduce GPU cost.

### 8.3 Error Handling

`CanvasErrorBoundary` prevents WebGL failures from crashing the React application. It renders `null` for the particle background or the static portrait image fallback where supplied.

### 8.4 Motion Preferences

Framer Motion is configured with `reducedMotion="user"`. Layout-level CSS also supports reduced-motion behavior. 3D and animated components remain progressive enhancements rather than required application dependencies.

## 9. Projects Component

The projects section contains a carousel of six portfolio projects. It supports:

- Previous and next controls.
- Direct slide selection.
- Left/right keyboard navigation.
- Drag/swipe navigation.
- Animated enter and exit transitions.
- 3D card tilt based on pointer movement.
- Live demo, GitHub, and LinkedIn links.
- "Coming soon" status behavior for missing links.

Project data includes title, subtitle, description, image, technologies, demo URL, GitHub URL, LinkedIn post URL, and visual accent styles.

## 10. Contact and EmailJS Flow

The contact form collects:

| Template field | Form field | Required |
| --- | --- | --- |
| `from_name` | Sender name | Yes |
| `from_email` | Sender email | Yes |
| `subject` | Subject | Yes |
| `message` | Message | Yes |

### Submission Flow

```text
User input
  -> Browser validation
  -> Required-field validation
  -> Environment variable check
  -> EmailJS sendForm()
  -> Success status and form reset
     or
  -> Error status
```

The submission lock prevents duplicate sends while an asynchronous request is active. Configuration and delivery failures are shown in an accessible status banner.

Direct contact options are also available through email, phone, GitHub, and LinkedIn.

## 11. Environment Configuration

Copy `.env.example` to `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

All exposed variables must use the `VITE_` prefix. Vite makes them available to browser code. Restart the development server after changing environment values.

The EmailJS public key is designed for browser use, but the service ID and template ID must be configured to match the EmailJS account. The application does not store private server credentials.

## 12. Assets

Static public assets are available at absolute URLs such as `/images/...` and `/Fathima_T_CV.pdf`.

- Profile images are in `public/images/`.
- Project preview images are in `public/images/`.
- The downloadable CV is in `public/Fathima_T_CV.pdf`.
- Project and icon assets are also present in `src/assets/`.

Use consistent public paths when replacing images or moving assets.

## 13. Local Development

### Prerequisites

- A Node.js version compatible with Vite 8
- npm
- An optional configured EmailJS account

### Install and Start

```sh
npm install
npm run dev
```

Vite prints the local URL in the terminal.

## 14. Build and Deployment

### Development Checks

```sh
npm run lint
npm run build
npm run preview
```

### Build Output

```sh
npm run build
```

Vite generates the production bundle in `dist/`. The `dist` directory is ignored by Git and must be regenerated or produced by the hosting build process.

### Deployment Configuration

No custom backend routes or server-side rendering are required. Deploy `dist/` to a static hosting platform, and configure the three `VITE_EMAILJS_*` variables in the provider's environment settings.

Because this is a single-page application, the host only needs to serve `index.html` and static assets for normal portfolio routes.

## 15. Performance Considerations

- Three.js portrait and particle components are lazy-loaded or isolated through lazy boundaries.
- Large project and profile images use lazy loading where appropriate.
- 3D canvas pixel ratios are limited.
- WebGL canvases use low-power or reduced-quality settings.
- Static and repeated content is centralized for reuse.
- Fragments such as background grids and ambient glows are non-interactive.
- The WebGL scene has an HTML or `null` fallback for unsupported rendering.

## 16. Accessibility and UX

- Semantic page sections and navigation labels are used.
- Icons used as controls include `aria-label` attributes.
- Form fields have visible labels and required attributes.
- Status feedback uses `role="status"`.
- Mobile navigation exposes `aria-expanded`.
- Interactive project controls have descriptive labels.
- External links use `rel="noopener noreferrer"`.
- Reduced-motion preferences are respected.
- Direct keyboard and touch alternatives are supported for core navigation.

## 17. Quality and Validation

Before deployment:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Run `npm run preview`.
4. Test all desktop and mobile section links.
5. Verify EmailJS credentials and send a test message.
6. Verify CV download behavior.
7. Verify every external project, GitHub, LinkedIn, and contact link.
8. Test WebGL-on and WebGL-fallback rendering.
9. Test keyboard navigation and reduced-motion behavior.

## 18. Security Considerations

- Do not commit `.env` or real private credentials.
- Use only the non-secret EmailJS browser public key in frontend code.
- Configure EmailJS template restrictions and allowed domains where supported.
- Use `rel="noopener noreferrer"` for new-tab external links.
- Keep dependencies updated and rebuild after dependency upgrades.

## 19. Maintenance Guide

| Update | File |
| --- | --- |
| Name, role, email, social links, CV path | `src/data/portfolioData.js` |
| Navigation labels and section IDs | `src/data/portfolioData.js` |
| Skills | `src/data/portfolioData.js` |
| Projects | `src/data/portfolioData.js` |
| Education | `src/data/portfolioData.js` |
| Contact form behavior | `src/components/sections/Contact.jsx` |
| Navbar behavior | `src/components/layout/Navbar.jsx` |
| Page composition | `src/App.jsx` |
| Global theme and animation | `src/index.css` |
| Project section behavior | `src/components/sections/Projects.jsx` |
| WebGL portrait behavior | `src/components/canvas/PortraitScene.jsx` |
| Particle background behavior | `src/components/canvas/ParticleBackground.jsx` |

## 20. Known Constraints

- The portfolio is a static frontend and has no server-side data storage.
- Contact delivery depends on third-party EmailJS availability and valid configuration.
- Missing project GitHub or LinkedIn URLs are shown as placeholders.
- WebGL features require GPU/WebGL support for the full visual experience.
- SEO is limited unless additional static metadata or prerendering is added.

## 21. Future Enhancements

- Add automated unit and end-to-end tests.
- Add an automated CI workflow for lint and build checks.
- Add structured metadata and Open Graph/Twitter social cards.
- Add a sitemap and robots configuration.
- Replace placeholder project links where available.
- Add analytics with explicit privacy and consent handling.
- Extend project filtering and individual project detail views.
- Add image optimization and modern responsive image formats.
- Add server-side or privacy-focused form delivery if stronger validation is required.
