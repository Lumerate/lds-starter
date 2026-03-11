// Design tokens
import "../src/tokens/supernova/index.css";

// Fonts
import "../src/fonts/fonts.css";

// Component styles
import "../src/styles/index.scss";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "white",
      values: [
        { name: "white", value: "#ffffff" },
        { name: "LDS", value: "#f0f2f4" },
      ],
    },
  },
};

export default preview;
