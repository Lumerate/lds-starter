import { render, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Enhanced setup function that automatically wraps user events in act()
export function setup(jsx) {
  const user = userEvent.setup();

  // Create proxied user object that wraps all methods in act()
  const wrappedUser = new Proxy(user, {
    get(target, prop) {
      const original = target[prop];

      // Only wrap functions
      if (typeof original === "function") {
        // Return wrapped function
        return async (...args) => {
          let result;
          await act(async () => {
            result = await original.apply(target, args);
          });
          return result;
        };
      }

      // Return non-function properties as-is
      return original;
    },
  });

  return {
    user: wrappedUser,
    ...render(jsx),
  };
}
