import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Education } from "./Education";

it("previews only upper-level courses and leaves KAMSC fully visible", () => {
    render(<Education />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByRole("button", { name: /View all 9 courses/ })).toBeVisible();
    const [preview, highSchool] = screen.getAllByRole("list");
    expect(within(preview).getAllByRole("listitem").map(item => item.textContent.slice(0, 8)))
        .toEqual(["EECS 485", "EECS 489", "EECS 484", "EECS 481"]);
    expect(within(highSchool).getAllByRole("listitem")).toHaveLength(4);
});

it("opens all nine courses in two groups and closes the dialog", () => {
    render(<Education />);
    // jsdom lacks the browser's modal API.
    const element = document.querySelector("dialog")!;
    element.showModal = () => { element.open = true; };
    element.close = () => { element.open = false; };
    fireEvent.click(screen.getByRole("button", { name: /View all/ }));
    const dialog = within(screen.getByRole("dialog", { name: "University of Michigan" }));
    expect(dialog.getByRole("heading", { name: "Upper-Level Computer Science" })).toBeVisible();
    expect(dialog.getByRole("heading", { name: "Foundational Computer Science" })).toBeVisible();
    expect(dialog.getAllByRole("listitem").map(item => item.textContent.slice(0, 8)))
        .toEqual(["EECS 485", "EECS 489", "EECS 484", "EECS 481",
            "EECS 281", "EECS 370", "EECS 280", "EECS 203", "EECS 201"]);
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
});
