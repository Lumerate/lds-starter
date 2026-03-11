import PropTypes from "prop-types";
import { createContext, useEffect, useState } from "react";

// Allow clients to have cleaner imports
export { AccordionContent } from "./AccordionContent";
export { AccordionTrigger } from "./AccordionTrigger";

export const AccordionContext = createContext({
  open: false,
  toggle: () => {},
});

export default function Accordion({ id, className, children, initialOpen, open, style }) {
  if (typeof open === "boolean" && typeof initialOpen === "boolean") {
    console.warn("[LDS Accordion] A controlled accordion should not also have `initialOpen` provided.");
  }

  const [controlledOpen, setControlledOpen] = useState(!!(initialOpen || open));

  useEffect(() => {
    if (typeof open === "boolean") {
      setControlledOpen(open);
    }
  }, [open]);

  const handleToggle = () => {
    if (open === undefined) {
      setControlledOpen(!controlledOpen);
    }
  };

  const classNames = ["lds-accordion-container", className];

  return (
    <AccordionContext.Provider
      value={{
        open: controlledOpen,
        toggle: handleToggle,
      }}
    >
      <div className={classNames.join(" ")} id={id} style={style}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

Accordion.propTypes = {
  className: PropTypes.string,
  initialOpen: PropTypes.bool,
  open: PropTypes.bool,
  style: PropTypes.object,
};
