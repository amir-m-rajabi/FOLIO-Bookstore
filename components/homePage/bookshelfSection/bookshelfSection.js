import {products} from "../../../data/products.js";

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


// ==========================================
// FORMAT HELPERS
// ==========================================

const formatPrice = (price) => {
    return `$${Number(price).toFixed(2)}`;
};


const formatReviews = (count) => {
    if (count >= 1000) {
        return `(${(count / 1000).toFixed(1)}k)`;
    }

    return `(${count})`;
};


// ==========================================
// PRODUCT HELPERS
// ==========================================

function getProductBadge(product) {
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
}


// ==========================================
// PRODUCT CARD
// ==========================================

const createProductCard = (product) => {

    const badge = getProductBadge(product);

    return `
        <article
            class="product-card"
            data-product-id="${product.id}"
        >

            <div class="product-card__visual">

                ${
                    badge
                        ? `<span class="product-card__badge">${badge}</span>`
                        : ""
                }

                <button
                    class="product-card__wishlist"
                    type="button"
                    data-product-id="${product.id}"
                    aria-label="Add ${product.title} to wishlist"
                >
                    ${HEART_ICON}
                </button>

                <a
                    href="product.html?id=${product.id}"
                    class="product-card__image-link"
                    draggable="false"
                >
                    <img
                        src="./assets/images/products/${product.slug}.webp"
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
                        <a href="product.html?id=${product.id}">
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


                    <button
                        class="product-card__cart"
                        type="button"
                        data-product-id="${product.id}"
                        aria-label="Add ${product.title} to cart"
                    >
                        ${CART_ICON}
                    </button>

                </div>

            </div>

        </article>
    `;
};


// ==========================================
// SHELF ROW
// ==========================================

const renderShelfRow = (className, shelfProducts) => {

    const cards = shelfProducts
        .map(createProductCard)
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

                <a href="shop.html" class="bookshelf__link">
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

        // Do not start dragging on action buttons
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

            // Resume automatic movement after manual scrolling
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
