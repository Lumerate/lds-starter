require("@testing-library/jest-dom");

// jsdom doesn't implement scrollTo
Element.prototype.scrollTo = jest.fn();
window.scrollTo = jest.fn();
