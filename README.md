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

## Coding Challenges

These challenges are designed for the pairing session stage of our interview process. The candidate works in this repo with Storybook running, reference components available, and the patterns documented above.

### Challenge A: Build a `Tooltip` Component

**Brief to give the candidate:**

> We need a `Tooltip` component for the design system. It should show a text tooltip when the user hovers over a trigger element.
>
> **Requirements:**
> - Accepts `children` (the trigger element) and `content` (the tooltip text)
> - Supports a `placement` prop: `"top"`, `"bottom"`, `"left"`, `"right"` (default: `"top"`)
> - Shows on hover, hides on mouse leave
> - Has a small delay before showing (300ms)
> - Uses Supernova design tokens for styling (no hardcoded colors, spacing, or font sizes)
> - Has PropTypes
> - Has a Storybook story with autodocs
> - Has at least one integration test

**Time:** ~60–75 minutes

**Reference material to share:** Point the candidate to the existing components in `src/components/` and the patterns sections above (Design Tokens, SCSS Patterns, Testing Patterns, Creating a New Component).

**What you're observing:**

| Checkpoint | What to look for |
|---|---|
| First 5 min | Do they read existing components to understand patterns before writing? Or jump straight in? |
| File creation | Do they create files in the right places? `src/components/Tooltip.jsx`, `src/styles/components/tooltip.scss`, `stories/Tooltip.stories.jsx`, `tests/integration/Tooltip.spec.jsx` |
| Component structure | Functional component, props destructured with defaults, PropTypes, `data-testid` |
| Styling | SCSS file with design tokens, no hardcoded values, no inline styles for static layout |
| State management | `useState` for visibility, `useRef` + `useEffect` for the delay timer (cleanup on unmount) |
| Storybook | CSF3 format, `autodocs` tag, shows all 4 placement variants |
| Testing | Uses `setup()` from jest_helper, tests hover with `user.hover()`, doesn't test implementation details |
| Questions they ask | "Should this handle keyboard focus too?" "Should I use a portal for overflow cases?" "What about touch devices?" |

**Evaluation rubric:**

| Criteria | 1 (No hire) | 2 (Weak) | 3 (Hire) | 4 (Strong hire) |
|---|---|---|---|---|
| Code quality | Doesn't follow patterns even with docs | Follows some patterns, misses others | Follows all patterns, clean code | Follows patterns, adds thoughtful improvements |
| Pattern recognition | Can't identify existing patterns to follow | Identifies patterns when pointed out | Reads existing code first, follows conventions | Immediately recognizes patterns and knows where to look |
| Testing | No tests or tests implementation details | Basic tests, misses edge cases | Good behavioral tests using `setup()` | Tests all meaningful states, uses proper queries |
| Collaboration | Silent or defensive | Answers questions but doesn't volunteer thinking | Thinks aloud, asks good questions | Teaches as they code, great pair partner |
| Speed / efficiency | Struggles with basics, needs constant guidance | Completes task with some guidance | Completes task independently in time | Finishes early, discusses improvements |

**Pass threshold:** Average of 2.5+, no 1s on code quality or pattern recognition.

---

### Challenge B: Refactor a Legacy Component

**Brief to give the candidate:**

> Here's a simplified version of one of our legacy components. It uses `createReactClass` with a Reflux store mixin. Please refactor it using the "hybrid bridge" pattern — extract the UI into a modern functional component while keeping the Reflux connectivity in a thin wrapper.

**Provide this code to the candidate** (paste into a new file or give as a handout):

```jsx
// SaveMutedCompaniesButton.jsx (simplified from actual codebase)
import createReactClass from "create-react-class";
import Reflux from "reflux";
import MutedCompaniesStore from "@stores/mutedCompaniesStore";
import MutedCompaniesActions from "@actions/mutedCompaniesActions";

const SaveMutedCompaniesButton = createReactClass({
  mixins: [Reflux.connect(MutedCompaniesStore, "store")],

  getInitialState: function () {
    return MutedCompaniesStore.data;
  },

  handleSave: function () {
    MutedCompaniesActions.saveSettings();
  },

  render: function () {
    let changing = this.state.store.settingsSubmitted;
    let changed = this.state.store.settingsChanged;

    return (
      <div style={{ marginTop: "20px" }}>
        {changing ? (
          <button className="button-small button-disable" disabled>
            Saving...
          </button>
        ) : (
          <button
            className={`button-small ${changed ? "button-primary" : "button-disable"}`}
            onClick={changed ? this.handleSave : undefined}
            disabled={!changed}
          >
            Save Changes
          </button>
        )}
      </div>
    );
  },
});

window.SaveMutedCompaniesButton = SaveMutedCompaniesButton;
export default SaveMutedCompaniesButton;
```

**What the candidate should produce:**

1. A **functional component** (`SaveMutedCompaniesButton`) with:
   - Props: `changing`, `changed`, `onSave`
   - Uses the LDS `Button` component (from `src/components/Button`) instead of raw `<button>`
   - Semantic SCSS class instead of inline `marginTop`
   - Proper PropTypes

2. A **thin `createReactClass` wrapper** that connects to the Reflux store and passes data as props to the functional component (explain this is the "bridge" — it only exists to connect legacy state to modern components)

3. **Removes** `window.SaveMutedCompaniesButton` (explain: we don't want global assignments in new code)

4. An **integration test** using `setup()` that tests:
   - Button shows "Save Changes" and is disabled when `changed` is false
   - Button shows "Save Changes" and is enabled when `changed` is true
   - Clicking the enabled button calls `onSave`
   - Button shows "Saving..." and is disabled when `changing` is true

5. Uses **design tokens** for the margin spacing in SCSS

**Important context for the interviewer:** The candidate won't have actual Reflux in this repo — the wrapper part is conceptual. The key deliverable is the functional component, its SCSS, its story, and its test. If they ask about Reflux, explain: "Focus on the functional component and test. For the wrapper, just show me the pattern you'd use — pseudocode is fine."

**Time:** ~60–75 minutes

**What you're observing:**

| Checkpoint | What to look for |
|---|---|
| Pattern recognition | Do they immediately see the hybrid bridge opportunity? |
| LDS usage | Do they reach for the existing `Button` component? |
| Styling cleanup | Do they move inline styles to SCSS with design tokens? |
| Testing approach | Do they test behavior (button disabled when not changed, calls onSave when clicked) or implementation details? |
| Legacy cleanup | Do they remove the `window.` assignment and explain why? |
| Communication | Do they explain decisions as they go? Ask clarifying questions? |

**Evaluation rubric:** Same as Challenge A.

---

### Challenge Difficulty Guidance

| Candidate profile | Recommended challenge |
|---|---|
| Strong React background, less legacy experience | Challenge A (Tooltip) — tests core component skills |
| Experience with legacy codebases and migrations | Challenge B (Refactor) — tests pattern recognition and pragmatism |
| Very strong candidate, extra time available | Both — start with A, then B if time allows |

---

## Portability

This folder is fully self-contained. To move it to a separate location:

```bash
cp -r lds-starter /path/to/new/location
cd /path/to/new/location/lds-starter
yarn install
yarn storybook
```

