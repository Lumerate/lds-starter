import { useContext } from "react";
import PropTypes from "prop-types";

import Icon from "../Icon";
import ModalContext from "./ModalContext";

export function ModalHeader({ allowClose = true, title, children, onClose: onCloseProp }) {
  const { onClose } = useContext(ModalContext);

  return (
    <div className="lds-modal-header" role="heading">
      <span className="lds-modal-header-title">{title}</span>
      {children}

      <div className="flex-grow-1" />

      {allowClose && (
        <span
          className="lds-modal-header-trailingAction"
          onClick={onCloseProp || onClose}
        >
          <Icon name="cancel" role="dismiss" className="icon-trailing" />
        </span>
      )}
    </div>
  );
}

ModalHeader.propTypes = {
  title: PropTypes.string,
  allowClose: PropTypes.bool,
  onClose: PropTypes.func,
};
