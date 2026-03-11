import { useState } from "react";
import Button from "../src/components/Button";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "../src/components/modal/Modal";

export default {
  title: "LDS/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  render: ({ items, ...args }) => <ModalBase {...args} />,
};

function ModalBase(props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button size="medium" variant="primary" onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal open={open} onClose={close} size="medium" {...props}>
        <ModalHeader title={props._title || "My Modal"} />

        <ModalBody>{props._bodyContent}</ModalBody>

        <ModalFooter align="end">
          <div style={{ display: "flex", gap: 8 }}>
            <Button size="medium" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button size="medium" variant="primary" onClick={close}>
              Confirm
            </Button>
          </div>
        </ModalFooter>
      </Modal>
    </>
  );
}

export const BasicModal = {
  args: {
    _title: "Basic Modal",
    _bodyContent: "Hello world!",
  },
};

export const WithMaxHeight = {
  args: {
    _title: "Body scrolls!",
    _bodyContent:
      `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`.repeat(
        5
      ),
    maxHeight: 400,
  },
};

export const CannotDismissOnClose = {
  render() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
      <>
        <Button size="medium" variant="primary" onClick={() => setOpen(true)}>
          Open Me
        </Button>

        <Modal open={open} onClose={close} persistent={false} width={720}>
          <ModalHeader>Choose Wisely</ModalHeader>

          <ModalBody>
            This modal won't dismiss unless you choose an action from below. Clicking outside will not work!
          </ModalBody>

          <ModalFooter align="end">
            <div style={{ display: "flex", gap: 8 }}>
              <Button size="medium" variant="secondary" onClick={close}>
                No pls
              </Button>
              <Button size="medium" variant="primary" onClick={close}>
                I accept my fate
              </Button>
            </div>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

export const LargeModal = {
  args: {
    _title: "Large Modal",
    _bodyContent: "This modal uses the large size variant.",
    size: "large",
  },
};

export const SmallModal = {
  args: {
    _title: "Small Modal",
    _bodyContent: "This is a compact modal.",
    size: "small",
  },
};
