import { products } from "../../data/products.js";


function searchProducts(query) {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return products.filter(product =>
        product.title.trim().toLowerCase().startsWith(searchTerm)
    );
}

function renderSearchResults(results, basePath) {
    return results.map(product => `
        <a
            href="${basePath}pages/product/product.html?id=${product.id}"
            class="search__result"
        >
            <img
                src="${basePath}${product.coverImage}"
                alt="${product.title}"
                class="search__result-image"
            />

            <div class="search__result-info">
                <h4 class="search__result-title">
                    ${product.title}
                </h4>

                <span class="search__result-author">
                    ${product.author}
                </span>
            </div>

            <span class="search__result-arrow">→</span>
        </a>
    `).join("");
}

export function initSearch(root) {
    const form = root.querySelector(".header__search");
    const input = root.querySelector(".search__input");
    const dropdown = root.querySelector(".search__dropdown");
    const count = root.querySelector(".search__count");
    const resultsContainer = root.querySelector(".search__results");
    const viewMore = root.querySelector(".search__view-all");

    const basePath = root.dataset.basePath;

    let currentResults = [];
    let visibleCount = 4;

    function updateSearch() {
        const query = input.value.trim();

        if (!query) {
            dropdown.classList.remove("is-active");
            return;
        }

        currentResults = searchProducts(query);
        visibleCount = 4;

        count.textContent = `${currentResults.length} results`;

        if (currentResults.length) {
            resultsContainer.innerHTML = renderSearchResults(
                currentResults.slice(0, visibleCount),
                basePath
            );
        } else {
            resultsContainer.innerHTML = `
                <p class="search__empty">
                    No books found. Try another title or author.
                </p>
            `;
        }

        viewMore.hidden = currentResults.length <= visibleCount;

        dropdown.classList.add("is-active");
    }

    input.addEventListener("input", updateSearch);

    viewMore.addEventListener("click", () => {
        visibleCount += 2;
        
        resultsContainer.innerHTML = renderSearchResults(
            currentResults.slice(0, visibleCount),
            basePath
        );
    
        viewMore.hidden = currentResults.length <= visibleCount;
    
        const lastResult = resultsContainer.lastElementChild;
    
        lastResult?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const query = input.value.trim();

        if (!query) return;

        window.location.href =
            `${basePath}pages/shop/shop.html?search=${encodeURIComponent(query)}`;
    });

    document.addEventListener("click", event => {
        if (!root.contains(event.target)) {
            dropdown.classList.remove("is-active");
        }
    });

    input.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            dropdown.classList.remove("is-active");
            input.blur();
        }
    });
}

/* ================================
   SEARCH COMPONENT
================================ */

export function renderSearch(basePath) {
    return `
        <div class="search" data-base-path="${basePath}">

            <form class="header__search" role="search">

                <button
                    type="submit"
                    class="search__button"
                    aria-label="Search books"
                >
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="m16 16 4 4"></path>
                    </svg>
                </button>

                <input
                    type="search"
                    class="search__input"
                    placeholder="Search books..."
                    autocomplete="off"
                    aria-label="Search books"
                />

            </form>

            <div class="search__dropdown">

                <div class="search__header">

                    <span class="search__label">
                        SEARCH RESULTS
                    </span>

                    <span class="search__count"></span>

                </div>

                <div class="search__results"></div>

                <button type="button" class="search__view-all">
                    View More Results
                    <span>↓</span>
                </button>

            </div>

        </div>
    `;
}