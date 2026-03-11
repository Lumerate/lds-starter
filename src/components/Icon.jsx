import React from "react";
import PropTypes from "prop-types";

export default function Icon({
  className = "",
  color = null,
  filled = false,
  id,
  name = "",
  onClick = () => {},
  role = "img",
  size = null,
  style = {},
  title = "",
}) {
  if (filled) name += "-filled";

  const classNames = [`icon-${name}`];
  if (className) {
    classNames.push(className);
  }

  if (title) {
    classNames.push("cursor-pointer");
  }

  let sizeStyles = {};
  if (size) {
    sizeStyles = {
      height: `var(--icon-size-${size})`,
      width: `var(--icon-size-${size})`,
      minHeight: `var(--icon-size-${size})`,
      minWidth: `var(--icon-size-${size})`,
    };
  }

  if (color) {
    sizeStyles.backgroundColor = color;
  }

  const titleProps = title ? { title: title } : {};

  return (
    <span
      className={classNames.join(" ")}
      id={id}
      onClick={onClick}
      style={{ ...sizeStyles, ...style }}
      role={role}
      aria-label={name}
      {...titleProps}
    />
  );
}

Icon.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  filled: PropTypes.bool,
  id: PropTypes.string,
  name: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  role: PropTypes.string,
  size: PropTypes.oneOf(["xSmall", "small", "medium", "large", "xLarge"]),
  style: PropTypes.object,
  title: PropTypes.string,
};
