import { describe, it, expect, vi } from "vitest";
import { render, screen, waitForElementToBeRemoved } from "@testing-library/react";
import {createMemoryRouter} from 'react-router-dom'
import routes from "../routes";
import { RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes)

vi.mock("../components/Card.jsx", () => ({
    default: vi.fn(({id, price, title}) => <p>id: {id}, price: {price}, title: {title}</p>)
}))

window.fetch = vi.fn(() => {
    const products = [
        {
            id: 1,
            price: 50.05,
            title: "product 1",
        },
        {
            id: 2,
            price: 72.12,
            title: "product 2",
        }
    ]

    return Promise.resolve({
        json: () => Promise.resolve(products),
        ok: true
    })
})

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
        const shopLink = screen.getByRole("link", {name: "Shop"})
        await user.click(shopLink)
        const loading = screen.getByRole("heading", {name: /Loading+/i})
        expect(loading).toBeInTheDocument()
        await waitForElementToBeRemoved(loading)
        expect(page).toMatchSnapshot();
    });
});
