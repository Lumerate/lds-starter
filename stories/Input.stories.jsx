import { useState } from "react";
import Button from "../src/components/Button";
import Input from "../src/components/Input";

export default {
  title: "LDS/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],

  args: {
    disabled: false,
    helperText: "",
    helperTextVariant: "none",
    multiLine: false,
    placeholder: "My Label",
    showClearIcon: true,
    showLabel: true,
    size: "large",
    type: "text",
  },
  argTypes: {
    helperTextVariant: { control: "select" },
    type: {
      control: "select",
      options: [
        "color",
        "date",
        "datetime-local",
        "email",
        "month",
        "number",
        "password",
        "search",
        "tel",
        "text",
        "time",
        "url",
        "week",
      ],
    },
    value: {
      control: false,
    },
    variant: { control: "select" },
  },
  render: ({ items, ...args }) => {
    const [value, setValue] = useState("");

    return <Input {...args} onValueChange={setValue} value={value} />;
  },
};

export const Input_Color = {
  args: {
    label: "Color",
    type: "color",
  },
};

export const Input_Date = {
  args: {
    label: "Date",
    type: "date",
  },
};

export const Input_DateTime = {
  args: {
    label: "Date & Time",
    type: "datetime-local",
  },
};

export const Input_Email = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    type: "email",
  },
};

export const Input_AutoComplete = {
  args: {
    label: "AutoComplete Example",
    placeholder: "Enter value...",
    autoComplete: "on",
  },
  argTypes: {
    autoComplete: {
      control: "select",
      options: ["on", "off", "name", "email", "password", "new-password"],
    },
  },
  render: ({ ...args }) => {
    const [value, setValue] = useState("");

    return <Input {...args} onValueChange={setValue} value={value} />;
  },
};

export const Input_AutoComplete_Form = {
  render: () => (
    <form style={{ display: "flex", flexDirection: "column", gap: "1rem", width: 300 }}>
      <Input autoComplete="name" label="Full Name" placeholder="Enter your name" />
      <Input autoComplete="email" label="Email" placeholder="Enter your email" type="email" />
      <Input autoComplete="tel" label="Phone" placeholder="Enter your phone number" type="tel" />
      <Input autoComplete="street-address" label="Street Address" placeholder="Enter your address" />
      <Button size="large" variant="primary">
        Submit
      </Button>
    </form>
  ),
};

export const Input_Large = {};

export const Input_Large_HelperText = {
  render: ({ items, ...args }) => {
    const [value, setValue] = useState("");

    return (
      <Input {...args} helperText="Helper text here!" helperTextVariant="info" onValueChange={setValue} value={value} />
    );
  },
};

export const Input_Large_HTML_Only = {
  render: () => (
    <div className="input-container-large">
      <div className="input-inner-container-large input-inner-container-critical input-inner-container-disable">
        <input
          className="lds-input-large input-critical input-disable input-has-label"
          id="my_html_input"
          placeholder=" "
          type="password"
          value="hello world!"
        />
        <label>Password*</label>

        <span
          className="icon-clear-filled clear-input-trigger"
          onClick={() => {
            document.getElementById("my_html_input").value = "";
          }}
        />
      </div>

      <span className="input-helperText-critical">
        <span className="icon-critical" />
        <span>Passwords do not match!</span>
      </span>
    </div>
  ),
};

export const Input_Month = {
  args: {
    label: "Month",
    type: "month",
  },
};

export const Input_Multi_Line = {
  args: {
    multiLine: true,
    size: "large",
  },
};

export const Input_Search = {
  args: {
    label: "Search",
    placeholder: "Search...",
    trailingIcon: "search",
    type: "search",
  },
};

export const Input_Small = {
  args: {
    showLabel: false,
    size: "small",
  },
};

export const Input_Tel = {
  args: {
    label: "Phone",
    placeholder: "(xxx) xxx-xxxx",
    type: "tel",
  },
};

export const Input_Time = {
  args: {
    label: "Time",
    type: "time",
  },
};

export const Input_URL = {
  args: {
    label: "Website",
    placeholder: "https://example.com",
    type: "url",
  },
};

export const Input_Week = {
  args: {
    label: "Week",
    type: "week",
  },
};

export const InputMedium = {
  args: {
    label: "My Textfield",
    labelPosition: "top",
    placeholder: "Label can be outside too",
    showLabel: true,
    size: "medium",
  },
};

export const Inline_Example = {
  render: ({ ...args }) => {
    const [value, setValue] = useState("John");
    const [value2, setValue2] = useState("Doe");

    return (
      <div className="input-group-horizontal" style={{ display: "flex", flexDirection: "row", alignItems: "start" }}>
        <Input {...args} onValueChange={setValue} placeholder="First Name*" showClearIcon value={value} />

        <Input {...args} onValueChange={setValue2} placeholder="Last Name*" value={value2} />

        <Button size="large" variant="primary">
          Update
        </Button>
      </div>
    );
  },
};

export const Form_Example = {
  args: {
    showClearIcon: false,
    value:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum",
  },
  render: ({ ...args }) => {
    const [value, setValue] = useState(args.value);

    return (
      <div style={{ border: "solid 1px rgba(0,0,0,0.2)", borderRadius: 10, padding: 12 }}>
        <div className="input-group-vertical" style={{ display: "flex", flexDirection: "column" }}>
          <Input
            {...args}
            helperText="First Name is required."
            helperTextVariant="critical"
            onValueChange={setValue}
            showClearIcon
            value={value}
            variant="critical"
            width={400}
          />

          <Input {...args} disabled onValueChange={setValue} value={value} width={400} />

          <Input
            {...args}
            height={200}
            helperText="Must be less than 3000 characters."
            helperTextVariant="info"
            multiLine
            onValueChange={setValue}
            value={value}
            width={400}
          />
          <Button block size="large" variant="primary">
            Submit
          </Button>
        </div>
      </div>
    );
  },
};
