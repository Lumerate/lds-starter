import { useState } from "react";
import Button from "../src/components/Button";
import Accordion, { AccordionContent, AccordionTrigger } from "../src/components/accordion/Accordion";
import AccordionHeading from "../src/components/accordion/AccordionHeading";

export default {
  title: "LDS/Accordion",
  component: Accordion,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
};

export const BasicAccordion = {
  render() {
    return (
      <Accordion>
        <AccordionTrigger>
          <Button size="small" variant="primary">
            Click me to expand!
          </Button>
        </AccordionTrigger>
        <AccordionContent>Some dope content here</AccordionContent>
      </Accordion>
    );
  },
};

export const ControlledAccordion = {
  render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button size="small" variant="secondary" onClick={() => setOpen(!open)}>
          The real control is here. Clicking me toggles it
        </Button>
        <br /> <br />
        <Accordion open={open}>
          <AccordionTrigger>
            <Button size="small" variant="primary">
              Clicking the Trigger does nothing...
            </Button>
          </AccordionTrigger>
          <AccordionContent>
            <p>This content is controlled externally!</p>
          </AccordionContent>
        </Accordion>
      </>
    );
  },
};

export const InitiallyOpen = {
  render() {
    return (
      <Accordion initialOpen>
        <AccordionTrigger>
          <Button size="small" variant="primary">
            This one is opened initially
          </Button>
        </AccordionTrigger>

        <AccordionContent>
          <span>wassup</span>
        </AccordionContent>
      </Accordion>
    );
  },
};

export const DismissFromInside = {
  render() {
    const [open, setOpen] = useState(false);

    return (
      <Accordion open={open} style={{ width: 400 }}>
        <AccordionTrigger>
          <Button size="small" variant="primary" onClick={() => setOpen(!open)}>
            Expand me
          </Button>
        </AccordionTrigger>
        <AccordionContent>
          <div style={{ padding: 4 }}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.{" "}
            </p>
            <Button size="xSmall" variant="secondary" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        </AccordionContent>
      </Accordion>
    );
  },
};

export const WithScrolling = {
  render() {
    return (
      <Accordion style={{ width: 400 }}>
        <AccordionTrigger>
          <Button size="medium" variant="secondary">
            Scrolling content below
          </Button>
        </AccordionTrigger>

        <AccordionContent>
          <div style={{ height: 200, overflowY: "auto", padding: 2 }}>
            <span>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris. eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum
              dolor sit amet, consectetur adipiscing elit, sed do Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris. eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </span>
            <Button size="xSmall" variant="secondary">
              hi
            </Button>
          </div>
        </AccordionContent>
      </Accordion>
    );
  },
};

export const WithoutLazyLoading = {
  render() {
    return (
      <Accordion>
        <AccordionTrigger>
          <Button size="medium" variant="secondary">
            Not lazy loaded
          </Button>
        </AccordionTrigger>

        <AccordionContent lazy={false}>
          <span>This content was eager-loaded!</span>
        </AccordionContent>
      </Accordion>
    );
  },
};

export const NestedAccordion = {
  render() {
    return (
      <Accordion>
        <AccordionTrigger>
          <Button size="medium" variant="secondary">
            Level 1
          </Button>
        </AccordionTrigger>

        <AccordionContent lazy={false} className="1">
          <p>w00t</p>
          <Accordion>
            <AccordionTrigger>
              <Button size="medium" variant="secondary">
                Level 2.1
              </Button>
            </AccordionTrigger>

            <AccordionContent lazy={false} className="2.1">
              <span>2.1 content</span>
            </AccordionContent>
          </Accordion>

          <Accordion>
            <AccordionTrigger>
              <Button size="medium" variant="secondary">
                Level 2.2
              </Button>
            </AccordionTrigger>

            <AccordionContent lazy={false} className="2.2">
              <span>2.2 content</span>
            </AccordionContent>
          </Accordion>
        </AccordionContent>
      </Accordion>
    );
  },
};
