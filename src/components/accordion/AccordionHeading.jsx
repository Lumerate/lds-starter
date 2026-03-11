import PropTypes from "prop-types";

/**
 * For when you don't want the entire "AccordionTrigger" to be the
 * actual trigger, you can instead wrap your component in this, and
 * choose what part of that component you want to be the trigger.
 */
export default function AccordionHeading({ className, children, id }) {
  if (className) {
    return <div className={className}>{children}</div>;
  } else {
    return children;
  }
}

AccordionHeading.propTypes = {
  className: PropTypes.string,
  id: PropTypes.string,
};
