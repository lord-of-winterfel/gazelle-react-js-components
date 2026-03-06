# gazelle-react-js-components

A React (JavaScript) design system starter that includes:

- Design tokens (`src/tokens/*`)
- A theme layer on top of tokens (`src/theme/*`) that outputs CSS variables
- Components that consume CSS variables (`src/components/*`)
- Vite library build that outputs:
  - `dist/index.js`
  - `dist/index.css`

## Project structure

```
gazelle-react-js-components/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   └── Button.module.css
│   │   └── Tab/
│   │       ├── Tab.jsx
│   │       └── Tab.module.css
│   ├── theme/
│   │   ├── ThemeProvider.jsx
│   │   ├── createTheme.js
│   │   ├── defaultTheme.js
│   │   ├── lightTheme.js
│   │   └── darkTheme.js
│   ├── tokens/
│   │   ├── colors.js
│   │   ├── spacing.js
│   │   ├── typography.js
│   │   ├── radius.js
│   │   └── index.js
│   └── index.js
├── dist/
├── vite.config.js
└── package.json
```

## Theme usage

Theme switching is **controlled by the consuming application**. The library does not switch themes internally; you pass the theme to `ThemeProvider`.

### Custom theme with createTheme

```jsx
import { ThemeProvider, createTheme, Button } from "gazelle-react-js-components";

const theme = createTheme({
  colors: {
    primary: "#4f46e5"
  }
});

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button variant="primary">Click me</Button>
    </ThemeProvider>
  );
}
```

### Light and dark themes (app-controlled toggle)

```jsx
import { useState } from "react";
import { ThemeProvider, lightTheme, darkTheme, Button } from "gazelle-react-js-components";

function App() {
  const [mode, setMode] = useState("light");
  const theme = mode === "light" ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <button onClick={() => setMode(mode === "light" ? "dark" : "light")}>
        Toggle theme
      </button>
      <Button variant="primary">Click me</Button>
    </ThemeProvider>
  );
}
```

## Consuming styles

Styles are handled via CSS modules and bundled automatically when your app imports the components.

## Build

```bash
npm install
npm run build
```

