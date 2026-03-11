import Button from "../src/components/Button";

export default {
  title: "LDS/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      options: ["xSmall", "small", "medium", "large"],
      control: { type: "radio" },
    },
    variant: {
      options: ["primary", "secondary", "critical", "disable"],
      control: { type: "inline-radio" },
    },
    icon: {
      options: [null, "delete"],
      control: { type: "inline-radio" },
    },
  },
};

export const Button_Story = {
  args: {
    children: "My Button",
    size: "large",
    variant: "primary",
  },
};

export const ButtonWithLongText = {
  args: {
    children: "this is a test list with some really long name that will probably overflow the parent",
    size: "large",
    maxWidth: "400px",
    trailingIcon: "chevron-down",
    variant: "primary",
  },
};

export const ButtonWithTrailingIcon = {
  args: {
    children: "Checkout my trailing icon",
    size: "large",
    variant: "critical",
    trailingIcon: "star",
  },
};
