export function renderShopHeroSection() {
    return `
        <div class="container shop-hero__container">
            <div class="shop-hero__content">
                <span class="shop-hero__eyebrow">THE ONLINE BOOKSTORE</span>

                <h1 class="shop-hero__title">Explore Our Collection</h1>

                <p class="shop-hero__description">
                    Discover a curated selection of timeless classics, modern
                    favorites, and hidden gems.
                </p>
            </div>

            <nav class="shop-breadcrumb" aria-label="Breadcrumb">
                <ol class="shop-breadcrumb__list">
                    <li class="shop-breadcrumb__item">
                        <a href="../../index.html" class="shop-breadcrumb__link">
                            <svg
                                class="shop-breadcrumb__icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="m3 10 9-7 9 7" />
                                <path d="M5 9v12h14V9" />
                                <path d="M9 21v-7h6v7" />
                            </svg>

                            Home
                        </a>
                    </li>

                    <li class="shop-breadcrumb__separator" aria-hidden="true">/</li>

                    <li class="shop-breadcrumb__item">
                        <span class="shop-breadcrumb__current" aria-current="page">
                            Shop
                        </span>
                    </li>
                </ol>
            </nav>
        </div>
    `;
}