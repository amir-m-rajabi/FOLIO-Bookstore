import { renderHeader, initHeader } from "../../components/header/header.js";
import { renderFooter } from "../../components/footer/footer.js";
import { products } from "../../data/products.js";
import { subscribe } from "../../js/store/store.js";
import { getCartItems , updateCartQuantity , removeFromCart , clearCart } from "../../js/store/cart.js";

// ==========================================
// DOM ELEMENTS
// ==========================================

const headerRoot = document.querySelector(".header");
const footerRoot = document.querySelector(".footer");
const cartPageRoot = document.querySelector(".cart-page-section");


// ==========================================
// ICONS
// ==========================================

const HOME_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-7h6v7" />
    </svg>
`;

const REMOVE_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="m19 6-1 14H6L5 6" />
        <path d="M10 11v5" />
        <path d="M14 11v5" />
    </svg>
`;


// ==========================================
// CART DATA
// ==========================================

function getCartProducts() {
    return getCartItems()
        .map(cartItem => {
            const product = products.find(
                item => String(item.id) === cartItem.productId
            );

            if (!product) {
                return null;
            }

            return {
                ...product,
                quantity: cartItem.quantity
            };
        })
        .filter(Boolean);
}


// ==========================================
// FORMAT PRICE
// ==========================================

function formatPrice(price) {
    return `$${Number(price).toFixed(2)}`;
}


// ==========================================
// RENDER BREADCRUMB
// ==========================================

function renderBreadcrumb() {
    return `
        <div class="cart-page__breadcrumb">

            <a href="../../index.html">
                ${HOME_ICON}
                <span>Home</span>
            </a>

            <span class="cart-page__breadcrumb-separator">/</span>

            <span class="cart-page__breadcrumb-current">
                Shopping Cart
            </span>

        </div>
    `;
}


// ==========================================
// RENDER CART ITEM
// ==========================================

function renderCartItem(product) {
    const isOutOfStock = product.stock <= 0;
    const isAtMaxStock = product.quantity >= product.stock;

    return `
        <article class="cart-item" data-product-id="${product.id}">

            <a
                href="../../pages/product/product.html?id=${product.id}"
                class="cart-item__image-link"
            >
                <img
                    src="../../${product.coverImage}"
                    alt="${product.title}"
                    class="cart-item__image"
                />
            </a>

            <div class="cart-item__details">

                <div class="cart-item__info">

                    <h3 class="cart-item__title">
                        <a href="../../pages/product/product.html?id=${product.id}">
                            ${product.title}
                        </a>
                    </h3>

                    <p class="cart-item__author">
                        ${product.author}
                    </p>

                </div>

                <div class="cart-item__bottom">

                    <div class="cart-item__actions">

                        <div class="cart-item__quantity">

                            <button
                                type="button"
                                class="cart-item__quantity-btn"
                                data-action="decrease"
                                ${isOutOfStock ? "disabled" : ""}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>

                            <span class="cart-item__quantity-value">
                                ${product.quantity}
                            </span>

                            <button
                                type="button"
                                class="cart-item__quantity-btn"
                                data-action="increase"
                                ${isOutOfStock || isAtMaxStock ? "disabled" : ""}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>

                        </div>

                        <button
                            type="button"
                            class="cart-item__remove"
                            data-action="remove"
                            aria-label="Remove ${product.title} from cart"
                        >
                            ${REMOVE_ICON}
                            <span>Remove</span>
                        </button>

                    </div>

                    <div class="cart-item__price">
                        ${formatPrice(product.price * product.quantity)}
                    </div>

                </div>

            </div>

        </article>
    `;
}


// ==========================================
// RENDER CART SUMMARY
// ==========================================

function renderCartSummary(cartProducts) {
    const subtotal = cartProducts.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    );

    const itemCount = cartProducts.reduce(
        (total, product) => total + product.quantity,
        0
    );

    return `
        <aside class="cart-summary">

            <h2 class="cart-summary__title">
                Order Summary
            </h2>

            <div class="cart-summary__row">
                <span>Items (${itemCount})</span>
                <span>${formatPrice(subtotal)}</span>
            </div>

            <div class="cart-summary__row">
                <span>Shipping</span>
                <span class="cart-summary__free">Free</span>
            </div>

            <div class="cart-summary__divider"></div>

            <div class="cart-summary__total">
                <span>Total</span>
                <span>${formatPrice(subtotal)}</span>
            </div>

            <button
                type="button"
                class="cart-summary__checkout"
                data-action="checkout"
            >
                Proceed to Checkout
            </button>

            <a
                href="../shop/shop.html"
                class="cart-summary__continue"
            >
                Continue Shopping
            </a>

        </aside>
    `;
}


// ==========================================
// RENDER EMPTY CART
// ==========================================

function renderEmptyCart() {
    return `
        <div class="cart-empty">

            <div class="cart-empty__icon">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
            </div>

            <h2>Your Cart Is Empty</h2>

            <p>
                Your next great read is waiting to be discovered.
            </p>

            <a href="../shop/shop.html" class="cart-empty__button">
                Explore Books
            </a>

        </div>
    `;
}


// ==========================================
// RENDER CART PAGE
// ==========================================

function renderCartPage() {
    const cartProducts = getCartProducts();

    const itemCount = cartProducts.reduce(
        (total, product) => total + product.quantity,
        0
    );

    if (cartProducts.length === 0) {
        return `
            <div class="cart-page">

                <div class="cart-page__header">

                    ${renderBreadcrumb()}

                    <h1 class="cart-page__title">
                        Shopping Cart
                    </h1>

                </div>

                ${renderEmptyCart()}

            </div>
        `;
    }

    return `
        <div class="cart-page">

            <div class="cart-page__header">

                ${renderBreadcrumb()}

                <div class="cart-page__heading">

                    <h1 class="cart-page__title">
                        Shopping Cart
                    </h1>

                    <span class="cart-page__count">
                        ${itemCount} ${itemCount === 1 ? "Item" : "Items"}
                    </span>

                </div>

            </div>

            <div class="cart-layout">

                <section class="cart-items">

                    <div class="cart-items__header">

                        <h2>Your Items</h2>

                        <button
                            type="button"
                            class="cart-items__clear"
                            data-action="clear"
                        >
                            Clear Cart
                        </button>

                    </div>

                    <div class="cart-items__list">
                        ${cartProducts.map(renderCartItem).join("")}
                    </div>

                </section>

                ${renderCartSummary(cartProducts)}

            </div>

        </div>
    `;
}


// ==========================================
// HANDLE CART ACTIONS
// ==========================================

function handleCartActions(event) {
    const actionButton = event.target.closest("[data-action]");

    if (!actionButton || !cartPageRoot.contains(actionButton)) {
        return;
    }

    const action = actionButton.dataset.action;

    if (action === "checkout") {
        alert("Checkout is a demo feature and is not available yet.");
        return;
    }

    if (action === "clear") {
        clearCart();
        return;
    }

    const cartItem = actionButton.closest(".cart-item");

    if (!cartItem) {
        return;
    }

    const productId = cartItem.dataset.productId;

    const product = products.find(
        item => String(item.id) === productId
    );

    if (!product) {
        return;
    }

    const cartItemData = getCartItems().find(
        item => item.productId === productId
    );

    if (!cartItemData) {
        return;
    }

    const currentQuantity = cartItemData.quantity;

    switch (action) {

        case "increase": {
            if (currentQuantity < product.stock) {
                updateCartQuantity(productId, currentQuantity + 1);
            }

            break;
        }

        case "decrease": {
            updateCartQuantity(productId, currentQuantity - 1);
            break;
        }

        case "remove": {
            removeFromCart(productId);
            break;
        }

    }
}


// ==========================================
// INITIALIZE CART PAGE
// ==========================================

function initCartPage(root) {
    root.addEventListener("click", handleCartActions);

    subscribe(() => {
        root.innerHTML = renderCartPage();
    });
}


// ==========================================
// INITIALIZE PAGE
// ==========================================

headerRoot.innerHTML = renderHeader("../../", "cart");
initHeader(headerRoot);

footerRoot.innerHTML = renderFooter("../../");

cartPageRoot.innerHTML = renderCartPage();
initCartPage(cartPageRoot);