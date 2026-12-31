import { getState, subscribe } from "../../js/store/store.js";
import { addToCart, updateCartQuantity } from "../../js/store/cart.js";
import { toggleWishlist } from "../../js/store/wishlist.js";

const HEART_ICON = `
    <svg viewBox="0 0 24 24" fill="none">
        <path
            d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        />
    </svg>
`;

const CART_ICON = `
    <svg viewBox="0 0 24 24" fill="none">
        <path
            d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"
        />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
    </svg>
`;

const formatPrice = (price) => {
    return `$${Number(price).toFixed(2)}`;
};

const formatReviews = (count) => {
    if (count >= 1000) {
        return `(${(count / 1000).toFixed(1)}k)`;
    }

    return `(${count})`;
};

const getProductBadge = (product) => {
    const collections = product.collections || [];

    if (collections.includes("best-sellers")) {
        return "Best Seller";
    }

    if (collections.includes("new-arrivals")) {
        return "New Arrival";
    }

    if (collections.includes("featured")) {
        return "Featured";
    }

    return "";
};


// ==========================================
// CREATE PRODUCT CARD
// ==========================================

export const createProductCard = (product, basePath) => {

    const badge = getProductBadge(product);

    return `
        <article
            class="product-card"
            data-product-id="${product.id}"
        >
            <div class="product-card__visual">

                ${badge ? `<span class="product-card__badge">${badge}</span>` : ""}

                <button
                    class="product-card__wishlist"
                    type="button"
                    data-product-id="${product.id}"
                    aria-label="Add ${product.title} to wishlist"
                >
                    ${HEART_ICON}
                </button>

                <a
                    href="${basePath}pages/product/product.html?id=${product.id}"
                    class="product-card__image-link"
                    draggable="false"
                >
                    <img
                        src="${basePath}${product.coverImage}"
                        alt="${product.title} book cover"
                        class="product-card__image"
                        loading="lazy"
                        draggable="false"
                    />
                </a>

            </div>

            <div class="product-card__content">

                <div class="product-card__details">

                    <h3 class="product-card__title">
                        <a href="${basePath}pages/product/product.html?id=${product.id}">
                            ${product.title}
                        </a>
                    </h3>

                    <p class="product-card__author">
                        ${product.author}
                    </p>

                </div>

                <div class="product-card__rating">

                    <span class="product-card__star">★</span>

                    <span class="product-card__score">
                        ${Number(product.rating).toFixed(1)}
                    </span>

                    <span class="product-card__reviews">
                        ${formatReviews(product.reviewCount)}
                    </span>

                </div>

                <div class="product-card__footer">

                    <div class="product-card__price">

                        <span class="product-card__current-price">
                            ${formatPrice(product.price)}
                        </span>

                        ${
                            product.oldPrice
                                ? `
                                    <span class="product-card__old-price">
                                        ${formatPrice(product.oldPrice)}
                                    </span>
                                `
                                : ""
                        }

                    </div>

                    <div
                        class="product-card__cart-control"
                        data-product-id="${product.id}"
                        data-stock="${product.stock}"
                    >

                        ${
                            product.stock > 0
                                ? `
                                    <button
                                        class="product-card__cart"
                                        type="button"
                                        aria-label="Add ${product.title} to cart"
                                    >
                                        ${CART_ICON}
                                    </button>

                                    <div class="product-card__quantity">

                                        <button
                                            class="product-card__quantity-btn product-card__quantity-btn--decrease"
                                            type="button"
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>

                                        <span class="product-card__quantity-value">1</span>

                                        <button
                                            class="product-card__quantity-btn product-card__quantity-btn--increase"
                                            type="button"
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>

                                    </div>
                                `
                                : `
                                    <span class="product-card__out-of-stock">
                                        Out of Stock
                                    </span>
                                `
                        }

                    </div>

                </div>

            </div>

        </article>
    `;
};


// ==========================================
// SYNC PRODUCT CARDS WITH STORE
// ==========================================

export function syncProductCards(root = document) {

    const state = getState();

    const productCards = root.querySelectorAll(".product-card");

    productCards.forEach((card) => {

        const productId = card.dataset.productId;

        const cartControl = card.querySelector(
            ".product-card__cart-control"
        );

        const quantityValue = card.querySelector(
            ".product-card__quantity-value"
        );

        const wishlistButton = card.querySelector(
            ".product-card__wishlist"
        );

        const quantity = state.cart[productId] || 0;

        const isInWishlist = state.wishlist.includes(productId);


        // Cart

        if (cartControl) {

            cartControl.classList.toggle(
                "is-active",
                quantity > 0
            );

            if (quantityValue) {
                quantityValue.textContent = quantity;
            }

        }


        // Wishlist

        if (wishlistButton) {

            wishlistButton.classList.toggle(
                "is-active",
                isInWishlist
            );

            wishlistButton.setAttribute(
                "aria-label",
                isInWishlist
                    ? "Remove from wishlist"
                    : "Add to wishlist"
            );

        }

    });

}


// ==========================================
// PRODUCT CARD STATE MANAGEMENT
// ==========================================

export function initProductCards(root = document) {


    // --------------------------------------
    // INITIAL STATE
    // --------------------------------------

    syncProductCards(root);


    // --------------------------------------
    // STORE SUBSCRIPTION
    // --------------------------------------

    const unsubscribe = subscribe(() => {

        syncProductCards(root);

    });


    // --------------------------------------
    // PRODUCT CARD EVENTS
    // --------------------------------------

    root.addEventListener("click", (event) => {

        const button = event.target.closest("button");

        if (!button || !root.contains(button)) return;

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const productId = productCard.dataset.productId;


        // Wishlist

        if (button.classList.contains("product-card__wishlist")) {

            toggleWishlist(productId);

            return;
        }


        // Cart

        const cartControl = button.closest(
            ".product-card__cart-control"
        );

        if (!cartControl) return;

        const stock = Number(cartControl.dataset.stock);

        const currentQuantity = getState().cart[productId] || 0;

        let nextQuantity = currentQuantity;


        if (button.classList.contains("product-card__cart")) {

            nextQuantity = 1;

        } else if (
            button.classList.contains(
                "product-card__quantity-btn--increase"
            )
        ) {

            nextQuantity = Math.min(
                currentQuantity + 1,
                stock
            );

        } else if (
            button.classList.contains(
                "product-card__quantity-btn--decrease"
            )
        ) {

            nextQuantity = Math.max(
                currentQuantity - 1,
                0
            );

        } else {

            return;
        }


        if (nextQuantity > currentQuantity && currentQuantity === 0) {

            addToCart(productId, nextQuantity);

        } else {

            updateCartQuantity(productId, nextQuantity);

        }

    });


    // --------------------------------------
    // CLEANUP
    // --------------------------------------

    return unsubscribe;

}