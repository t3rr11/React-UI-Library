# React UI Library

A modern, customizable React component library built with Vite, TypeScript, Tailwind CSS v4, Storybook, and Vitest.

## Features

- 🚀 **Fast Development** - Built with Vite for lightning-fast HMR
- 💪 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Tailwind CSS v4** - Utility-first styling with @theme directive
- 📚 **Storybook** - Interactive component documentation and development
- ✅ **Vitest** - Fast unit testing with React Testing Library
- 📦 **TSUP** - Optimized builds for ESM and CJS with TypeScript declarations
- 🔧 **Tree-shakeable** - Only import what you need
- ♿ **Accessible** - Components built with accessibility in mind

## Installation

```bash
npm install react-ui-library
```

## Usage

Import components in your React application:

```tsx
import { Button, Card, Alert, Badge } from 'react-ui-library'

function App() {
  return (
    <div>
      <Alert variant="success">Your changes have been saved!</Alert>
      
      <Card variant="default">
        <h2>Card Title</h2>
        <p>Card content goes here</p>
        <Button variant="primary" size="md">
          Click me
        </Button>
        <Badge variant="info">New</Badge>
      </Card>
    </div>
  )
}
```

## Components

### Alert

Display important messages with severity levels.

**Variants:** `default`, `success`, `info`, `warning`, `error`

```tsx
<Alert variant="success">Your changes have been saved!</Alert>
<Alert variant="error">An error occurred.</Alert>
```

### Badge

Display status labels and tags with color coding.

**Variants:** `default`, `success`, `info`, `warning`, `error`

```tsx
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
```

### Button

A customizable button component with multiple variants and sizes.

**Variants:** `primary`, `secondary`, `outline`  
**Sizes:** `sm`, `md`, `lg`

```tsx
<Button variant="primary" size="lg" onClick={() => console.log('Clicked!')}>
  Primary Button
</Button>

<Button variant="outline" size="sm" disabled>
  Disabled Button
</Button>
```

### Card

A container component for grouping related content.

**Variants:** `default`, `elevated`, `outlined`

```tsx
<Card variant="elevated">
  <h2>Card Title</h2>
  <p>Card content here</p>
</Card>
```

### Header

A navigation header component with authentication support.

```tsx
<Header 
  user={{ name: 'John Doe' }}
  onLogin={() => {}}
  onLogout={() => {}}
  onCreateAccount={() => {}}
/>
```

### Page

A complete page layout with header and content sections.

```tsx
<Page user={{ name: 'John Doe' }} />
```


## Development

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd react-ui-library

# Install dependencies
npm install
```

### Available Scripts

```bash
# Start development server
npm run dev

# Build the library for production
npm run build

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Start Storybook
npm run storybook

# Build Storybook
npm run build-storybook

# Lint code
npm run lint
```

## Project Structure

```
react-ui-library/
├── .storybook/              # Storybook configuration
├── src/
│   ├── components/          # Component source files
│   │   ├── Alert/
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Header/
│   │   └── Page/
│   ├── stories/             # Design system documentation
│   ├── styles/
│   │   └── global.css       # Tailwind CSS with @theme
│   ├── tests/
│   │   └── setup.ts         # Test setup
│   └── index.ts             # Main entry point
├── dist/                    # Build output (generated)
└── ...config files
```

## Building for Production

```bash
npm run build
```

This will generate:
- `dist/index.js` - ESM bundle
- `dist/index.cjs` - CommonJS bundle
- `dist/index.d.ts` - TypeScript declarations

## Publishing to npm

1. Update the version in `package.json`
2. Update the package name in `package.json`
3. Build the library: `npm run build`
4. Publish to npm: `npm publish`

## Customization

### Tailwind CSS Theme

The library uses Tailwind CSS v4 with the `@import` directive in `src/styles/global.css`:

```css
@import "tailwindcss" source("../components/**/*.tsx");
```

Components use Tailwind utility classes directly. The build process ensures only used styles are included.

### Adding New Components

1. Create a new component folder in `src/components/`
2. Add the component file (`.tsx`)
3. Add tests (`.test.tsx`)
4. Add Storybook stories (`.stories.tsx`)
5. Add MDX documentation (`.mdx`)
6. Export the component in `src/index.ts`

Example:

```tsx
// src/components/MyComponent/MyComponent.tsx
export interface MyComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary'
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  variant = 'default',
  className = '',
  children,
  ...props
}) => {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-blue-100 text-blue-800',
  }

  return (
    <div className={`p-4 rounded ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}

// src/index.ts
export { MyComponent } from './components/MyComponent/MyComponent'
export type { MyComponentProps } from './components/MyComponent/MyComponent'
```

## Testing

Tests are written using Vitest and React Testing Library. Run tests with:

```bash
npm test              # Run tests in watch mode
npm run test:ui       # Run tests with UI
npm run test:coverage # Run tests with coverage report
```

## Storybook

View and interact with components in Storybook:

```bash
npm run storybook
```

This will open Storybook at `http://localhost:6006` where you can:
- Browse all components
- Test different props interactively
- View component documentation
- Explore the design system

## TypeScript

The library is built with TypeScript for type safety. All components export their prop types, providing excellent IntelliSense in your IDE:

```tsx
import { Button, type ButtonProps } from 'react-ui-library'

const props: ButtonProps = {
  variant: 'primary',
  size: 'md',
  onClick: () => console.log('Clicked!')
}
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
