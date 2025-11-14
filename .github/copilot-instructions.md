<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization -->

# React UI Library - Workspace Instructions

## Project Overview
This is a React UI component library built with:
- **Vite** - Fast build tool and dev server
- **React 18 + TypeScript** - Component framework with type safety
- **Tailwind CSS v4** - Styling using @theme in global.css (no tailwind.config.ts)
- **Storybook** - Component documentation and development
- **Vitest** - Unit testing framework
- **TSUP** - TypeScript bundler for library builds
- **React Testing Library** - Testing utilities

## Development Guidelines

### Component Development
- Create components in `src/components/` directory
- Each component should have: component file, test file, and story file
- Export all components from `src/index.ts`
- Use TypeScript interfaces for props

### Styling
- Use Tailwind CSS v4 with @theme directive in `src/styles/global.css`
- No `tailwind.config.ts` file should be created
- Keep styles utility-first with Tailwind classes

### Testing
- Write tests using Vitest and React Testing Library
- Test files should be named `*.test.tsx`
- Run tests with `npm test`

### Storybook
- Story files should be named `*.stories.tsx`
- Document component props and usage examples
- Run Storybook with `npm run storybook`

### Building
- Library is built using TSUP
- Outputs ESM and CJS formats
- Types are generated automatically
- Build with `npm run build`

## Scripts
- `npm run dev` - Start Vite dev server
- `npm run build` - Build library with TSUP
- `npm run test` - Run Vitest tests
- `npm run storybook` - Start Storybook dev server
- `npm run build-storybook` - Build static Storybook

## Publishing
- Update version in package.json
- Run `npm run build` to generate dist/
- Run `npm publish` to publish to npm
