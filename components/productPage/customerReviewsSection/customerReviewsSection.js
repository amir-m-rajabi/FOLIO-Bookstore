import { reviews } from "../../../data/reviews.js"


function renderStars(rating) {
    const roundedRating = Math.round(rating)

    return "★".repeat(roundedRating) + "☆".repeat(5 - roundedRating)
}


function formatReviewDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    })
}


function renderReviewCards(productReviews) {
    return productReviews.map(review => `
        <article class="review-card">

            <div class="review-card__header">

                <div class="review-card__user">

                    <div class="review-card__avatar">
                        ${review.initials}
                    </div>

                    <div class="review-card__user-info">
                        <strong>${review.name}</strong>
                        <span>${review.verified ? "Verified Reader" : "Reader"}</span>
                    </div>

                </div>

                <span class="review-card__date">
                    ${formatReviewDate(review.date)}
                </span>

            </div>

            <div class="review-card__rating">
                ${renderStars(review.rating)}
            </div>

            <h3 class="review-card__title">
                ${review.title}
            </h3>

            <p class="review-card__text">
                ${review.text}
            </p>

        </article>
    `).join("")
}


function renderRatingDistribution(productReviews) {
    const totalReviews = productReviews.length

    return [5, 4, 3, 2, 1].map(rating => {

        const ratingCount = productReviews.filter(
            review => review.rating === rating
        ).length

        const percentage = totalReviews
            ? Math.round((ratingCount / totalReviews) * 100)
            : 0

        return `
            <div class="rating-row">

                <span>${rating}</span>

                <div class="rating-row__bar">
                    <span style="width: ${percentage}%;"></span>
                </div>

                <span>${percentage}%</span>

            </div>
        `
    }).join("")
}


export function renderCustomerReviews(product) {

    const productReviews = reviews.filter(
        review => review.productId === product.id
    )

    const initialReviews = productReviews.slice(0, 3)

    return `
        <div class="customer-reviews__container">

            <div class="customer-reviews__header">

                <div class="customer-reviews__heading">

                    <span class="customer-reviews__eyebrow">
                        WHAT READERS THINK
                    </span>

                    <h2 class="customer-reviews__title">
                        Customer Reviews
                    </h2>

                    <p class="customer-reviews__subtitle">
                        Thoughts and experiences shared by our reading community.
                    </p>

                </div>

            <button class="customer-reviews__write-btn" type="button">

                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 20H21" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                </svg>

                <span>Write a Review</span>

            </button>

            </div>


            <div class="customer-reviews__content">

                <aside class="reviews-overview">

                    <div class="reviews-overview__score">

                        <strong>${product.rating.toFixed(1)}</strong>

                        <div class="reviews-overview__stars">
                            ${renderStars(product.rating)}
                        </div>

                        <span>
                            Based on ${product.reviewCount} reviews
                        </span>

                    </div>


                    <div class="reviews-overview__distribution">

                        ${renderRatingDistribution(productReviews)}

                    </div>

                </aside>


                <div class="reviews-list">

                    ${renderReviewCards(initialReviews)}

                    ${productReviews.length > 3 ? `
                        <button class="reviews-list__load-more" type="button">
                            Load More Reviews
                        </button>
                    ` : ""}

                </div>

            </div>

            <div class="review-auth-modal">

                <div class="review-auth-modal__overlay"></div>

                <div class="review-auth-modal__dialog">

                    <button class="review-auth-modal__close" type="button">
                        &times;
                    </button>

                    <div class="review-auth-modal__icon">

                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M12 15V17" />
                            <path d="M10.2 9.5a2 2 0 1 1 3.6 1.2c-.9 1-1.8 1.3-1.8 2.3" />
                            <path d="M12 3L3 7V12C3 17 6.8 20.5 12 22C17.2 20.5 21 17 21 12V7L12 3Z" />
                        </svg>

                    </div>

                    <span class="review-auth-modal__eyebrow">
                        JOIN OUR COMMUNITY
                    </span>

                    <h3 class="review-auth-modal__title">
                        Your Voice Matters
                    </h3>

                    <p class="review-auth-modal__description">
                        To share your thoughts and write a review,
                        please sign in to your account first.
                    </p>

                    <div class="review-auth-modal__actions">

                        <button class="review-auth-modal__signin" type="button">
                            Sign In
                        </button>

                        <button class="review-auth-modal__signup" type="button">
                            Create an Account
                        </button>

                    </div>

                    <span class="review-auth-modal__footer">
                        Become part of our reading community.
                    </span>

                </div>

            </div>

        </div>
    `
}


export function initCustomerReviews(root, product) {

    const productReviews = reviews.filter(
        review => review.productId === product.id
    )

    const reviewsList = root.querySelector(".reviews-list")
    const authModal = root.querySelector(".review-auth-modal")

    let visibleCount = 3

    root.addEventListener("click", event => {

        // Open Authentication Modal

        if (event.target.closest(".customer-reviews__write-btn")) {
            authModal.classList.add("is-open")
            return
        }


        // Close Authentication Modal

        if (
            event.target.closest(".review-auth-modal__close") ||
            event.target.classList.contains("review-auth-modal__overlay")
        ) {
            authModal.classList.remove("is-open")
            return
        }


        // Load More Reviews

        const loadMoreButton = event.target.closest(
            ".reviews-list__load-more"
        )

        if (!loadMoreButton) return

        visibleCount += 3

        const visibleReviews = productReviews.slice(0, visibleCount)

        reviewsList.innerHTML = `
            ${renderReviewCards(visibleReviews)}

            ${visibleCount < productReviews.length ? `
                <button class="reviews-list__load-more" type="button">
                    Load More Reviews
                </button>
            ` : ""}
        `
    })


    // Close Modal with Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            authModal.classList.remove("is-open")
        }

    })
}