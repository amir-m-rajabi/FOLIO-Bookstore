import { renderHeader, initHeader } from "../../components/header/header.js";
import { renderFooter } from "../../components/footer/footer.js";
import { renderShopHeroSection } from "../../components/shopPage/shopHeroSection/shop-hero.js";
import { renderShopCatalogSection } from "../../components/shopPage/shopCatalogSection/shopCatalogSection.js";
import { products } from "../../data/products.js";
import { createProductCard, initProductCards , syncProductCards } from "../../components/productCard/productCard.js";


// ==========================================
// INITIALIZE PAGE
// ==========================================

const headerRoot = document.querySelector(".header");
const footerRoot = document.querySelector(".footer");
const shopHeroRoot = document.querySelector(".shop-hero");
const shopCatalogRoot = document.querySelector(".shop-catalog");

headerRoot.innerHTML = renderHeader("../../", "shop");
initHeader(headerRoot);

footerRoot.innerHTML = renderFooter("../../");

shopHeroRoot.innerHTML = renderShopHeroSection();
shopCatalogRoot.innerHTML = renderShopCatalogSection();


// ==========================================
// DOM ELEMENTS
// ==========================================

const genreOptions = document.querySelector(".filter-group__options--genres");
const showGenresButton = document.querySelector(".filter-group__more");

const productGrid = document.querySelector(".product-grid");

const paginationPages = document.querySelector(".shop-pagination__pages");
const prevButton = document.querySelector(".shop-pagination__arrow--prev");
const nextButton = document.querySelector(".shop-pagination__arrow--next");

const categoryFilters = document.querySelectorAll('input[name="category"]');
const genreFilters = document.querySelectorAll('input[name="genre"]');
const priceRange = document.querySelector(".price-filter__range");
const priceValue = document.querySelector(".price-filter__value span");
const ratingFilters = document.querySelectorAll('input[name="rating"]');
const availabilityFilters = document.querySelectorAll('input[name="availability"]');

const clearFiltersButton = document.querySelector(".shop-filters__reset");

const resultsCount = document.querySelector(".shop-toolbar__results");
const sortSelect = document.querySelector("#sort-products");
const viewButtons = document.querySelectorAll(".shop-toolbar__view-btn");


// ==========================================
// SHOP STATE
// ==========================================

const PRODUCTS_PER_PAGE = 12;

let filteredProducts = [...products];
let currentPage = 1;
let totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);


// ==========================================
// SORT PRODUCTS
// ==========================================

const sortProducts = (products) => {
    const sortValue = sortSelect.value;
    const sortedProducts = [...products];

    switch (sortValue) {
        case "featured":
            return sortedProducts.filter((product) =>
                product.collections.includes("featured")
            );

        case "bestselling":
            return sortedProducts.filter((product) =>
                product.collections.includes("best-sellers")
            );

        case "newest":
            return sortedProducts.filter((product) =>
                product.collections.includes("new-arrivals")
            );

        case "price-low":
            sortedProducts.sort((a, b) => a.price - b.price);
            break;

        case "price-high":
            sortedProducts.sort((a, b) => b.price - a.price);
            break;

        case "rating":
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case "default":
            return sortedProducts;
        }

        return sortedProducts;
};



// ==========================================
// FILTER PRODUCTS
// ==========================================

const filterByCategory = (products) => {
    const selectedCategories = [...categoryFilters]
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value);

    if (selectedCategories.length === 0) {
        return products;
    }

    return products.filter((product) =>
        selectedCategories.includes(product.category)
    );
};

const filterByGenre = (products) => {
    const selectedGenres = [...genreFilters]
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value);

    if (selectedGenres.length === 0) {
        return products;
    }

    return products.filter((product) =>
        selectedGenres.includes(product.genre)
    );
};

const filterByPrice = (products) => {
    const maxPrice = Number(priceRange.value);

    return products.filter((product) => product.price <= maxPrice);
};

const filterByRating = (products) => {
    const selectedRatings = [...ratingFilters]
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => Number(checkbox.value));

    if (selectedRatings.length === 0) {
        return products;
    }

    const minRating = Math.min(...selectedRatings);

    return products.filter((product) => product.rating >= minRating);
};

const filterByAvailability = (products) => {
    const selectedAvailability = [...availabilityFilters]
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value);

    if (selectedAvailability.length === 0) {
        return products;
    }

    return products.filter((product) => {
        if (selectedAvailability.includes("in-stock")) {
            return product.stock > 0;
        }

        if (selectedAvailability.includes("out-of-stock")) {
            return product.stock === 0;
        }

        return true;
    });
};


// ==========================================
// APPLY FILTERS
// ==========================================

const applyFilters = () => {
    filteredProducts = filterByCategory(products);
    filteredProducts = filterByGenre(filteredProducts);
    filteredProducts = filterByPrice(filteredProducts);
    filteredProducts = filterByRating(filteredProducts);
    filteredProducts = filterByAvailability(filteredProducts);
    filteredProducts = sortProducts(filteredProducts);

    currentPage = 1;
    totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

    renderProducts();
    renderPagination();
};


// ==========================================
// FILTER EVENTS
// ==========================================

categoryFilters.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters);
});

genreFilters.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters);
});

priceRange.addEventListener("input", () => {
    priceValue.textContent = `$${priceRange.value}`;

    applyFilters();
});

ratingFilters.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters);
});

availabilityFilters.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters);
});

clearFiltersButton.addEventListener("click", () => {
    categoryFilters.forEach((checkbox) => {
        checkbox.checked = false;
    });

    genreFilters.forEach((checkbox) => {
        checkbox.checked = false;
    });

    ratingFilters.forEach((checkbox) => {
        checkbox.checked = false;
    });

    availabilityFilters.forEach((checkbox) => {
        checkbox.checked = false;
    });

    priceRange.value = 100;
    priceValue.textContent = "$100";

    applyFilters();
});

sortSelect.addEventListener("change", applyFilters);


// ==========================================
// PRODUCT VIEW
// ==========================================

viewButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        viewButtons.forEach((btn) => {
            btn.classList.remove("is-active");
        });

        button.classList.add("is-active");

        if (index === 0) {
            productGrid.classList.remove("is-list-view");
        } else {
            productGrid.classList.add("is-list-view");
        }
    });
});


// ==========================================
// RENDER PAGINATION
// ==========================================

const updatePaginationButtons = () => {
    prevButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= totalPages;
};

const renderPagination = () => {
    let pagesHTML = "";

    for (let page = 1; page <= totalPages; page++) {
        pagesHTML += `
            <button
                class="shop-pagination__page ${page === currentPage ? "is-active" : ""}"
                type="button"
                data-page="${page}"
            >
                ${page}
            </button>
        `;
    }

    paginationPages.innerHTML = pagesHTML;

    updatePaginationButtons();
};


// ==========================================
// UPDATE RESULTS COUNT
// ==========================================

const updateResultsCount = () => {
    const totalProducts = filteredProducts.length;

    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE + 1;

    const endIndex = Math.min(
        currentPage * PRODUCTS_PER_PAGE,
        totalProducts
    );

    if (totalProducts === 0) {
        resultsCount.textContent = "Showing 0 books";
        return;
    }

    resultsCount.textContent =
        `Showing ${startIndex}–${endIndex} of ${totalProducts} books`;
};


// ==========================================
// RENDER PRODUCTS
// ==========================================

const renderProducts = () => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;

    const displayedProducts = filteredProducts.slice(startIndex, endIndex);

    productGrid.innerHTML = displayedProducts
        .map((product) => createProductCard(product, "../../"))
        .join("");

    syncProductCards(productGrid);    

    productGrid.classList.remove("is-changing");

    void productGrid.offsetWidth;

    productGrid.classList.add("is-changing");

    updateResultsCount();
};


// ==========================================
// PAGINATION EVENTS
// ==========================================

paginationPages.addEventListener("click", (event) => {
    const pageButton = event.target.closest(".shop-pagination__page");

    if (!pageButton) return;

    currentPage = Number(pageButton.dataset.page);

    renderProducts();
    renderPagination();
});

prevButton.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;

        renderProducts();
        renderPagination();
    }
});

nextButton.addEventListener("click", () => {
    if (currentPage < totalPages) {
        currentPage++;

        renderProducts();
        renderPagination();
    }
});


// ==========================================
// GENRE FILTER TOGGLE
// ==========================================

showGenresButton.addEventListener("click", () => {
    const isExpanded = genreOptions.classList.toggle("is-expanded");

    showGenresButton.textContent = isExpanded
        ? "Show Less Genres"
        : "Show All Genres";
});

// ==========================================
// INITIALIZE FILTERS FROM URL
// ==========================================

const urlParams = new URLSearchParams(window.location.search);

const selectedCategory = urlParams.get("category");
const selectedGenre = urlParams.get("genre");
const selectedSort = urlParams.get("sort");

if (selectedCategory) {
    const categoryCheckbox = [...categoryFilters].find(
        (checkbox) => checkbox.value === selectedCategory
    );

    if (categoryCheckbox) {
        categoryCheckbox.checked = true;
    }
}

if (selectedGenre) {
    const genreCheckbox = [...genreFilters].find(
        (checkbox) => checkbox.value === selectedGenre
    );

    if (genreCheckbox) {
        genreCheckbox.checked = true;
    }
}

if (selectedSort) {
    sortSelect.value = selectedSort;
}

// ==========================================
// INITIAL RENDER
// ==========================================

applyFilters();

initProductCards(document);