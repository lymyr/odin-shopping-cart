import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import {createMemoryRouter} from 'react-router-dom'
import routes from "../routes";
import { RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes)

describe("Basic renders and navigation", () => {
    beforeEach(() => {
        render(<RouterProvider router={router} />);
    })

    it("renders home page", () => {
        expect(screen.getByRole("heading").textContent).toMatch(/Home/i);
    });

    it("navigates to cart page", async () => {
        const user = userEvent.setup()
        const cartLink = screen.getByRole("link", {name: "Cart"})
        await user.click(cartLink)
        expect(screen.getByRole("heading").textContent).toMatch(/Cart/i);
    });

    it("navigates to shop page", async () => {
        const user = userEvent.setup()
        const cartLink = screen.getByRole("link", {name: "Shop"})
        await user.click(cartLink)
        expect(screen.getByRole("heading").textContent).toMatch(/Shop/i);
    });
});
