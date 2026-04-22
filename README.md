# LDS Component Starter

A minimal, self-contained React + Storybook repo with 5 reference LDS (Lumerate Design System) components and the Supernova design token system. Use this as a starting point to build new components that compose the existing primitives.

## Quick Start

```bash
yarn install
yarn storybook
```

Storybook opens at `http://localhost:6006` with all 5 reference components.

## Available Scripts

| Command | Description |
|---|---|
| `yarn storybook` | Start Storybook dev server on port 6006 |
| `yarn build-storybook` | Build static Storybook for deployment |
| `yarn test` | Run Jest tests |
| `yarn test:watch` | Run Jest in watch mode |

## Project Structure

```
lds-starter/
├── .storybook/           # Storybook configuration
│   ├── main.js           # Framework, stories glob, static dirs
│   └── preview.js        # Global imports (tokens, fonts, styles)
├── src/
│   ├── tokens/supernova/ # Design tokens (CSS custom properties)
│   ├── fonts/            # Inter font files + @font-face CSS
│   ├── images/icons/     # SVG icons used by the Icon component
│   ├── styles/           # Component SCSS files
│   │   ├── index.scss    # Master import
│   │   └── components/   # Per-component SCSS
│   ├── components/       # React components
│   │   ├── Icon.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── accordion/    # Compound component (4 files)
│   │   └── modal/        # Compound component (5 files)
│   └── index.js          # Barrel export
├── stories/              # Storybook stories (CSF3 format)
├── tests/
│   ├── jest.config.js
│   ├── jest-setup.js
│   ├── helpers/
│   │   └── jest_helper.js  # setup() function wrapping userEvent in act()
│   └── integration/
│       └── Accordion.spec.jsx  # Example test
└── package.json
```

## Reference Components

These 5 components demonstrate different patterns used in the design system:

| Component | Pattern | Key Concepts |
|---|---|---|
| **Icon** | Leaf component | CSS mask-image, design tokens for sizing, `name` + `filled` props |
| **Button** | Variant component | Size/variant props, SCSS mixins, trailing icon support |
| **Input** | Form component | Ref forwarding, label/helper text, validation states, controlled value |
| **Accordion** | Compound component | React Context, multi-file family, controlled/uncontrolled modes |
| **Modal** | Portal component | Compound pattern, header/body/footer, backdrop, scroll lock |

## Creating a New Component

### 1. Create the component file

```jsx
// src/components/Badge.jsx
import PropTypes from "prop-types";
import Icon from "./Icon";

function Badge({ label, icon, variant = "default" }) {
  return (
    <span className={`lds-badge lds-badge-${variant}`}>
      {icon && <Icon name={icon} />}
      <span>{label}</span>
    </span>
  );
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  icon: PropTypes.string,
  variant: PropTypes.oneOf(["default", "success", "warning", "critical"]),
};

export default Badge;
```

### 2. Add SCSS styles

```scss
// src/styles/components/badge.scss
.lds-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--borderRadius-full);
  font-family: var(--fontFamily-default);
  font-size: var(--fontSize-75);
}

.lds-badge-default { background-color: var(--color-bgFill-secondary); }
.lds-badge-success { background-color: var(--color-bgFill-success); }
.lds-badge-warning { background-color: var(--color-bgFill-warning); }
.lds-badge-critical { background-color: var(--color-bgFill-critical); }
```

Then import it in `src/styles/index.scss`:

```scss
@import "components/badge.scss";
```

### 3. Add a story

```jsx
// stories/Badge.stories.jsx
import Badge from "../src/components/Badge";

export default {
  title: "LDS/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      options: ["default", "success", "warning", "critical"],
      control: { type: "inline-radio" },
    },
  },
};

export const Default = {
  args: { label: "New", variant: "default" },
};

export const WithIcon = {
  args: { label: "Verified", icon: "check", variant: "success" },
};
```

### 4. Export from barrel file

Add to `src/index.js`:

```js
export { default as Badge } from "./components/Badge";
```

### 5. Write a test

```jsx
// tests/integration/Badge.spec.jsx
import React from "react";
import { screen } from "@testing-library/react";
import { setup } from "../helpers/jest_helper";
import Badge from "../../src/components/Badge";

describe("Badge", () => {
  it("renders the label", () => {
    setup(<Badge label="New" />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });
});
```

Run `yarn test` to verify.

## Design Tokens

All components use [Supernova](src/tokens/supernova/) design tokens — CSS custom properties for colors, spacing, typography, borders, shadows, and gradients. Browse the token files to see available variables:

- `colors.css` — Brand colors, semantic colors (success, warning, critical), surface colors
- `measures.css` — Spacing scale, sizing, border radius
- `typography.css` — Font families, sizes, weights, line heights
- `borders.css` — Border widths and styles
- `shadows.css` — Elevation shadows
- `gradients.css` — Gradient definitions

Example usage:
```scss
.my-component {
  color: var(--color-text-primary);
  padding: var(--space-2) var(--space-3);
  font-size: var(--fontSize-100);
  border-radius: var(--borderRadius-200);
  box-shadow: var(--shadow-100);
}
```

## Testing Patterns

Tests use the `setup()` helper from `tests/helpers/jest_helper.js`, which wraps `@testing-library/user-event` methods in `act()` automatically:

```jsx
import { screen } from "@testing-library/react";
import { setup } from "../helpers/jest_helper";

it("handles user interaction", async () => {
  const { user } = setup(<MyComponent />);

  await user.click(screen.getByText("Click me"));

  expect(screen.getByText("Result")).toBeInTheDocument();
});
```

## SCSS Patterns

- **Semantic class names** — `.lds-modal-header`, not `.lds-modal__header`
- **Design tokens** — Always use `var(--token-name)` instead of hardcoded values
- **Mixins for variants** — Size and color variants use SCSS mixins (see `buttons.scss` for examples)
- **Component-scoped styles** — Each component has its own SCSS file imported via `index.scss`

---


## Portability

This folder is fully self-contained. To move it to a separate location:

```bash
cp -r lds-starter /path/to/new/location
cd /path/to/new/location/lds-starter
yarn install
yarn storybook
```

