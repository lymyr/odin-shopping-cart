import { describe, it, expect } from "vitest";
import { render, screen, waitForElementToBeRemoved } from "@testing-library/react";
import {createMemoryRouter } from 'react-router-dom'
import routes from "../routes";
import { RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes)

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

window.fetch = vi.fn(() => {
    return new Promise((resolve) => resolve({
        json: () => Promise.resolve(products),
        ok: true
    }))
})

function getCartAmount() {
    const link = screen.getByRole("link", {name: /cart+/i})
    const amount = parseInt(link.textContent.split(" ")[1])
    return amount
}

function getTotalAmount() {
    const total = screen.getByTestId("total")
    const amount = parseFloat(total.textContent.split(" ")[1].slice(1, total.textContent.length))
    return amount
}

function mySetup() {
    const page = render(<RouterProvider router={router} />);
    const user = userEvent.setup()
    return {page, user}
}
function getCards() {
    const submitBtns = screen.getAllByRole("button", {name: /Add to Cart|Apply+/i})
    const inputFields = screen.getAllByRole("textbox");
    const incBtns = screen.getAllByRole("button", {name: "+"})
    const decBtns = screen.getAllByRole("button", {name: "-"})
    const titles = screen.getAllByTestId("title")
    const prices = screen.getAllByTestId("price")

    const card = []
    for (let i = 0; i < submitBtns.length; i++) {
        card.push({
            submitBtn: submitBtns[i],
            inputField: inputFields[i],
            incBtn: incBtns[i],
            decBtn: decBtns[i],
            title: titles[i],
            price: prices[i]
        })
    }
    return card
}

async function shopSetup() {
    const {page, user} = mySetup()
    const navLinks = screen.getAllByRole("link")
    await user.click(navLinks[1])
    // i used my own cache so loading won't appear on future test loads
    const loading = screen.queryByRole("heading", {name: /Loading/i}) 
    if (loading) 
        await waitForElementToBeRemoved(loading)

    return {page, user}
}

async function cartSetup() {
    const {page, user} = await shopSetup()
    const navLinks = screen.getAllByRole("link")
    
    const shopCards = getCards()
    await user.type(shopCards[0].inputField, "{backspace}30")
    await user.click(shopCards[0].submitBtn)
    await user.type(shopCards[1].inputField, "{backspace}25")
    await user.click(shopCards[1].submitBtn)
    await user.click(navLinks[2])

    return {page, user}
} 

describe("footer interactions", () => {
    it("shouldn't be able to checkout if there are no items in cart", async () => {
        const {user} = mySetup()
        const checkoutBtn = screen.getByRole("button", {name: "Checkout"})
        const homeHeader = screen.getByRole("heading", {name: /Hey! Plz buy our products+/i})
        await user.click(checkoutBtn)
        expect(homeHeader).toBeInTheDocument()
    })

    it("navigates to cart if there are products in cart", async () => {
        const {user} = await shopSetup()
        const checkoutBtn = screen.getByRole("button", {name: "Checkout"})
        const cards = getCards()
        await user.click(cards[0].submitBtn)
        await user.click(checkoutBtn)
        expect(screen.getByText(cards[0].title.textContent)).toBeInTheDocument()
        expect(screen.queryByText(cards[1].title.textContent)).toBeNull()
    })
})


describe("Adding items to cart", () => {
    it("should add items to cart", async () => {
        const {user} = await shopSetup()
        const card = getCards()

        expect(getCartAmount()).toBe(0)
        await user.click(card[0].submitBtn)
        expect(getCartAmount()).toBe(1)
        await user.click(card[0].submitBtn)
        expect(getCartAmount()).toBe(2)
        await user.click(card[1].submitBtn)
        await user.click(card[1].submitBtn)
        await user.click(card[0].submitBtn)
        expect(getCartAmount()).toBe(5)
    })

    it("renders only added items to cart", async () => {
        const {user} = await shopSetup()
        const navLinks = screen.getAllByRole("link")
        const shopCards = getCards()
        await user.click(shopCards[0].submitBtn)
        await user.click(shopCards[0].submitBtn)
        await user.click(navLinks[2])
        const cartCards = getCards()
        expect(shopCards[0].title).toEqual(cartCards[0].title)
        expect(cartCards.length).toBe(1)
        expect(cartCards[0].inputField.value).toBe("2")
    })
})

describe("Card interactions", () => {
    it("increases items if the increase button was pressed", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        expect(card[0].inputField.value).toBe("1")
        await user.click(card[0].incBtn)
        expect(card[0].inputField.value).toBe("2")
        expect(card[1].inputField.value).toBe("1")
        await user.type(card[1].inputField, "{arrowleft}1")
        await user.click(card[1].incBtn)
        await user.click(card[1].incBtn)
        await user.click(card[1].incBtn)
        expect(card[1].inputField.value).toBe("14")
    })

    it("shouldn't decrease item amount to 0", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        expect(card[0].inputField.value).toBe("1")
        await user.click(card[0].decBtn)
        await user.click(card[0].decBtn)
        await user.click(card[0].decBtn)
        expect(card[0].inputField.value).toBe("1")
    })

    it("decreases items if the decrease button was pressed", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        await user.click(card[1].incBtn)
        await user.click(card[1].incBtn)
        await user.click(card[1].incBtn)
        await user.click(card[1].decBtn)
        expect(card[1].inputField.value).toBe("3")
        await user.click(card[1].decBtn)
        await user.click(card[1].decBtn)
        expect(card[1].inputField.value).toBe("1")
    })

    it("accepts user inputs", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        await user.type(card[0].inputField, "1")
        expect(card[0].inputField.value).toBe("11")
        await user.type(card[0].inputField, "2")
        await user.type(card[0].inputField, '{backspace}{backspace}{backspace}')
        expect(card[0].inputField.value).toBe("")
        await user.type(card[0].inputField, '67')
        expect(card[0].inputField.value).toBe("67")
    })

    it("rejects invalid user inputs", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        await user.type(card[0].inputField, ".!lmao")
        expect(card[0].inputField.value).toBe("1")
        await user.type(card[0].inputField, "shees3h")
        expect(card[0].inputField.value).toBe("13")
        await user.type(card[0].inputField, "{backspace}{backspace}cringe{space}43{arrowleft}0{arrowright}2")
        expect(card[0].inputField.value).toBe("4032")
    })

    it("disables add to cart button if input is invalid", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        await user.type(card[0].inputField, "{backspace}")
        await user.click(card[0].submitBtn)
        expect(getCartAmount()).toBe(0)
    })

    it("resets input field after adding to cart", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        await user.type(card[0].inputField, "3")
        expect(card[0].inputField.value).toBe("13")
        await user.click(card[0].submitBtn)
        expect(card[0].inputField.value).toBe("1")
    })

    it("shows dynamic pricing based on amount", async () => {
        const {user} = await shopSetup()
        const card = getCards()
        expect(card[0].price.textContent).toBe("$"+products[0].price.toString())
        await user.click(card[0].incBtn)
        await user.click(card[0].incBtn)
        expect(card[0].price.textContent).toBe("$"+(Math.round(products[0].price*3*100)/100).toString())
    })
})

describe("Cart interactions", () => {
    it("changes total items and total price", async () => {
        const {user} = await cartSetup()
        const cards = getCards()
        await user.click(cards[0].decBtn)
        await user.click(cards[0].decBtn)
        await user.click(cards[0].decBtn)
        expect(getTotalAmount()).toBe(((30*(products[0].price*100))/100) + ((25*(products[1].price*100)))/100)
        expect(getCartAmount()).toBe(30+25)
        await user.click(cards[0].submitBtn)
        expect(getTotalAmount()).toBe(27*products[0].price + (25*products[1].price))
        expect(getCartAmount()).toBe(27+25)
    })

    it("deletes item from cart if amount is 0", async () => {
        const {user} = await cartSetup()
        const cards = getCards()
        await user.type(cards[0].inputField, "{backspace}{backspace}0")
        expect(getTotalAmount()).toBe(((30*(products[0].price*100))/100) + ((25*(products[1].price*100)))/100)
        expect(getCartAmount()).toBe(30+25)
        await user.click(cards[0].submitBtn)
        expect(getTotalAmount()).toBe(25*products[1].price)
        expect(getCartAmount()).toBe(25)
        const updatedCards = getCards()
        expect(cards[1]).toEqual(updatedCards[0])
    })
})