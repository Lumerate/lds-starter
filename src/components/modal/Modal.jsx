import { useContext, useEffect } from "react";
import { createPortal } from "react-dom";

import PropTypes from "prop-types";

import ModalContext from "./ModalContext";

// Import and re-export Modal components
export { ModalBody } from "./ModalBody";
export { ModalFooter } from "./ModalFooter";
export { ModalHeader } from "./ModalHeader";

function ModalBackdrop({ children, onClick }) {
  return (
    <div className="lds-modal-backdrop" onMouseDown={onClick} role="backdrop">
      {children}
    </div>
  );
}

function ModalInner({
  id,
  children,
  persistent = true,
  distanceFromTopViewport = null,
  size = "medium",
  maxHeight = "80vh",
  width = null,
}) {
  const { onClose } = useContext(ModalContext);
  const closeFunction = persistent ? onClose : function () {};

  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.setProperty("--modal-open-scrollbar-width", `${scrollbarWidth}px`);

    document.body.classList.add("modal-open");

    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.removeProperty("--modal-open-scrollbar-width");
    };
  }, []);

  const style = {
    width: width || `var(--modal-size-width-${size})`,
    maxHeight,
  };

  if (distanceFromTopViewport) {
    style.alignSelf = "start";
    style.marginTop = distanceFromTopViewport;
  }

  return (
    <ModalBackdrop onClick={closeFunction}>
      <div id={id} className="lds-modal-content" style={style} role="dialog" onMouseDown={(e) => e.stopPropagation()}>
        {children}
      </div>
    </ModalBackdrop>
  );
}

export function Modal({
  onClose,
  open,
  children,
  distanceFromTopViewport,
  id,
  maxHeight,
  persistent,
  size,
  verticallyCentered,
  width,
}) {
  onClose ||= function () {};

  if (!open) return null;

  return createPortal(
    <ModalContext.Provider value={{ open, onClose }}>
      <ModalInner
        children={children}
        distanceFromTopViewport={distanceFromTopViewport}
        id={id}
        maxHeight={maxHeight}
        persistent={persistent}
        size={size}
        verticallyCentered={verticallyCentered}
        width={width}
      />
    </ModalContext.Provider>,
    document.body
  );
}

Modal.propTypes = {
  onClose: PropTypes.func,
  open: PropTypes.bool.isRequired,
  ...ModalInner.propTypes,
};

ModalInner.propTypes = {
  distanceFromTopViewport: PropTypes.any,
  id: PropTypes.string,
  maxHeight: PropTypes.any,
  persistent: PropTypes.bool,
  size: PropTypes.oneOf(["medium", "large", "xLarge"]),
  verticallyCentered: PropTypes.bool,
  width: PropTypes.any,
};
