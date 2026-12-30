import { products } from "../../../data/products.js"
import { createProductCard } from "../../productCard/productCard.js"


/* =========================================
   RELATED PRODUCTS DATA
========================================= */

function getRelatedProducts(currentProduct) {

    const availableProducts = products.filter(
        product => product.id !== currentProduct.id
    )

    const sameGenre = availableProducts.filter(
        product => product.genre === currentProduct.genre
    )

    const sameCategory = availableProducts.filter(
        product =>
            product.category === currentProduct.category &&
            product.genre !== currentProduct.genre
    )

    return [
        ...sameGenre,
        ...sameCategory
    ]
}


/* =========================================
   RENDER RELATED PRODUCTS
========================================= */

export function renderRelatedProducts(currentProduct) {

    const relatedProducts = getRelatedProducts(currentProduct)

    if (!relatedProducts.length) return ""

    return `
        <div class="related-products__container">

            <!-- Header -->

            <div class="related-products__header">

                <div class="related-products__header-content">

                    <span class="related-products__eyebrow">
                        CURATED FOR YOU
                    </span>

                    <h2 class="related-products__title">
                        You May Also Like
                    </h2>

                    <p class="related-products__description">
                        Discover more books selected for your reading journey.
                    </p>

                </div>


                <!-- Carousel Navigation -->

                <div class="related-products__navigation">

                    <button
                        class="related-products__arrow related-products__arrow--prev"
                        type="button"
                        aria-label="Previous products"
                    >
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M19 12H5" />
                            <path d="M12 19L5 12L12 5" />
                        </svg>
                    </button>

                    <button
                        class="related-products__arrow related-products__arrow--next"
                        type="button"
                        aria-label="Next products"
                    >
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19" />
                            <path d="M12 5L19 12L12 19" />
                        </svg>
                    </button>

                </div>

            </div>


            <!-- Carousel -->

            <div class="related-products__carousel">

                <div class="related-products__slider">

                    <div class="related-products__track">

                        ${relatedProducts.map(product =>
                            createProductCard(product, "../../")
                        ).join("")}

                    </div>

                </div>

            </div>

        </div>
    `
}


/* =========================================
   INITIALIZE RELATED PRODUCTS
========================================= */

export function initRelatedProducts(root) {

    const slider = root.querySelector(
        ".related-products__slider"
    )

    const track = root.querySelector(
        ".related-products__track"
    )

    const prevButton = root.querySelector(
        ".related-products__arrow--prev"
    )

    const nextButton = root.querySelector(
        ".related-products__arrow--next"
    )

    if (!slider || !track || !prevButton || !nextButton) return


    /* =========================================
       CAROUSEL NAVIGATION
    ========================================= */

    const getScrollAmount = () => {

        const card = track.querySelector(".product-card")

        if (!card) return 0

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0

        return card.getBoundingClientRect().width + gap
    }


    const updateNavigation = () => {

        const maxScroll = slider.scrollWidth - slider.clientWidth

        const currentScroll = Math.max(0, slider.scrollLeft)

        const tolerance = 2

        const hasOverflow = maxScroll > tolerance

        prevButton.disabled =
            !hasOverflow || currentScroll <= tolerance

        nextButton.disabled =
            !hasOverflow || currentScroll >= maxScroll - tolerance

    }


    prevButton.addEventListener("click", () => {

        slider.scrollBy({
            left: -getScrollAmount(),
            behavior: "smooth"
        })

    })


    nextButton.addEventListener("click", () => {

        slider.scrollBy({
            left: getScrollAmount(),
            behavior: "smooth"
        })

    })


    slider.addEventListener("scroll", updateNavigation)

    window.addEventListener("resize", updateNavigation)


    /* =========================================
       DRAG TO SCROLL
    ========================================= */

    let isDragging = false

    let startX = 0

    let scrollStart = 0


    slider.addEventListener("mousedown", event => {

        if (event.button !== 0) return

        if (event.target.closest("button, a")) return

        isDragging = true

        startX = event.pageX

        scrollStart = slider.scrollLeft

        slider.classList.add("is-dragging")

    })


    window.addEventListener("mousemove", event => {

        if (!isDragging) return

        const distance = event.pageX - startX

        slider.scrollLeft = scrollStart - distance

    })


    window.addEventListener("mouseup", () => {

        if (!isDragging) return

        isDragging = false

        slider.classList.remove("is-dragging")

    })


    /* =========================================
       INITIAL NAVIGATION STATE
    ========================================= */

    requestAnimationFrame(updateNavigation)

}