# Animated Icons

![Project Image](src/assets/app-image.png)

## Goal

Provide zero-dependency CSS animated icons based on Lucide icons. These icons are pure SVG with CSS animations, requiring no JavaScript for the animations themselves.

## Tech Stack

- **React**: For the component structure and demo gallery.
- **TypeScript**: For type safety.
- **Vite**: For fast development and building.
- **Tailwind CSS**: For styling the demo and components.
- **Framer Motion**: For additional animations in the demo.
- **Lucide React**: As the base for the icon designs.
- **ESLint & Prettier**: For code linting and formatting.

## Project Structure

```
src/
├── assets/          # Static assets like images
├── components/      # React components
│   ├── GlobalStyles/
│   ├── IconGallery/
│   └── ThemeToggle/
├── icons/           # Individual icon definitions with SVG and CSS
│   ├── formatting/
│   └── index.ts     # Exports all icons
├── types/           # TypeScript type definitions
└── main.tsx         # App entry point
```

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`
4. Preview production build: `npm run preview`
