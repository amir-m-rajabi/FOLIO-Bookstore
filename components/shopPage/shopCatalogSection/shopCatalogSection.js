import { categories } from "../../../data/categories.js";
import { genres } from "../../../data/genres.js";

const renderCategoryFilters = () => {
    return categories
        .map(
            (category) => `
                <label class="filter-option">
                    <input
                        type="checkbox"
                        name="category"
                        value="${category.slug}"
                    />
                    <span>${category.title}</span>
                </label>
            `
        )
        .join("");
};

const renderGenreFilters = () => {
    return genres
        .map(
            (genre, index) => `
                <label class="filter-option ${index >= 6 ? "filter-option--hidden" : ""}">
                    <input
                        type="checkbox"
                        name="genre"
                        value="${genre.slug}"
                    />
                    <span>${genre.title}</span>
                </label>
            `
        )
        .join("");
};

export function renderShopCatalogSection() {
    return `
        <div class="container shop-catalog__container">

            <aside class="shop-filters">
                <div class="shop-filters__header">
                    <h2 class="shop-filters__title">Filters</h2>

                    <button class="shop-filters__reset" type="button">
                        Clear All
                    </button>
                </div>

                <div class="filter-group">
                    <h3 class="filter-group__title">Categories</h3>

                    <div class="filter-group__options">
                        ${renderCategoryFilters()}
                    </div>
                </div>

                <div class="filter-group">
                    <h3 class="filter-group__title">Genres</h3>

                    <div class="filter-group__options filter-group__options--genres">
                        ${renderGenreFilters()}
                    </div>

                    <button class="filter-group__more" type="button">
                        Show All Genres
                    </button>
                </div>

                <div class="filter-group">
                    <h3 class="filter-group__title">Price Range</h3>

                    <div class="price-filter">
                        <div class="price-filter__value">
                            <span>$100</span>
                        </div>

                        <input
                            class="price-filter__range"
                            type="range"
                            min="10"
                            max="100"
                            value="100"
                        />
                    </div>
                </div>

                <div class="filter-group">
                    <h3 class="filter-group__title">Customer Rating</h3>

                    <div class="filter-group__options">
                        <label class="filter-option">
                            <input type="checkbox" name="rating" value="5" />
                            <span class="filter-option__stars">★★★★★</span>
                            <span class="filter-option__count">& Up</span>
                        </label>

                        <label class="filter-option">
                            <input type="checkbox" name="rating" value="4" />
                            <span class="filter-option__stars">★★★★☆</span>
                            <span class="filter-option__count">& Up</span>
                        </label>

                        <label class="filter-option">
                            <input type="checkbox" name="rating" value="3" />
                            <span class="filter-option__stars">★★★☆☆</span>
                            <span class="filter-option__count">& Up</span>
                        </label>
                    </div>
                </div>

                <div class="filter-group">
                    <h3 class="filter-group__title">Availability</h3>

                    <div class="filter-group__options">
                        <label class="filter-option">
                            <input
                                type="checkbox"
                                name="availability"
                                value="in-stock"
                            />
                            <span>In Stock</span>
                        </label>

                        <label class="filter-option">
                            <input
                                type="checkbox"
                                name="availability"
                                value="out-of-stock"
                            />
                            <span>Out of Stock</span>
                        </label>
                    </div>
                </div>
            </aside>

            <div class="shop-products">

                <div class="shop-toolbar">
                    <div class="shop-toolbar__info">
                        <p class="shop-toolbar__results">
                            Showing <strong>1–12</strong> of <strong>350</strong> books
                        </p>
                    </div>

                    <div class="shop-toolbar__controls">
                        <div class="shop-toolbar__sort">
                            <label for="sort-products">Sort by:</label>

                            <select id="sort-products">
                                <option value="default">Default Sorting</option>
                                <option value="featured">Featured</option>
                                <option value="bestselling">Best Sellers</option>
                                <option value="newest">Newest Arrivals</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Customer Rating</option>
                            </select>
                        </div>

                        <div class="shop-toolbar__view">
                            <button
                                class="shop-toolbar__view-btn is-active"
                                type="button"
                                aria-label="Grid view"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.6"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                >
                                    <rect x="3" y="3" width="7" height="7" rx="1" />
                                    <rect x="14" y="3" width="7" height="7" rx="1" />
                                    <rect x="3" y="14" width="7" height="7" rx="1" />
                                    <rect x="14" y="14" width="7" height="7" rx="1" />
                                </svg>
                            </button>

                            <button
                                class="shop-toolbar__view-btn"
                                type="button"
                                aria-label="List view"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.6"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                >
                                    <rect x="3" y="4" width="5" height="5" rx="1" />
                                    <path d="M12 5h9M12 8h9" />

                                    <rect x="3" y="15" width="5" height="5" rx="1" />
                                    <path d="M12 16h9M12 19h9" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="product-grid"></div>

                <nav class="shop-pagination" aria-label="Product pages">
                    <button
                        class="shop-pagination__arrow shop-pagination__arrow--prev"
                        type="button"
                    >
                        &lsaquo;
                    </button>

                    <div class="shop-pagination__pages"></div>

                    <button
                        class="shop-pagination__arrow shop-pagination__arrow--next"
                        type="button"
                    >
                        &rsaquo;
                    </button>
                </nav>

            </div>
        </div>
    `;
}