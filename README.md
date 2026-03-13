# Maxis Solar Energy - React Version

This is the React.js conversion of the original Maxis Solar Energy website. The conversion maintains the exact same design, layout, styling, and functionality as the original HTML/CSS/JavaScript version.

## Project Structure

```
src/
├── components/
│   ├── Navbar/
│   │   └── Navbar.jsx
│   ├── Hero/
│   │   └── Hero.jsx
│   ├── Features/
│   │   └── Features.jsx
│   ├── Projects/
│   │   └── Projects.jsx
│   ├── Partners/
│   │   └── Partners.jsx
│   ├── Contact/
│   │   └── Contact.jsx
│   └── Footer/
│       └── Footer.jsx
├── assets/
│   ├── images/
│   └── styles/
│       └── style.css
├── App.jsx
└── main.jsx
```

## Features Converted

✅ **Navigation Bar**
- Fixed transparent navbar with video background
- Centered menu items (Home, About Us, Services, Contact Us, Our Projects)
- Logo with solar panel icon
- Phone number display
- Mobile responsive menu
- Smooth scroll navigation

✅ **Hero Section**
- Fullscreen video background
- Dark overlay for text visibility
- Animated text content
- Bottom feature icons

✅ **Features Section**
- Grid layout with 6 feature cards
- Hover animations and effects
- Responsive design

✅ **Projects Section**
- Auto-scrolling carousel
- Project cards with images
- Smooth animations

✅ **Partners Section**
- Partner logos carousel
- Background image with overlay
- Auto-scrolling animation

✅ **Contact Section**
- Contact form with validation
- Form state management
- Responsive grid layout

✅ **Footer**
- Company information
- Quick links
- Social media icons
- Newsletter signup

## Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open http://localhost:3000 in your browser

## Technologies Used

- **React 18** - UI framework
- **React Router DOM** - Navigation (if needed for future pages)
- **Tailwind CSS** - Styling framework (via CDN)
- **Font Awesome** - Icons (via CDN)
- **React Hooks** - State management and side effects

## Key Conversions

### JavaScript to React Hooks
- `addEventListener` → `useEffect`
- DOM manipulation → React state
- Form handling → Controlled components

### HTML to JSX
- Proper JSX syntax
- `class` → `className`
- Self-closing tags
- Event handlers

### CSS Preservation
- All original CSS maintained exactly
- Animations and transitions preserved
- Responsive design unchanged
- Hover effects intact

## Notes

- The website looks and functions exactly like the original
- All animations, transitions, and effects are preserved
- Mobile responsiveness is maintained
- Video background works properly
- Form validation and submissions work as expected
- Smooth scrolling between sections is implemented
