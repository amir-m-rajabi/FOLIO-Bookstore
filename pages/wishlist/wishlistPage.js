import { renderHeader, initHeader } from "../../components/header/header.js";
import { renderFooter } from "../../components/footer/footer.js";
import { products } from "../../data/products.js";
import { subscribe, getState } from "../../js/store/store.js";
import { getWishlistItems , removeFromWishlist , clearWishlist } from "../../js/store/wishlist.js";
import { addToCart , updateCartQuantity } from "../../js/store/cart.js";


// ==========================================
// DOM ELEMENTS
// ==========================================

const headerRoot = document.querySelector(".header");
const footerRoot = document.querySelector(".footer");
const wishlistPageRoot = document.querySelector(".wishlist-page-section");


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

const HEART_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
`;

const CART_ICON = `
    <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
    </svg>
`;


// ==========================================
// FORMAT PRICE
// ==========================================

function formatPrice(price) {
    return `$${Number(price).toFixed(2)}`;
}


// ==========================================
// WISHLIST DATA
// ==========================================

function getWishlistProducts() {
    return getWishlistItems()
        .map(productId => {
            const product = products.find(
                item => String(item.id) === productId
            );

            return product || null;
        })
        .filter(Boolean);
}


// ==========================================
// RENDER BREADCRUMB
// ==========================================

function renderBreadcrumb() {
    return `
        <div class="wishlist-page__breadcrumb">

            <a href="../../index.html">
                ${HOME_ICON}
                <span>Home</span>
            </a>

            <span class="wishlist-page__breadcrumb-separator">/</span>

            <span class="wishlist-page__breadcrumb-current">
                Wishlist
            </span>

        </div>
    `;
}


// ==========================================
// RENDER WISHLIST ITEM
// ==========================================

function renderWishlistItem(product, state) {

    const quantity = state.cart[product.id] || 0;
    const isOutOfStock = product.stock <= 0;
    const isAtMaxStock = quantity >= product.stock;

    return `
        <article
            class="wishlist-item"
            data-product-id="${product.id}"
        >

            <a
                href="../../pages/product/product.html?id=${product.id}"
                class="wishlist-item__image-link"
            >
                <img
                    src="../../${product.coverImage}"
                    alt="${product.title}"
                    class="wishlist-item__image"
                />
            </a>

            <div class="wishlist-item__details">

                <div class="wishlist-item__info">

                    <h3 class="wishlist-item__title">
                        <a href="../../pages/product/product.html?id=${product.id}">
                            ${product.title}
                        </a>
                    </h3>

                    <p class="wishlist-item__author">
                        ${product.author}
                    </p>

                    <span class="wishlist-item__price">
                        ${formatPrice(product.price)}
                    </span>

                </div>

                <div class="wishlist-item__actions">

                    <div
                        class="wishlist-item__cart-control"
                        data-stock="${product.stock}"
                    >

                        ${
                            isOutOfStock
                                ? `
                                    <span class="wishlist-item__out-of-stock">
                                        Out of Stock
                                    </span>
                                `
                                : quantity > 0
                                    ? `
                                        <div class="wishlist-item__quantity">

                                            <button
                                                type="button"
                                                data-action="decrease"
                                                ${quantity <= 0 ? "disabled" : ""}
                                                aria-label="Decrease quantity"
                                            >
                                                −
                                            </button>

                                            <span>${quantity}</span>

                                            <button
                                                type="button"
                                                data-action="increase"
                                                ${isAtMaxStock ? "disabled" : ""}
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>

                                        </div>
                                    `
                                    : `
                                        <button
                                            type="button"
                                            class="wishlist-item__add-cart"
                                            data-action="add-to-cart"
                                        >
                                            ${CART_ICON}
                                            <span>Add to Cart</span>
                                        </button>
                                    `
                        }

                    </div>

                    <button
                        type="button"
                        class="wishlist-item__remove"
                        data-action="remove"
                        aria-label="Remove ${product.title} from wishlist"
                    >
                        ${HEART_ICON}
                        <span>Remove</span>
                    </button>

                </div>

            </div>

        </article>
    `;
}


// ==========================================
// RENDER EMPTY WISHLIST
// ==========================================

function renderEmptyWishlist() {
    return `
        <div class="wishlist-empty">

            <div class="wishlist-empty__icon">
                ${HEART_ICON}
            </div>

            <h2>Your Wishlist Is Empty</h2>

            <p>
                Keep track of the books you love and discover your next great read.
            </p>

            <a href="../shop/shop.html" class="wishlist-empty__button">
                Explore Books
            </a>

        </div>
    `;
}


// ==========================================
// RENDER WISHLIST PAGE
// ==========================================

function renderWishlistPage() {

    const wishlistProducts = getWishlistProducts();
    const state = getState();

    if (wishlistProducts.length === 0) {

        return `
            <div class="wishlist-page">

                <div class="wishlist-page__header">

                    ${renderBreadcrumb()}

                    <h1 class="wishlist-page__title">
                        My Wishlist
                    </h1>

                </div>

                ${renderEmptyWishlist()}

            </div>
        `;
    }

    return `
        <div class="wishlist-page">

            <div class="wishlist-page__header">

                ${renderBreadcrumb()}

                <div class="wishlist-page__heading">

                    <h1 class="wishlist-page__title">
                        My Wishlist
                    </h1>

                    <span class="wishlist-page__count">
                        ${wishlistProducts.length}
                        ${wishlistProducts.length === 1 ? "Item" : "Items"}
                    </span>

                </div>

            </div>

            <section class="wishlist-items">

                <div class="wishlist-items__header">

                    <h2>Saved Books</h2>

                    <button
                        type="button"
                        class="wishlist-items__clear"
                        data-action="clear"
                    >
                        Clear Wishlist
                    </button>

                </div>

                <div class="wishlist-items__list">

                    ${wishlistProducts
                        .map(product => renderWishlistItem(product, state))
                        .join("")}

                </div>

            </section>

        </div>
    `;
}


// ==========================================
// HANDLE WISHLIST ACTIONS
// ==========================================

function handleWishlistActions(event) {

    const actionButton = event.target.closest("[data-action]");

    if (!actionButton || !wishlistPageRoot.contains(actionButton)) {
        return;
    }

    const action = actionButton.dataset.action;

    if (action === "clear") {
        clearWishlist();
        return;
    }

    const wishlistItem = actionButton.closest(".wishlist-item");

    if (!wishlistItem) {
        return;
    }

    const productId = wishlistItem.dataset.productId;

    const product = products.find(
        item => String(item.id) === productId
    );

    if (!product) {
        return;
    }

    const currentQuantity = getState().cart[productId] || 0;

    switch (action) {

        case "remove": {
            removeFromWishlist(productId);
            break;
        }

        case "add-to-cart": {
            if (product.stock > 0 && currentQuantity === 0) {
                addToCart(productId, 1);
            }
            break;
        }

        case "increase": {
            if (currentQuantity < product.stock) {
                updateCartQuantity(productId, currentQuantity + 1);
            }
            break;
        }

        case "decrease": {
            if (currentQuantity > 0) {
                updateCartQuantity(productId, currentQuantity - 1);
            }
            break;
        }

    }

}


// ==========================================
// INITIALIZE WISHLIST PAGE
// ==========================================

function initWishlistPage(root) {

    root.addEventListener("click", handleWishlistActions);

    subscribe(() => {
        root.innerHTML = renderWishlistPage();
    });

}


// ==========================================
// INITIALIZE PAGE
// ==========================================

headerRoot.innerHTML = renderHeader("../../", "wishlist");
initHeader(headerRoot);

footerRoot.innerHTML = renderFooter("../../");

wishlistPageRoot.innerHTML = renderWishlistPage();
initWishlistPage(wishlistPageRoot);