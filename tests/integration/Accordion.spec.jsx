import React from "react";
import { screen } from "@testing-library/react";
import { setup } from "../helpers/jest_helper";
import Button from "../../src/components/Button";
import Accordion, { AccordionContent, AccordionTrigger } from "../../src/components/accordion/Accordion";

describe("Accordion", () => {
  function renderAccordion(props = {}) {
    return setup(
      <Accordion {...props}>
        <AccordionTrigger>
          <Button size="small" variant="primary">
            Toggle
          </Button>
        </AccordionTrigger>
        <AccordionContent>
          <p>Accordion body content</p>
        </AccordionContent>
      </Accordion>
    );
  }

  it("is collapsed by default", () => {
    renderAccordion();

    expect(screen.queryByText("Accordion body content")).not.toBeInTheDocument();
  });

  it("expands when the trigger is clicked", async () => {
    const { user } = renderAccordion();

    await user.click(screen.getByText("Toggle"));

    expect(screen.getByText("Accordion body content")).toBeInTheDocument();
  });

  it("collapses when the trigger is clicked again", async () => {
    const { user } = renderAccordion();

    await user.click(screen.getByText("Toggle"));
    expect(screen.getByText("Accordion body content")).toBeInTheDocument();

    await user.click(screen.getByText("Toggle"));
    expect(screen.queryByText("Accordion body content")).not.toBeInTheDocument();
  });

  it("renders open initially when initialOpen is true", () => {
    renderAccordion({ initialOpen: true });

    expect(screen.getByText("Accordion body content")).toBeInTheDocument();
  });

  it("supports controlled mode via the open prop", async () => {
    const { rerender } = setup(
      <Accordion open={false}>
        <AccordionTrigger>
          <Button size="small" variant="primary">
            Toggle
          </Button>
        </AccordionTrigger>
        <AccordionContent>
          <p>Controlled content</p>
        </AccordionContent>
      </Accordion>
    );

    expect(screen.queryByText("Controlled content")).not.toBeInTheDocument();

    rerender(
      <Accordion open={true}>
        <AccordionTrigger>
          <Button size="small" variant="primary">
            Toggle
          </Button>
        </AccordionTrigger>
        <AccordionContent>
          <p>Controlled content</p>
        </AccordionContent>
      </Accordion>
    );

    expect(screen.getByText("Controlled content")).toBeInTheDocument();
  });
});
