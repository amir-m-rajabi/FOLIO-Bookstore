import { products } from "../../../data/products.js";
import { createProductCard } from "../../productCard/productCard.js";


// ==========================================
// CART STATE
// ==========================================

const cartState = new Map();


// ==========================================
// UPDATE PRODUCT CARDS
// ==========================================

function updateProductCards(productId, quantity) {

    const bookshelfRoot = document.querySelector(".bookshelf-section");

    const productCards = bookshelfRoot.querySelectorAll(
        ".product-card"
    );

    productCards.forEach((card) => {

        if (card.dataset.productId !== productId) return;

        const cartControl = card.querySelector(
            ".product-card__cart-control"
        );

        const quantityValue = card.querySelector(
            ".product-card__quantity-value"
        );

        cartControl.classList.toggle("is-active", quantity > 0);

        quantityValue.textContent = quantity;
    });
}


// ==========================================
// INITIALIZE BOOKSHELF CART
// ==========================================

export function initBookshelfCart() {

    const bookshelfRoot = document.querySelector(".bookshelf-section");

    if (!bookshelfRoot) return;

    bookshelfRoot.addEventListener("click", (event) => {

        const button = event.target.closest("button");

        if (!button) return;

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const productId = productCard.dataset.productId;

        let quantity = cartState.get(productId) || 0;

        if (button.classList.contains("product-card__cart")) {

            quantity = 1;

        } else if (
            button.classList.contains(
                "product-card__quantity-btn--increase"
            )
        ) {

            quantity++;

        } else if (
            button.classList.contains(
                "product-card__quantity-btn--decrease"
            )
        ) {

            quantity--;

        } else {

            return;
        }


        if (quantity > 0) {

            cartState.set(productId, quantity);

        } else {

            cartState.delete(productId);
        }

        updateProductCards(productId, quantity);

    });
}


// ==========================================
// SHELF ROW
// ==========================================

const renderShelfRow = (className, shelfProducts) => {

    const cards = shelfProducts
        .map((product) => createProductCard(product, "./"))
        .join("");

    return `
        <div class="bookshelf__row ${className}">

            <div class="bookshelf__track">

                <div class="bookshelf__group">
                    ${cards}
                </div>

            </div>

        </div>
    `;
};


// ==========================================
// SELECT PRODUCTS
// ==========================================

const getShelfProducts = () => {

    const availableProducts = [...products];

    const topShelf = availableProducts.slice(0, 36);

    const bottomShelf = availableProducts.slice(36, 72);

    return {
        topShelf,
        bottomShelf
    };
};


// ==========================================
// RENDER BOOKSHELF SECTION
// ==========================================

export const renderBookshelfSection = () => {

    if (!products?.length) {
        return "";
    }

    const { topShelf, bottomShelf } = getShelfProducts();

    return `

        <div class="bookshelf-section_box">

            <div class="bookshelf__header">

                <span class="bookshelf__eyebrow">
                    CURATED FOR READERS
                </span>

                <h2 class="bookshelf__title">
                    Explore Our Bookshelves
                </h2>

                <p class="bookshelf__description">
                    Discover stories, ideas, and books worth keeping.
                </p>

                <a href="pages/shop/shop.html" class="bookshelf__link">
                    Explore All Books <span>↗</span>
                </a>

            </div>


            <div class="bookshelf">

                ${renderShelfRow(
                    "bookshelf__row--top",
                    topShelf
                )}

                ${renderShelfRow(
                    "bookshelf__row--bottom",
                    bottomShelf
                )}

            </div>

        </div>

    `;
};


// ==========================================
// INFINITE CAROUSEL
// ==========================================

const createInfiniteCarousel = (row, direction) => {

    const track = row.querySelector(".bookshelf__track");
    const originalGroup = track?.querySelector(".bookshelf__group");

    if (!track || !originalGroup) return;


    let animationId = null;

    let position = 0;
    let groupWidth = 0;

    let lastTime = 0;

    let isHovered = false;
    let isDragging = false;

    let pointerStartX = 0;
    let dragStartPosition = 0;

    let copiesPerSide = 0;

    const speed = 35;


    // --------------------------------------
    // BUILD INFINITE GROUPS
    // --------------------------------------

    const buildInfiniteTrack = () => {

        cancelAnimationFrame(animationId);
        animationId = null;

        track.innerHTML = "";

        const original = originalGroup.cloneNode(true);

        track.appendChild(original);

        groupWidth = original.getBoundingClientRect().width;

        if (!groupWidth) return;


        const rowWidth = row.clientWidth;

        copiesPerSide = Math.ceil(rowWidth / groupWidth) + 1;


        // Groups on the left side

        for (let i = 0; i < copiesPerSide; i++) {

            const clone = original.cloneNode(true);

            track.insertBefore(clone, track.firstChild);
        }


        // Groups on the right side

        for (let i = 0; i < copiesPerSide; i++) {

            const clone = original.cloneNode(true);

            track.appendChild(clone);
        }


        position = -copiesPerSide * groupWidth;

        track.style.transform = `translate3d(${position}px, 0, 0)`;

        lastTime = 0;

        startAnimation();
    };


    // --------------------------------------
    // INFINITE POSITION
    // --------------------------------------

    const updatePosition = () => {

        const loopWidth = groupWidth;

        const minPosition = -(copiesPerSide + 1) * loopWidth;
        const maxPosition = -(copiesPerSide - 1) * loopWidth;

        if (position <= minPosition) {
            position += loopWidth;
        }

        if (position >= maxPosition) {
            position -= loopWidth;
        }

        track.style.transform = `translate3d(${position}px, 0, 0)`;
    };


    // --------------------------------------
    // ANIMATION
    // --------------------------------------

    const animate = (time) => {

        if (isHovered || isDragging) {
            animationId = null;
            return;
        }

        if (!lastTime) {
            lastTime = time;
        }

        const deltaTime = Math.min((time - lastTime) / 1000, 0.05);

        lastTime = time;

        const movement = speed * deltaTime;

        if (direction === "left") {
            position -= movement;
        } else {
            position += movement;
        }

        updatePosition();

        animationId = requestAnimationFrame(animate);
    };


    const startAnimation = () => {

        if (animationId || isHovered || isDragging) return;

        lastTime = 0;

        animationId = requestAnimationFrame(animate);
    };


    const stopAnimation = () => {

        cancelAnimationFrame(animationId);

        animationId = null;

        lastTime = 0;
    };


    // --------------------------------------
    // HOVER
    // --------------------------------------

    row.addEventListener("mouseenter", () => {

        isHovered = true;

        stopAnimation();
    });


    row.addEventListener("mouseleave", () => {

        isHovered = false;

        if (!isDragging) {
            startAnimation();
        }
    });


    // --------------------------------------
    // DRAG
    // --------------------------------------

    row.addEventListener("pointerdown", (event) => {

        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        if (
            event.target.closest("button") ||
            event.target.closest("a")
        ) {
            return;
        }

        isDragging = true;

        stopAnimation();

        pointerStartX = event.clientX;

        dragStartPosition = position;

        row.setPointerCapture(event.pointerId);
    });


    row.addEventListener("pointermove", (event) => {

        if (!isDragging) return;

        const distance = event.clientX - pointerStartX;

        position = dragStartPosition + distance;

        updatePosition();
    });


    const endDrag = (event) => {

        if (!isDragging) return;

        isDragging = false;

        if (row.hasPointerCapture(event.pointerId)) {
            row.releasePointerCapture(event.pointerId);
        }

        if (!isHovered) {
            startAnimation();
        }
    };


    row.addEventListener("pointerup", endDrag);

    row.addEventListener("pointercancel", endDrag);

    row.addEventListener("lostpointercapture", () => {

        if (!isDragging) return;

        isDragging = false;

        if (!isHovered) {
            startAnimation();
        }
    });


    // --------------------------------------
    // MOUSE WHEEL
    // --------------------------------------

    row.addEventListener(
        "wheel",
        (event) => {

            const delta =
                Math.abs(event.deltaX) > Math.abs(event.deltaY)
                    ? event.deltaX
                    : event.deltaY;

            if (!delta) return;

            event.preventDefault();

            position -= delta;

            updatePosition();

            stopAnimation();

            clearTimeout(row.wheelTimeout);

            row.wheelTimeout = setTimeout(() => {

                if (!isHovered && !isDragging) {
                    startAnimation();
                }

            }, 500);

        },
        { passive: false }
    );


    // --------------------------------------
    // RESIZE
    // --------------------------------------

    let resizeTimeout;

    const resizeObserver = new ResizeObserver(() => {

        clearTimeout(resizeTimeout);

        resizeTimeout = setTimeout(() => {
            buildInfiniteTrack();
        }, 150);

    });

    resizeObserver.observe(row);


    // Initial setup

    buildInfiniteTrack();
};


// ==========================================
// INITIALIZE BOTH SHELVES
// ==========================================

export const initBookshelfCarousel = () => {

    const rows = document.querySelectorAll(".bookshelf__row");

    if (!rows.length) return;

    rows.forEach((row) => {

        const direction = row.classList.contains("bookshelf__row--top")
            ? "left"
            : "right";

        createInfiniteCarousel(row, direction);

    });

};