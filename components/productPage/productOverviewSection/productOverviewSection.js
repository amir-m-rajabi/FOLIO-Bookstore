import { getCartQuantity , addToCart , updateCartQuantity , removeFromCart } from "../../../js/store/cart.js";
import { toggleWishlist , isInWishlist } from "../../../js/store/wishlist.js";
import { subscribe } from "../../../js/store/store.js";

const HOME_ICON = `
    <svg viewBox="0 0 24 24" fill="none">
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-7h6v7" />
    </svg>
`;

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

const STAR_ICON = `
    <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.08 6.28L12 17.17l-5.63 2.96 1.08-6.28L2.9 9.4l6.3-.9L12 2.8Z" />
    </svg>
`;


// Convert slug into readable text
function formatLabel(value) {
    return value
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


export function renderProductOverview(product) {

    const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

    const isAvailable = product.stock > 0;

    const categoryLabel = formatLabel(product.category);
    const genreLabel = formatLabel(product.genre);

    return `
        <div class="product-overview__container">

            <!-- Breadcrumb -->

            <nav class="product-overview__breadcrumb">

                <ol class="breadcrumb__list">

                    <li class="breadcrumb__item">

                        <a href="../../index.html" class="breadcrumb__link breadcrumb__home">
                            ${HOME_ICON}
                            <span>Home</span>
                        </a>

                    </li>

                    <li class="breadcrumb__item">
                        <span class="breadcrumb__separator">/</span>

                        <a href="../shop/shop.html" class="breadcrumb__link">
                            Shop
                        </a>
                    </li>

                    <li class="breadcrumb__item">
                        <span class="breadcrumb__separator">/</span>

                        <a href="../shop/shop.html?category=${product.category}" class="breadcrumb__link">
                            ${categoryLabel}
                        </a>
                    </li>

                    <li class="breadcrumb__item">
                        <span class="breadcrumb__separator">/</span>

                        <a href="../shop/shop.html?genre=${product.genre}" class="breadcrumb__link">
                            ${genreLabel}
                        </a>
                    </li>

                    <li class="breadcrumb__item">
                        <span class="breadcrumb__separator">/</span>

                        <span class="breadcrumb__current">
                            ${product.title}
                        </span>
                    </li>

                </ol>

            </nav>

            <!-- Product Content -->

            <div class="product-overview__content">

                <!-- Product Gallery -->

                <div class="product-gallery">

                    <div class="product-gallery__main">

                        <span class="product-gallery__decoration"></span>

                        <img
                            src="../../${product.coverImage}"
                            alt="${product.title} book cover"
                            class="product-gallery__image"
                        />

                    </div>

                    <div class="product-gallery__caption">
                        <span>FOLIO BOOK COLLECTION</span>
                        <span>01 / 01</span>
                    </div>

                </div>

                <!-- Product Summary -->

                <div class="product-summary">

                    <div class="product-summary__eyebrow">
                        <span class="product-summary__eyebrow-line"></span>
                        <span>${categoryLabel} / ${genreLabel}</span>
                    </div>

                    <h1 class="product-summary__title">
                        ${product.title}
                    </h1>

                    <p class="product-summary__author">
                        By <span>${product.author}</span>
                    </p>

                    <div class="product-summary__rating">

                        <div class="product-summary__stars">
                            ${STAR_ICON}
                            ${STAR_ICON}
                            ${STAR_ICON}
                            ${STAR_ICON}
                            ${STAR_ICON}
                        </div>

                        <span class="product-summary__rating-value">
                            ${Number(product.rating).toFixed(1)}
                        </span>

                        <a href="#product-reviews" class="product-summary__review-count">
                            ${product.reviewCount} Reviews
                        </a>

                    </div>

                    <div class="product-summary__divider"></div>

                    <p class="product-summary__description">
                        ${product.description}
                    </p>

                    <div class="product-summary__price">

                        <span class="product-summary__current-price">
                            ${formatPrice(product.price)}
                        </span>

                        ${
                            product.oldPrice
                                ? `
                                    <span class="product-summary__old-price">
                                        ${formatPrice(product.oldPrice)}
                                    </span>
                                `
                                : ""
                        }

                    </div>

                    <!-- Purchase Actions -->

                    <div class="product-summary__actions ${!isAvailable ? "is-unavailable" : ""}">

                        <div class="product-summary__quantity">

                            <button
                                type="button"
                                class="product-summary__quantity-btn"
                                data-action="decrease"
                            >
                                −
                            </button>

                            <span class="product-summary__quantity-value">1</span>

                            <button
                                type="button"
                                class="product-summary__quantity-btn"
                                data-action="increase"
                            >
                                +
                            </button>

                        </div>

                        <button
                            type="button"
                            class="product-summary__add-to-cart ${!isAvailable ? "is-disabled" : ""}"
                            ${!isAvailable ? "disabled" : ""}
                        >
                            ${CART_ICON}

                            <span>
                                ${isAvailable ? "ADD TO CART" : "OUT OF STOCK"}
                            </span>
                        </button>

                        <button
                            type="button"
                            class="product-summary__wishlist"
                            aria-label="Add to wishlist"
                        >
                            ${HEART_ICON}
                        </button>

                    </div>

                    <div class="product-summary__additional-info">

                        <span class="product-summary__details-title">
                            BOOK DETAILS
                        </span>

                        <div class="product-summary__details">

                            <div class="product-summary__detail-item">
                                <span>Published:</span>
                                <strong>${product.publicationYear}</strong>
                            </div>

                            <div class="product-summary__detail-item">
                                <span>Language:</span>
                                <strong>${formatLabel(product.language)}</strong>
                            </div>

                            <div class="product-summary__detail-item">
                                <span>Format:</span>
                                <strong>${formatLabel(product.format)}</strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    `;
}

export function initProductOverview(root, product) {

    const actions = root.querySelector(".product-summary__actions");

    if (!actions) return;

    const quantityValue = actions.querySelector(
        ".product-summary__quantity-value"
    );

    const decreaseButton = actions.querySelector(
        '[data-action="decrease"]'
    );

    const increaseButton = actions.querySelector(
        '[data-action="increase"]'
    );

    const addToCartButton = actions.querySelector(
        ".product-summary__add-to-cart"
    );

    const wishlistButton = actions.querySelector(
        ".product-summary__wishlist"
    );

    const productId = String(product.id);
    const stock = product.stock;


    // ==========================================
    // UPDATE PURCHASE UI
    // ==========================================

    const updatePurchaseUI = () => {

        const quantity = getCartQuantity(productId);

        quantityValue.textContent = quantity;

        decreaseButton.disabled = quantity <= 0;

        increaseButton.disabled = quantity >= stock;

        addToCartButton.classList.toggle(
            "is-in-cart",
            quantity > 0
        );

        if (stock <= 0) {

            addToCartButton.disabled = true;

            addToCartButton.querySelector("span").textContent =
                "OUT OF STOCK";

        } else {

            addToCartButton.disabled = false;

            addToCartButton.querySelector("span").textContent =
                quantity > 0
                    ? "REMOVE FROM CART"
                    : "ADD TO CART";

        }

        const isWishlisted = isInWishlist(productId);

        wishlistButton.classList.toggle(
            "is-active",
            isWishlisted
        );

        wishlistButton.setAttribute(
            "aria-label",
            isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist"
        );

    };


    // ==========================================
    // INCREASE QUANTITY
    // ==========================================

    increaseButton.addEventListener("click", () => {

        const currentQuantity = getCartQuantity(productId);

        if (currentQuantity < stock) {

            updateCartQuantity(
                productId,
                currentQuantity + 1
            );

        }

    });


    // ==========================================
    // DECREASE QUANTITY
    // ==========================================

    decreaseButton.addEventListener("click", () => {

        const currentQuantity = getCartQuantity(productId);

        if (currentQuantity > 0) {

            updateCartQuantity(
                productId,
                currentQuantity - 1
            );

        }

    });


    // ==========================================
    // ADD / REMOVE FROM CART
    // ==========================================

    addToCartButton.addEventListener("click", () => {

        const currentQuantity = getCartQuantity(productId);

        if (currentQuantity === 0) {

            if (stock > 0) {
                addToCart(productId, 1);
            }

        } else {

            removeFromCart(productId);

        }

    });


    // ==========================================
    // WISHLIST
    // ==========================================

    wishlistButton.addEventListener("click", () => {

        toggleWishlist(productId);

    });


    // ==========================================
    // STORE SUBSCRIPTION
    // ==========================================

    const unsubscribe = subscribe(() => {
        updatePurchaseUI();
    });


    updatePurchaseUI();

    return unsubscribe;

}