import React from "react";
import Icon from "../src/components/Icon";

export default {
  title: "LDS/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],

  render: ({ ...args }) => {
    const iconCss = `
      .${args.name}-icon .icon-${args.name}${args.filled ? "-filled" : ""} {
        background-color: #333333;
        width: 50px;
        height: 50px;
      }
    `;

    return (
      <>
        <style>{iconCss}</style>
        <div className={`${args.name}-icon`} style={{ backgroundColor: "#e1e1e1", padding: "20px" }}>
          <div style={{ backgroundColor: "#ffffff" }}>
            <Icon {...args} />
          </div>
        </div>
      </>
    );
  },
};

export const Filled_Icon_Story = {
  args: {
    filled: true,
    name: "account",
  },
};

export const Unfilled_Icon_Story = {
  args: {
    name: "account",
  },
};

export const WithCustomStyles = {
  args: {
    name: "account",
    filled: true,
    style: {
      background: "blue",
      width: 200,
      height: 200,
    },
  },
};

export const SpecialIcon = {
  args: {
    name: "special-success",
  },
};
