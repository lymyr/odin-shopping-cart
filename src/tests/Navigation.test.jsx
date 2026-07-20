import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {createMemoryRouter} from 'react-router-dom'
import routes from "../routes";
import { RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes)

describe("Header navigation", () => {
    it("renders and navigates to home page", async () => {
        const page = render(<RouterProvider router={router} />);
        expect(page).toMatchSnapshot();
        const user = userEvent.setup()
        const cartLink = screen.getByRole("link", {name: /Cart+/})
        await user.click(cartLink)
        const homeLink = screen.getByRole("link", {name: /Home/})
        await user.click(homeLink)
        expect(page).toMatchSnapshot();
    });

    it("navigates to cart page", async () => {
        const page = render(<RouterProvider router={router} />);
        const user = userEvent.setup()
        const cartLink = screen.getByRole("link", {name: /Cart+/})
        await user.click(cartLink)
        expect(page).toMatchSnapshot();
    });

    it("navigates to shop page", async () => {
        const page = render(<RouterProvider router={router} />);
        const user = userEvent.setup()
        const cartLink = screen.getByRole("link", {name: "Shop"})
        await user.click(cartLink)
        expect(page).toMatchSnapshot();
    });
});
